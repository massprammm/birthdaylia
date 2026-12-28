import crypto from 'node:crypto';
import Database from 'better-sqlite3';
import { resolve } from 'node:path';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-me';

export default function handler(req, res) {
  // CORS headers for local dev
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { nickname, date } = req.body;

  // Validate input
  if (!nickname || !date) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  if (!/^\d{8}$/.test(date)) {
    return res.status(400).json({ error: 'Invalid date format' });
  }

  // Check credentials
  let db;
  try {
    const dbPath = resolve(process.cwd(), 'data/content.db');
    db = new Database(dbPath, { readonly: true, fileMustExist: true });
    const auth = db.prepare('SELECT anniversary_date FROM auth WHERE id = 1').get();
    db.close();

    if (!auth) {
      return res.status(500).json({ error: 'Auth configuration not found' });
    }

    const nicknameMatch = nickname.toLowerCase().trim() === 'lia';
    const dateMatch = date === auth.anniversary_date;

    if (!nicknameMatch && !dateMatch) {
      return res.status(401).json({
        error: 'both',
        message: 'Yaa ampun, coba inget-inget lagi deh! 💭',
      });
    }

    if (!nicknameMatch) {
      return res.status(401).json({
        error: 'nickname',
        message: 'Hmm, kayaknya bukan kamu deh 👀',
      });
    }

    if (!dateMatch) {
      return res.status(401).json({
        error: 'date',
        message: 'Ehh, masa lupa tanggal jadian? Coba lagi dong 😆',
      });
    }

    // Success - create signed cookie
    const sessionData = JSON.stringify({ unlocked: true, timestamp: Date.now() });
    const signature = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(sessionData)
      .digest('hex');

    const cookieValue = `${Buffer.from(sessionData).toString('base64')}.${signature}`;

    res.setHeader('Set-Cookie', [
      `session=${cookieValue}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`,
    ]);

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Database error:', err);
    if (db) db.close();
    return res.status(500).json({ error: 'Server error' });
  }
}
