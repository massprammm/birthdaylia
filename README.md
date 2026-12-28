# Kedai Lia 🎂

Hadiah ulang tahun interaktif untuk Lia.

**Status:** ✅ **Alur P0 SELESAI!** (12/14 P0 tasks done)

---

## 🚀 Quick Start

**Butuh 3 hal sebelum bisa jalan:**

1. **5 foto JPG** di `private/photos/photo1.jpg` - `photo5.jpg`
2. **File `.env`** dengan `ANNIVERSARY_DATE` dan `SESSION_SECRET`
3. **File musik** di `public/audio/happy-birthday.mp3`

**Langkah cepat:**

```bash
# 1. Setup (lihat SETUP_REQUIRED.md untuk detail)
cp .env.example .env
# Edit .env, isi nilai

# 2. Seed database
npm run seed

# 3. Run dev
npm run dev
```

**Test:** Buka http://localhost:3000 → Flow lengkap Splash sampai Ending!

📖 **Full instructions:** `QUICK_START.md` atau `SETUP_REQUIRED.md`

---

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Siapkan Foto

Taruh 5 foto JPG di folder `private/photos/`:

```
private/photos/photo1.jpg
private/photos/photo2.jpg
private/photos/photo3.jpg
private/photos/photo4.jpg
private/photos/photo5.jpg
```

Caption untuk setiap foto (akan otomatis di-assign):
1. "Kopi pertama bareng, kamu yang racik ☕"
2. "Ketawa kita selalu lebih keras dari yang lain 😂"
3. "Jam 3 pagi, chat kita masih jalan 💬"
4. "158 cm yang paling pas di pelukan 💕"
5. "Semoga setiap ultahmu, aku ada di sini 🎂"

### 3. Set Environment Variables

Copy `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Edit `.env` dan isi:

```env
ANNIVERSARY_DATE=DDMMYYYY
SESSION_SECRET=random-32-character-string-here
```

Contoh:
```env
ANNIVERSARY_DATE=01012020
SESSION_SECRET=abcd1234efgh5678ijkl9012mnop3456
```

**PENTING:** Jangan commit file `.env` ke git!

### 4. Siapkan File Musik

Taruh file musik instrumental di:

```
public/audio/happy-birthday.mp3
```

Format: MP3 atau WAV, durasi 2-5 menit (akan di-loop otomatis).

### 5. Seed Database

```bash
npm run seed
```

Output yang diharapkan:
```
🗄️  Creating database schema...
✓ Schema created

📸 Processing photos...
✓ photo1.jpg (245.3 KB)
✓ photo2.jpg (312.7 KB)
...

🎉 Database seeded successfully!
```

### 6. Run Development Server

```bash
npm run dev
```

Buka http://localhost:3000

## Build

```bash
npm run build
```

## Deploy ke Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel`
4. Set environment variables di dashboard:
   - `ANNIVERSARY_DATE`
   - `SESSION_SECRET`

## Troubleshooting

### "ANNIVERSARY_DATE not set or invalid format"

Pastikan `.env` berisi `ANNIVERSARY_DATE=DDMMYYYY` (8 digit, format: tanggal bulan tahun).

### "photo1.jpg not found, skipping"

Pastikan folder `private/photos/` ada dan berisi file `photo1.jpg` s/d `photo5.jpg`.

### Build error "better-sqlite3"

Jika build gagal di Vercel, pastikan `vercel.json` sudah include database file.

## File Structure

```
birthdaylia/
├── src/
│   ├── components/      # UI components
│   ├── screens/         # Screen components
│   ├── hooks/           # Custom hooks
│   ├── utils/           # Utilities & helpers
│   ├── config/          # Configuration (character, theme)
│   └── styles/          # CSS files
├── api/                 # Vercel serverless functions
├── data/                # SQLite database (gitignored)
├── private/             # Private assets (gitignored)
├── public/              # Public static assets
├── scripts/             # Build scripts
└── docs/                # Documentation

```

## Tech Stack

- **Frontend:** React 18 + Vite
- **Database:** SQLite (better-sqlite3)
- **API:** Vercel Serverless Functions
- **Deploy:** Vercel
- **Image Processing:** Sharp

## Development Notes

- Read `AGENTS.md` untuk aturan development
- Read `docs/PRD.md` untuk spesifikasi lengkap
- Read `docs/design.md` untuk design system
- Follow `docs/tasks.md` untuk task checklist

---

Dibuat dengan 💕 oleh Pram untuk Lia
