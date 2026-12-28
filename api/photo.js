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

  const photoId = parseInt(req.query.id, 10);

  if (!photoId || photoId < 1 || photoId > 5) {
    return res.status(400).json({ error: 'Invalid photo ID' });
  }

  let db;
  try {
    const dbPath = resolve(process.cwd(), 'data/content.db');
    db = new Database(dbPath, { readonly: true, fileMustExist: true });
    const photo = db.prepare('SELECT mime, data FROM photos WHERE id = ?').get(photoId);
    db.close();

    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    res.setHeader('Content-Type', photo.mime);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(photo.data);
  } catch (err) {
    console.error('Database error:', err);
    if (db) db.close();
    return res.status(500).json({ error: 'Server error' });
  }
}
