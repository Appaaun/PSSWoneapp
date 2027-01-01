/**
 * Netlify Function (v2 ESM): Pharmacy News & Drug Shortage Bulletin Board
 * Persists shared announcements across all hospital devices via Netlify Blobs.
 *
 * Optional Environment Variable in Netlify:
 *   NEWS_ADMIN_PIN = custom secret PIN for Admin posting/editing
 *   (Defaults to "pssw2570" until configured in Netlify Environment Variables)
 */
import crypto from 'node:crypto';
import { getStore } from '@netlify/blobs';

const STORE_NAME = 'pssw-news-board';
const POSTS_KEY = 'posts-v1';
const VALID_CATEGORIES = new Set(['shortage', 'low_stock', 'news', 'resolved']);

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Pin'
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: CORS_HEADERS
  });
}

function getConfiguredPin() {
  const envPin = (
    (typeof Netlify !== 'undefined' && Netlify.env && Netlify.env.get('NEWS_ADMIN_PIN')) ||
    process.env.NEWS_ADMIN_PIN ||
    ''
  ).trim();
  return {
    pin: envPin || 'pssw2570',
    isDefault: !envPin
  };
}

function verifyPin(candidate) {
  const { pin } = getConfiguredPin();
  const a = Buffer.from(String(candidate || '').trim(), 'utf8');
  const b = Buffer.from(pin, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function getDefaultPosts() {
  const now = new Date().toISOString();
  return [
    {
      id: 'welcome-pssw-2570',
      category: 'news',
      title: 'ยินดีต้อนรับสู่บอร์ดข่าวสารและแจ้งเตือนยาขาดแคลน รพ.โพธิ์ศรีสุวรรณ',
      body: 'ช่องทางกลางสำหรับแจ้งรายการยาขาดคราว ยาใกล้หมด/จำกัดการใช้ ยาทางเลือกทดแทน และประกาศสำคัญจากกลุ่มงานเภสัชกรรมและคณะกรรมการ PTC แพทย์ พยาบาล และเจ้าหน้าที่สามารถตรวจสอบข้อมูลล่าสุดได้ตลอดเวลา',
      alternativeDrug: '',
      expectedRestock: '',
      author: 'กลุ่มงานเภสัชกรรม รพ.โพธิ์ศรีสุวรรณ',
      pinned: true,
      createdAt: now,
      updatedAt: now
    }
  ];
}

function sortPosts(posts) {
  return [...posts].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }
    const ta = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
    const tb = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
    return tb - ta;
  });
}

function sanitizeText(val, maxLen = 2000) {
  return String(val == null ? '' : val).trim().slice(0, maxLen);
}

function sanitizeImageUrl(val) {
  const s = String(val == null ? '' : val).trim();
  if (!s) return '';
  if (s.length > 350000) return '';
  if (/^https?:\/\/\S+$/i.test(s)) return s;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
  return '';
}

async function readPosts(store) {
  const saved = await store.get(POSTS_KEY, { type: 'json' });
  if (Array.isArray(saved)) {
    return sortPosts(saved);
  }
  const defaults = getDefaultPosts();
  try {
    await store.setJSON(POSTS_KEY, defaults);
  } catch {
    // ignore seed write errors on read
  }
  return defaults;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  let store;
  try {
    store = getStore({ name: STORE_NAME, consistency: 'strong' });
  } catch (err) {
    return jsonResponse({
      error: 'ไม่สามารถเชื่อมต่อ Netlify Blobs ได้: ' + String(err && err.message || err)
    }, 500);
  }

  try {
    if (req.method === 'GET') {
      const posts = await readPosts(store);
      const { isDefault } = getConfiguredPin();
      return jsonResponse({
        posts,
        storage: 'netlify-blobs',
        usingDefaultPin: isDefault
      });
    }

    let body = {};
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: 'รูปแบบข้อมูล JSON ไม่ถูกต้อง' }, 400);
    }

    // Verify Admin PIN action
    if (req.method === 'POST' && body && body.action === 'verify') {
      const ok = verifyPin(body.pin);
      if (!ok) {
        return jsonResponse({ ok: false, error: 'รหัสผ่าน Admin ไม่ถูกต้อง' }, 401);
      }
      const { isDefault } = getConfiguredPin();
      return jsonResponse({ ok: true, usingDefaultPin: isDefault });
    }

    // All mutating operations require valid X-Admin-Pin header
    const headerPin = req.headers.get('x-admin-pin') || body.pin || '';
    if (!verifyPin(headerPin)) {
      return jsonResponse({ error: 'ไม่มีสิทธิ์เข้าถึง กรุณาเข้าสู่ระบบ Admin ใหม่' }, 401);
    }

    const posts = await readPosts(store);
    const now = new Date().toISOString();

    if (req.method === 'POST') {
      const title = sanitizeText(body.title, 200);
      const content = sanitizeText(body.body, 4000);
      const category = VALID_CATEGORIES.has(body.category) ? body.category : 'news';
      if (!title) {
        return jsonResponse({ error: 'กรุณาระบุหัวข้อข่าวหรือชื่อยา' }, 400);
      }

      const newPost = {
        id: 'post_' + Date.now().toString(36) + '_' + crypto.randomBytes(3).toString('hex'),
        category,
        title,
        body: content,
        alternativeDrug: sanitizeText(body.alternativeDrug, 400),
        expectedRestock: sanitizeText(body.expectedRestock, 160),
        imageUrl: sanitizeImageUrl(body.imageUrl),
        author: sanitizeText(body.author, 120) || 'Admin กลุ่มงานเภสัชกรรม',
        pinned: Boolean(body.pinned),
        createdAt: now,
        updatedAt: now
      };

      const next = sortPosts([newPost, ...posts]).slice(0, 200);
      await store.setJSON(POSTS_KEY, next);
      return jsonResponse({ ok: true, post: newPost, posts: next }, 201);
    }

    if (req.method === 'PUT') {
      const id = sanitizeText(body.id, 100);
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) {
        return jsonResponse({ error: 'ไม่พบรายการที่ต้องการแก้ไข' }, 404);
      }

      const prev = posts[idx];
      const updated = {
        ...prev,
        category: body.category !== undefined && VALID_CATEGORIES.has(body.category) ? body.category : prev.category,
        title: body.title !== undefined ? (sanitizeText(body.title, 200) || prev.title) : prev.title,
        body: body.body !== undefined ? sanitizeText(body.body, 4000) : prev.body,
        alternativeDrug: body.alternativeDrug !== undefined ? sanitizeText(body.alternativeDrug, 400) : prev.alternativeDrug,
        expectedRestock: body.expectedRestock !== undefined ? sanitizeText(body.expectedRestock, 160) : prev.expectedRestock,
        imageUrl: body.imageUrl !== undefined ? sanitizeImageUrl(body.imageUrl) : (prev.imageUrl || ''),
        author: body.author !== undefined ? (sanitizeText(body.author, 120) || prev.author) : prev.author,
        pinned: body.pinned !== undefined ? Boolean(body.pinned) : prev.pinned,
        updatedAt: now
      };

      const next = [...posts];
      next[idx] = updated;
      const sorted = sortPosts(next);
      await store.setJSON(POSTS_KEY, sorted);
      return jsonResponse({ ok: true, post: updated, posts: sorted });
    }

    if (req.method === 'DELETE') {
      const id = sanitizeText(body.id, 100);
      const next = posts.filter((p) => p.id !== id);
      if (next.length === posts.length) {
        return jsonResponse({ error: 'ไม่พบรายการที่ต้องการลบ' }, 404);
      }
      await store.setJSON(POSTS_KEY, next);
      return jsonResponse({ ok: true, posts: next });
    }

    return jsonResponse({ error: 'Method Not Allowed' }, 405);
  } catch (err) {
    return jsonResponse({
      error: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล: ' + String(err && err.message || err)
    }, 500);
  }
}
