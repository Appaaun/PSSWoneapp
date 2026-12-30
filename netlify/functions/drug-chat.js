/**
 * Netlify Function: Drug Information AI Chatbot using Anthropic Claude API + Web Search
 * Returns structured clinical pharmacy answers with real, verifiable web references.
 *
 * Required Environment Variable in Netlify:
 *   ANTHROPIC_API_KEY = sk-ant-...
 * Optional:
 *   ANTHROPIC_MODEL   = claude-sonnet-4-5
 */

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

const SYSTEM_INSTRUCTION = `คุณคือ "ผู้ช่วยเภสัชกรสนเทศ (Drug Information Clinical Pharmacist Assistant)" สำหรับบุคลากรทางการแพทย์ โรงพยาบาลโพธิ์ศรีสุวรรณ

หลักการตอบคำถาม:
1. ตอบเป็นภาษาไทยที่ชัดเจน กระชับ เป็นระบบ อ้างอิงหลักฐานเชิงประจักษ์ (Evidence-Based Medicine) โดยใช้คำศัพท์ทางการแพทย์/ชื่อยาเป็นภาษาอังกฤษควบคู่ตามมาตรฐานวิชาชีพ
2. ใช้เครื่องมือ web_search เพื่อสืบค้นข้อมูลล่าสุดจากแหล่งอ้างอิงที่น่าเชื่อถือ เช่น FDA / DailyMed, PubMed / NCBI, Drugs.com, NICE, WHO, UpToDate/Lexicomp summaries, แนวทางเวชปฏิบัติไทย หรือ อย. / บัญชียาหลักแห่งชาติ
3. จัดโครงสร้างคำตอบให้อ่านง่ายด้วยหัวข้อชัดเจนตามบริบทคำถาม เช่น:
   - **สรุปคำตอบสั้น (Quick Answer)**
   - **รายละเอียดทางคลินิก / ขนาดยา / กลไก** (ถ้าเกี่ยวข้อง)
   - **ข้อควรระวังและการติดตาม (Monitoring & Precautions)**
4. ห้ามแต่งชื่อเอกสารอ้างอิงหรือ URL ขึ้นมาเอง หากไม่พบข้อมูลที่ชัดเจนให้ระบุตรงไปตรงมาว่าไม่พบข้อมูลยืนยัน
5. แนบคำแนะนำสั้น ๆ ตอนท้ายให้ทวนสอบกับคำสั่งแพทย์ สภาวะผู้ป่วยเฉพาะราย และเอกสารกำกับยาเสมอ`;

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'Method Not Allowed (use POST)' })
    };
  }

  const apiKey = (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error:
          'ยังไม่ได้ตั้งค่า ANTHROPIC_API_KEY ใน Netlify (ไปที่ Environment variables → เพิ่ม ANTHROPIC_API_KEY แล้ว Trigger deploy)'
      })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'รูปแบบคำขอ JSON ไม่ถูกต้อง' })
    };
  }

  const history = Array.isArray(body.messages) ? body.messages : [];
  if (history.length === 0) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'กรุณาพิมพ์คำถามเรื่องยา' })
    };
  }

  // Convert [{ role: 'user'|'model'|'assistant', text: '...' }] to Anthropic messages format
  const messages = history
    .slice(-12)
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({
      role: m.role === 'model' || m.role === 'assistant' ? 'assistant' : 'user',
      content: m.text.trim()
    }));

  if (messages.length === 0) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'ไม่พบข้อความคำถาม' })
    };
  }

  const mode = body.mode === 'balance' ? 'balance' : 'max';
  const modePrompt =
    mode === 'balance'
      ? '\n\nโหมดการตอบ: Balance — ตอบกระชับ ตรงประเด็น อ่านจบเร็วใน 1-2 ย่อหน้าหรือหัวข้อย่อยสั้น ๆ พร้อมอ้างอิง'
      : '\n\nโหมดการตอบ: Max — วิเคราะห์เชิงลึกครบถ้วนตามหลักฐานวิชาการ แสดงขนาดยา การปรับขนาดยา ข้อควรระวัง และการติดตาม พร้อมอ้างอิง';

  const model = (process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5').trim();

  const payload = {
    model,
    max_tokens: mode === 'balance' ? 6000 : 12000,
    system: SYSTEM_INSTRUCTION + modePrompt,
    messages,
    tools: [
      {
        type: 'web_search_20250305',
        name: 'web_search',
        max_uses: mode === 'balance' ? 2 : 3
      }
    ]
  };

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      const msg = (data && data.error && data.error.message) || `Anthropic API Error (${res.status})`;
      return {
        statusCode: res.status,
        headers: CORS_HEADERS,
        body: JSON.stringify({ error: msg })
      };
    }

    const blocks = Array.isArray(data.content) ? data.content : [];
    const textParts = [];
    const seenCited = new Set();
    const citedRefs = [];
    const seenSearch = new Set();
    const searchRefs = [];

    function pushRef(targetArr, seenSet, url, title) {
      if (!url || seenSet.has(url)) return;
      seenSet.add(url);
      let domain = '';
      try {
        domain = new URL(url).hostname.replace(/^www\./, '');
      } catch {
        domain = '';
      }
      targetArr.push({
        title: title || domain || 'แหล่งอ้างอิง',
        url,
        domain
      });
    }

    blocks.forEach((block) => {
      if (!block) return;
      if (block.type === 'text' && typeof block.text === 'string') {
        textParts.push(block.text);
        if (Array.isArray(block.citations)) {
          block.citations.forEach((c) => {
            if (c && c.url) pushRef(citedRefs, seenCited, c.url, c.title);
          });
        }
      } else if (block.type === 'web_search_tool_result' && Array.isArray(block.content)) {
        block.content.forEach((item) => {
          if (item && item.type === 'web_search_result' && item.url) {
            pushRef(searchRefs, seenSearch, item.url, item.title);
          }
        });
      }
    });

    // Anthropic splits text blocks around inline citations — join with '' (not '\n') to avoid broken sentences
    const answerText = textParts.join('').trim();
    const references = (citedRefs.length > 0 ? citedRefs : searchRefs).slice(0, 8);

    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        answer: answerText || 'ไม่สามารถสร้างคำตอบได้ กรุณาลองถามใหม่อีกครั้ง',
        references
      })
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: 'ไม่สามารถเชื่อมต่อ Anthropic API ได้: ' + (err.message || String(err))
      })
    };
  }
};
