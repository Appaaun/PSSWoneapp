/**
 * Netlify Function: Proxy for Anthropic Claude Messages API
 * Used by Clinical Pharmacy จิตเวช (modules/pssw-psychi/index.html)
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

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: { message: 'Method Not Allowed (use POST)' } })
    };
  }

  const apiKey = (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: {
          message:
            'ยังไม่ได้ตั้งค่า ANTHROPIC_API_KEY ใน Netlify (ไปที่ Site configuration → Environment variables)'
        }
      })
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: { message: 'รูปแบบคำขอ JSON ไม่ถูกต้อง' } })
    };
  }

  if (!Array.isArray(payload.messages) || payload.messages.length === 0) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: { message: 'ไม่พบข้อความสำหรับวิเคราะห์ (messages)' } })
    };
  }

  const requestedModel = payload.model === 'claude-sonnet-4-5' ? 'claude-haiku-5-5' : payload.model;
  const requestBody = {
    model: process.env.ANTHROPIC_MODEL || requestedModel || 'claude-haiku-5-5',
    max_tokens: Math.min(Math.max(Number(payload.max_tokens) || 6000, 6000), 8192),
    messages: payload.messages
  };
  if (payload.system) {
    requestBody.system = payload.system;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();
    return {
      statusCode: response.status,
      headers: CORS_HEADERS,
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        error: { message: 'ไม่สามารถเชื่อมต่อ Anthropic API ได้: ' + (err.message || String(err)) }
      })
    };
  }
};
