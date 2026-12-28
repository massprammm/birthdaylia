import crypto from 'node:crypto';
import Database from 'better-sqlite3';
import { resolve } from 'node:path';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-me';

function verifySession(cookie) {
  if (!cookie) return false;

  const [data, signature] = cookie.split('.');
  if (!data || !signature) return false;

  try {
    const expectedSignature = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(Buffer.from(data, 'base64').toString())
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  } catch {
    return false;
  }
}

export default function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const sessionCookie = req.cookies?.session;

  if (!verifySession(sessionCookie)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  let db;
  try {
    const dbPath = resolve(process.cwd(), 'data/content.db');
    db = new Database(dbPath, { readonly: true, fileMustExist: true });

    // Fetch all content (except photo blobs)
    const poem = db.prepare('SELECT sort, stanza FROM poem ORDER BY sort').all();
    const quiz = db.prepare('SELECT sort, question, options_json, answer FROM quiz ORDER BY sort').all();
    const appText = db.prepare('SELECT key, value FROM app_text').all();
    const photoMeta = db.prepare('SELECT id, sort, caption FROM photos ORDER BY sort').all();

    db.close();

    res.status(200).json({
      poem: poem.map((p) => p.stanza),
      quiz: quiz.map((q) => ({
        question: q.question,
        options: JSON.parse(q.options_json),
        answer: q.answer,
      })),
      text: Object.fromEntries(appText.map((t) => [t.key, t.value])),
      photos: photoMeta.map((p) => ({
        id: p.id,
        sort: p.sort,
        caption: p.caption,
        url: `/api/photo?id=${p.id}`,
      })),
    });
  } catch (err) {
    console.error('Database error:', err);
    if (db) db.close();
    return res.status(500).json({ error: 'Server error' });
  }
}
