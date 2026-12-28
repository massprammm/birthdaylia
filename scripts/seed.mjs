#!/usr/bin/env node
/**
 * Database Seed Script
 * Creates data/content.db with photos, poem, quiz, struk, and auth
 */

import Database from 'better-sqlite3';
import sharp from 'sharp';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, '..');

// Load .env file manually
const envPath = resolve(projectRoot, '.env');
if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim();
        process.env[key.trim()] = value;
      }
    }
  });
  console.log('✓ Loaded .env file');
} else {
  console.warn('⚠️  Warning: .env file not found');
}

// Ensure data directory exists
const dataDir = resolve(projectRoot, 'data');
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const dbPath = resolve(dataDir, 'content.db');
const db = new Database(dbPath);

console.log('🗄️  Creating database schema...');

// Create tables
db.exec(`
  DROP TABLE IF EXISTS photos;
  DROP TABLE IF EXISTS poem;
  DROP TABLE IF EXISTS app_text;
  DROP TABLE IF EXISTS quiz;
  DROP TABLE IF EXISTS auth;

  CREATE TABLE photos (
    id INTEGER PRIMARY KEY,
    sort INTEGER NOT NULL,
    caption TEXT NOT NULL,
    mime TEXT NOT NULL,
    data BLOB NOT NULL
  );
  
  CREATE TABLE poem (
    sort INTEGER PRIMARY KEY,
    stanza TEXT NOT NULL
  );
  
  CREATE TABLE app_text (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  
  CREATE TABLE quiz (
    sort INTEGER PRIMARY KEY,
    question TEXT NOT NULL,
    options_json TEXT NOT NULL,
    answer INTEGER NOT NULL
  );
  
  CREATE TABLE auth (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    anniversary_date TEXT NOT NULL
  );
`);

console.log('✓ Schema created');

// === Seed Photos ===
console.log('\n📸 Processing photos...');

const photoCaptions = [
  'Kopi pertama bareng, kamu yang racik ☕',
  'Ketawa kita selalu lebih keras dari yang lain 😂',
  'Jam 3 pagi, chat kita masih jalan 💬',
  '158 cm yang paling pas di pelukan 💕',
  'Semoga setiap ultahmu, aku ada di sini 🎂',
];

const insertPhoto = db.prepare(
  'INSERT INTO photos (id, sort, caption, mime, data) VALUES (?, ?, ?, ?, ?)'
);

const photoDir = resolve(projectRoot, 'private/photos');

for (let i = 1; i <= 5; i++) {
  const photoPath = resolve(photoDir, `photo${i}.jpg`);
  
  if (!existsSync(photoPath)) {
    console.warn(`⚠️  Warning: ${photoPath} not found, skipping`);
    continue;
  }
  
  try {
    // Process image: auto-rotate by EXIF, resize max 1200px, strip metadata
    const buffer = await sharp(photoPath)
      .rotate() // Auto-rotate by EXIF
      .resize(1200, 1200, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .jpeg({ quality: 85, mozjpeg: true })
      .withMetadata({ orientation: undefined }) // Strip EXIF location
      .toBuffer();
    
    insertPhoto.run(i, i, photoCaptions[i - 1], 'image/jpeg', buffer);
    console.log(`✓ photo${i}.jpg (${(buffer.length / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error(`✗ Failed to process photo${i}.jpg:`, err.message);
  }
}

// === Seed Poem ===
console.log('\n📜 Inserting poem...');

const poemStanzas = [
  `Ada yang lebih hangat dari kopi pertama pagi,
yaitu caramu tertawa sebelum ceritanya selesai.`,
  
  `Ada yang lebih lembut dari busa matcha,
yaitu caramu membuat hariku terasa pelan.`,
  
  `Soal tinggimu, jangan protes:
menurutku pas sekali,
cukup dekat dengan dadaku
biar kamu dengar siapa yang disebutnya.`,
  
  `Sembilan belas tahun semesta meracikmu,
pelan-pelan, takarannya tepat.
Dan dari semua yang pernah kucicipi,
kamu yang ingin kupesan seumur hidup.`,
];

const insertPoem = db.prepare('INSERT INTO poem (sort, stanza) VALUES (?, ?)');
poemStanzas.forEach((stanza, i) => {
  insertPoem.run(i + 1, stanza);
});
console.log('✓ 4 stanzas inserted');

// === Seed Quiz ===
console.log('\n❓ Inserting quiz questions...');

const quizData = [
  {
    question: 'Lia paling suka apa?',
    options: ['A. Kopi', 'B. Matcha', 'C. Pram', 'D. Semua benar'],
    answer: 3, // Index 3 = "D. Semua benar"
  },
  {
    question: 'Tinggi Lia itu...',
    options: ['A. 158 cm', 'B. Pas buat dipeluk', 'C. Gemesin', 'D. Semua benar'],
    answer: 3,
  },
  {
    question: 'Hari ini Lia berhak dapat apa?',
    options: ['A. Kue', 'B. Bunga', 'C. Peluk', 'D. Semua benar'],
    answer: 3,
  },
];

const insertQuiz = db.prepare(
  'INSERT INTO quiz (sort, question, options_json, answer) VALUES (?, ?, ?, ?)'
);
quizData.forEach((q, i) => {
  insertQuiz.run(i + 1, q.question, JSON.stringify(q.options), q.answer);
});
console.log('✓ 3 questions inserted');

// === Seed App Text (Struk Kasir) ===
console.log('\n🧾 Inserting struk kasir...');

const strukContent = `=============================
      KEDAI LIA
   29-12-2026
=============================

1x Umur 19 ........ GRATIS

1x Tingkat gemes .. OVERLOAD

1x Tinggi tambahan  STOK KOSONG
                    (udah pas)

1x Sayang dari Pram .. UNLIMITED

=============================
TOTAL: seumur hidup
=============================
KEMBALIAN: satu peluk,
           ambil di kasir
=============================`;

const insertText = db.prepare('INSERT INTO app_text (key, value) VALUES (?, ?)');
insertText.run('struk_content', strukContent);
console.log('✓ Struk content inserted');

// === Seed Auth ===
console.log('\n🔐 Setting anniversary date...');

const anniversaryDate = process.env.ANNIVERSARY_DATE;

if (!anniversaryDate || !/^\d{8}$/.test(anniversaryDate)) {
  console.error('\n❌ ERROR: ANNIVERSARY_DATE not set or invalid format');
  console.error('   Set environment variable: ANNIVERSARY_DATE=DDMMYYYY');
  console.error('   Example: ANNIVERSARY_DATE=01012020');
  process.exit(1);
}

const insertAuth = db.prepare('INSERT INTO auth (id, anniversary_date) VALUES (1, ?)');
insertAuth.run(anniversaryDate);
console.log(`✓ Anniversary date set: ${anniversaryDate}`);

db.close();

console.log('\n🎉 Database seeded successfully!');
console.log(`   Location: ${dbPath}`);
console.log('\n💡 Next steps:');
console.log('   1. Verify with: sqlite3 data/content.db ".tables"');
console.log('   2. Run API: npm run dev');
