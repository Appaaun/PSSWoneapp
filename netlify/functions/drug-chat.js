/**
 * Netlify Function: Drug Information AI Chatbot using Gemini API + Google Search Grounding
 * Returns structured clinical pharmacy answers with real, verifiable web references.
 *
 * Required Environment Variable in Netlify:
 *   GEMINI_API_KEY = AIza...
 * Optional:
 *   GEMINI_MODEL   = gemini-2.5-flash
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
2. ใช้เครื่องมือ Google Search เพื่อสืบค้นข้อมูลล่าสุดจากแหล่งอ้างอิงที่น่าเชื่อถือ เช่น FDA / DailyMed, PubMed / NCBI, Drugs.com, NICE, WHO, UpToDate/Lexicomp summaries, แนวทางเวชปฏิบัติไทย หรือ อย. / บัญชียาหลักแห่งชาติ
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

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error:
          'ยังไม่ได้ตั้งค่า GEMINI_API_KEY ใน Netlify (ไปที่ Environment variables → เพิ่ม GEMINI_API_KEY แล้ว Trigger deploy)'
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

  // Convert [{ role: 'user'|'model', text: '...' }] to Gemini contents format
  const contents = history
    .slice(-12)
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text.trim() }]
    }));

  if (contents.length === 0) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'ไม่พบข้อความคำถาม' })
    };
  }

  const mode = body.mode === 'balance' ? 'balance' : 'max';
  const modePrompt =
    mode === 'balance'
      ? '\n\nโหมดการตอบ: Balance — ตอบกระชับ ตรงประเด็น อ่านจบเร็วใน 1-2 ย่อหน้าหรือหัวข้อย่อยสั้น ๆ พร้อม Ref'
      : '\n\nโหมดการตอบ: Max — วิเคราะห์เชิงลึกครบถ้วนตามหลักฐานวิชาการ แสดงขนาดยา การปรับขนาดยา ข้อควรระวัง และการติดตาม พร้อม Ref';

  const model = (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    system_instruction: {
      parts: [{ text: SYSTEM_INSTRUCTION + modePrompt }]
    },
    contents,
    tools: [{ google_search: {} }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: mode === 'balance' ? 1200 : 3072
    }
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      const msg = (data && data.error && data.error.message) || `Gemini API Error (${res.status})`;
      return {
        statusCode: res.status,
        headers: CORS_HEADERS,
        body: JSON.stringify({ error: msg })
      };
    }

    const candidate = data.candidates && data.candidates[0];
    const parts = (candidate && candidate.content && candidate.content.parts) || [];
    const answerText = parts
      .map((p) => p.text || '')
      .join('')
      .trim();

    // Extract real verified web references from Gemini Google Search groundingMetadata
    const gm = (candidate && candidate.groundingMetadata) || {};
    const rawChunks = Array.isArray(gm.groundingChunks) ? gm.groundingChunks : [];
    const seen = new Set();
    const references = [];

    rawChunks.forEach((chunk) => {
      const web = chunk && chunk.web;
      if (!web || !web.uri) return;
      if (seen.has(web.uri)) return;
      seen.add(web.uri);
      let domain = '';
      try {
        domain = new URL(web.uri).hostname.replace(/^www\./, '');
      } catch {
        domain = '';
      }
      references.push({
        title: web.title || domain || 'แหล่งอ้างอิง',
        url: web.uri,
        domain
      });
    });

    const searchQueries = Array.isArray(gm.webSearchQueries) ? gm.webSearchQueries : [];

    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        answer: answerText || 'ไม่สามารถสร้างคำตอบได้ กรุณาลองถามใหม่อีกครั้ง',
        references,
        searchQueries,
        model
      })
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: 'ไม่สามารถเชื่อมต่อ Gemini API ได้: ' + (err.message || String(err))
      })
    };
  }
};
