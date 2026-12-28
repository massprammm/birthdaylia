import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import Database from 'better-sqlite3';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Middleware khusus `vite dev`: menyajikan `/api/photo?id=N` langsung dari SQLite BLOB
 * (`data/content.db`) agar foto asli bisa dipratinjau lokal tanpa ditaruh di `public/`.
 */
function devPhotoPlugin() {
  return {
    name: 'dev-sqlite-photos',
    configureServer(server) {
      server.middlewares.use('/api/photo', (req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        const id = parseInt(url.searchParams.get('id'), 10);
        if (!id || id < 1 || id > 5) {
          res.statusCode = 400;
          res.end('Invalid photo ID');
          return;
        }
        const dbPath = resolve(process.cwd(), 'data/content.db');
        if (!existsSync(dbPath)) {
          res.statusCode = 404;
          res.end('Database not seeded yet');
          return;
        }
        let db;
        try {
          db = new Database(dbPath, { readonly: true, fileMustExist: true });
          const row = db.prepare('SELECT mime, data FROM photos WHERE id = ?').get(id);
          db.close();
          if (!row) {
            res.statusCode = 404;
            res.end('Photo not found');
            return;
          }
          res.setHeader('Content-Type', row.mime);
          res.setHeader('Cache-Control', 'no-store');
          res.end(row.data);
        } catch (err) {
          if (db) db.close();
          next(err);
        }
      });
    },
  };
}

export default defineConfig(({ command, mode }) => {
  // Tanggal jadian hanya disuntik saat `vite dev` (mock API lokal).
  // Build produksi selalu kosong, validasi asli ada di api/unlock.js.
  const env = loadEnv(mode, process.cwd(), '');
  const devDate = command === 'serve' ? process.env.ANNIVERSARY_DATE || env.ANNIVERSARY_DATE || '' : '';

  return {
    plugins: [react(), devPhotoPlugin()],
    define: {
      __DEV_ANNIVERSARY_DATE__: JSON.stringify(devDate),
    },
    server: {
      port: 3000,
    },
  };
});
