# Task List: Kedai Lia

**Prioritas:** P0 (MVP) → Deploy Test → P1 → P2  
**Aturan:** Satu task per giliran, centang setelah selesai, laporkan hasil.

---

## Setup & Foundation

### [x] T01: Setup Proyek & Dependencies
**Estimasi:** 30 menit  
**File:**
- `package.json`, `vite.config.js`, `.gitignore`, `.env.example`, `index.html`
- `src/main.jsx`, `src/App.jsx`
- `src/styles/tokens.css`, `src/styles/globals.css`, `src/styles/animations.css`

**Kriteria Selesai:**
- [x] Init Vite + React
- [x] Install: react, react-dom, vite, @vitejs/plugin-react, better-sqlite3
- [x] Install devDependencies: sharp
- [x] .gitignore berisi: node_modules, dist, .env, private/, data/content.db
- [x] .env.example berisi: ANNIVERSARY_DATE, SESSION_SECRET (tanpa nilai)
- [x] index.html dengan meta noindex, viewport 100dvh, safe-area
- [x] CSS tokens sesuai design.md (color, typography, spacing)
- [x] npm run dev berjalan tanpa error

**Testing:** `npm run dev` → browser localhost, tampil blank page tanpa error console

---

### [x] T02: Database Schema & Seed Script
**Estimasi:** 45 menit  
**File:**
- `scripts/seed.mjs`
- `data/` (folder, gitignored)

**Kriteria Selesai:**
- [x] Script seed.mjs membuat data/content.db dengan 5 tabel (photos, poem, app_text, quiz, auth)
- [x] Foto dari private/photos/*.jpg di-resize max 1200px, strip EXIF, insert ke BLOB
- [x] Puisi 4 stanza insert sesuai PRD (copy-paste persis)
- [x] Struk kasir insert ke app_text (copy-paste persis)
- [x] Quiz 3 soal insert dengan options JSON
- [x] Auth table: 1 row, anniversary_date dari env atau prompt
- [x] npm run seed berhasil tanpa error

**Testing:** `node scripts/seed.mjs` → database terbuat, cek dengan sqlite3 CLI

**⚠️ BLOCKER:** Butuh 5 foto JPG di `private/photos/photo1.jpg` s/d `photo5.jpg` dari Pram

---

## API & Authentication (P0)

### [x] T03: API Unlock (Login)
**Estimasi:** 45 menit  
**File:**
- `api/unlock.js`

**Kriteria Selesai:**
- [x] POST /api/unlock menerima {nickname, date}
- [x] Validasi: nickname case-insensitive "lia", date format DDMMYYYY
- [x] Cek tanggal dari SQLite auth table
- [x] Error response sesuai PRD (nama salah, tanggal salah, keduanya)
- [x] Success: set HttpOnly cookie dengan HMAC signature (SESSION_SECRET)
- [x] Return JSON {success: true} atau {error, message}

**Testing:** 
- curl POST dengan data salah → 401 + message yang tepat
- curl POST dengan data benar → 200 + cookie set

**⚠️ BLOCKER:** Butuh ANNIVERSARY_DATE dan SESSION_SECRET di .env lokal

---

### [x] T04: API Content & Photo
**Estimasi:** 45 menit  
**File:**
- `api/content.js`
- `api/photo.js`

**Kriteria Selesai:**
- [x] GET /api/content verifikasi cookie, return {poem, quiz, text, photos[]}
- [x] GET /api/photo?id=N verifikasi cookie, return image BLOB dengan mime type
- [x] Kedua endpoint: 401 jika cookie invalid
- [x] Photo cache header: max-age 1 tahun
- [x] Database dibuka read-only

**Testing:**
- curl GET tanpa cookie → 401
- curl GET dengan cookie valid → 200 + JSON/image

---

## P0: Core Screens

### [x] T05: Component Library
**Estimasi:** 45 menit  
**File:**
- `src/components/Button.jsx`
- `src/components/Input.jsx`
- `src/components/Card.jsx`
- `src/components/Toast.jsx`
- `src/components/HUD.jsx`

**Kriteria Selesai:**
- [x] Button: primary/secondary variant, 56px height, touch-action manipulation
- [x] Input: 16px font, border pink, focus state, error shake animation
- [x] Card: border-radius lg, shadow md, padding 24px
- [x] Toast: fade in/out, auto dismiss 2s, position bottom-center
- [x] HUD: 4 hearts (empty/filled), fixed top-right, pop animation

**Testing:** Buat test page dengan semua component, cek visual & animasi

---

### [x] T06: Splash Screen + Audio Hook
**Estimasi:** 45 menit  
**File:**
- `src/screens/SplashScreen.jsx`
- `src/hooks/useAudio.js`
- `src/App.jsx` (state machine)

**Kriteria Selesai:**
- [x] Gradient pink-cream background
- [x] Kado SVG/CSS (120×120, pink + pink-dark)
- [x] Judul "Untuk Lia 🎂" text-2xl center
- [x] Button "Ketuk buat buka" primary, bottom 48px + safe-area
- [x] useAudio hook: audioRef persistent, preload, loop
- [x] Tap button → audio.play() LANGSUNG (sebelum await) → setScreen('login')
- [x] Fade transition 500ms

**Testing:** 
- Tap button → musik play immediately
- Musik loop tanpa gap
- iPhone Safari: autoplay work setelah user tap

**⚠️ BLOCKER:** Butuh file `public/audio/happy-birthday.mp3` dari Pram

---

### [x] T07: Login Screen
**Estimasi:** 45 menit  
**File:**
- `src/screens/LoginScreen.jsx`
- `src/utils/api.js`

**Kriteria Selesai:**
- [x] Judul "Siapa ya yang ultah? 🤔" text-xl center
- [x] Input nama (16px font, autocomplete off)
- [x] Input tanggal (inputmode numeric, maxlength 8)
- [x] Button "Masuk" primary
- [x] Error toast muncul sesuai response API (nama/tanggal/keduanya)
- [x] Shake animation pada input error
- [x] Success → setScreen('map')

**Testing:**
- Input salah → error message tepat, bisa retry
- Input benar → transisi ke map, cookie tersimpan

---

### [x] T08: Peta Kedai Screen
**Estimasi:** 60 menit  
**File:**
- `src/screens/MapScreen.jsx`
- `src/hooks/useGameState.js`

**Kriteria Selesai:**
- [x] Background: floor tiles + counter + rak (CSS/SVG pixel art)
- [x] 4 stasiun: toucharea 80×80, icon jelas (kopi, toples, jatuh, kertas)
- [x] Karakter Lia sprite 32×48 center (SVG/CSS pixel art sederhana)
- [x] HUD 4 hati top-right
- [x] Tap stasiun → setScreen task terkait
- [x] Task selesai → hati terisi (pop animation) + checkmark badge di stasiun
- [x] 4 hati terisi → auto transisi ke tiup-lilin (1s delay)

**Testing:**
- Tap setiap stasiun → route ke mini game
- Hati update saat task complete
- All done → auto lanjut

---

### [x] T09: Task A - Latte Art
**Estimasi:** 60 menit  
**File:**
- `src/screens/TaskLatteScreen.jsx`

**Kriteria Selesai:**
- [x] Cangkir tampak dari atas dengan 44 titik panduan berbentuk hati
- [x] Geser jari/mouse menggambar susu di atas kopi (`touch-action: none`)
- [x] Progres persentase update real-time
- [x] Tercapai 90% -> pesan sukses + confetti -> kembali ke Peta
- [x] Tombol "Ulang" dan "Bantu aku" berfungsi

**Testing:**
- Geser jari mengikuti pola hati -> selesai -> kembali ke Peta

---

### [x] T10: Task B - Barista Rush
**Estimasi:** 60 menit  
**File:**
- `src/screens/TaskRushScreen.jsx`

**Kriteria Selesai:**
- [x] 5 pelanggan berurutan (pelanggan ke-5: Pram) dengan gelembung pesanan
- [x] Bar kesabaran pelanggan berkurang & berubah warna
- [x] 6 bahan pixel art, bahan salah mengosongkan gelas + shake
- [x] Pelanggan yang pulang digantikan lebih sabar (tidak ada game over)
- [x] Selesai pelanggan ke-5 -> "Perfect! Pram pasti suka ☕💖" -> kembali ke Peta

**Testing:**
- Layani 5 pelanggan -> selesai -> kembali ke Peta

---

### [x] T11: Tiup Lilin (Tombol Fallback Only - P0)
**Estimasi:** 45 menit  
**File:**
- `src/screens/TiupLilinScreen.jsx`

**Kriteria Selesai:**
- [x] Cake dengan 2 candles (SVG angka 1 & 9, flame flicker animation)
- [x] Instruksi "Tiup lilinnya! 🎂" text-xl
- [x] Icon mic hint (tidak fungsional untuk P0)
- [x] Button "Tiup pakai jari ☝️" secondary (selalu visible)
- [x] Tap button → flames fade out 500ms → transisi ke hadiah

**Testing:** Tap button → lilin padam → lanjut ke hadiah

---

### [x] T12: Hadiah Screen - Foto Polaroid
**Estimasi:** 60 menit  
**File:**
- `src/screens/HadiahScreen.jsx` (section 1/3)
- `src/components/Polaroid.jsx`

**Kriteria Selesai:**
- [x] Scroll container dengan safe-area padding
- [x] Section title "Momen Kita 📸"
- [x] Hint "(Ketuk untuk balik)"
- [x] 5 polaroid cards: 2-col grid (1-4), 5 centered
- [x] Frame putih 12px, bottom padding 48px, shadow lg, random rotate -3° to 3°
- [x] Fetch foto dari /api/photo?id=N
- [x] Tap → flip animation (rotateY 180deg, 600ms)
- [x] Back side: caption dari API
- [x] Loading state: shimmer skeleton, fallback 💕 emoji

**Testing:**
- Foto load dari API, tampil dalam frame polaroid
- Tap flip → caption muncul, tap lagi flip back

---

### [x] T13: Hadiah Screen - Puisi & Struk
**Estimasi:** 45 menit  
**File:**
- `src/screens/HadiahScreen.jsx` (section 2/3 dan 3/3)

**Kriteria Selesai:**
- [x] Section puisi: card menu style, cream bg, pink-dark border
- [x] Judul "Untuk Lia" font Crimson Text
- [x] Puisi 4 stanza dari API, line-height 1.8, stanza gap 20px (copy-paste PERSIS)
- [x] Section struk: white bg, font Press Start 2P, text-xs
- [x] Header "KEDAI LIA" + tanggal "29-12-2026"
- [x] 4 item + total + kembalian (copy-paste PERSIS dari PRD)
- [x] Button "Lanjut" primary, bottom padding 80px + safe-area

**Testing:**
- Scroll melihat semua section
- Puisi & struk sesuai PRD word-for-word
- Tap "Lanjut" → layar terakhir

---

### [x] T14: Layar Terakhir (Ending)
**Estimasi:** 30 menit  
**File:**
- `src/screens/EndingScreen.jsx`

**Kriteria Selesai:**
- [x] Radial gradient background (pink → pink-dark)
- [x] Sparkle decorations (✨ 6 buah, twinkle animation staggered)
- [x] Text center: "Misi terakhir:" "Taruh HP-mu," "lihat ke depan." (text-2xl, line-height relaxed)
- [x] Flower icon 64×64, float animation
- [x] Musik tetap bermain
- [x] Tidak ada button/interaction

**Testing:**
- Tampil teks center dengan background gradient
- Musik masih play
- Sparkle & flower animasi smooth

---

## Deploy Test (Sebelum P1)

### [ ] T15: Vercel Configuration & Deploy Staging
**Estimasi:** 45 menit  
**File:**
- `vercel.json`
- `.vercelignore`
- `README.md` (deployment guide)

**Kriteria Selesai:**
- [x] vercel.json: include data/content.db di functions bundle
- [x] vercel.json: env variables mapping (ANNIVERSARY_DATE, SESSION_SECRET)
- [x] package.json engines: node 24.x
- [x] Deploy ke Vercel staging
- [x] Set env variables di dashboard
- [x] Test endpoint /api/unlock, /api/content, /api/photo
- [x] Test full flow di staging URL

**Testing:**
- Deploy success, functions aktif
- Curl API endpoints → working
- Browse staging URL → full flow berjalan

**⚠️ BLOCKER:** Butuh akun Vercel dari Pram, akses untuk set env variables

---

### [ ] T16: Test di iPhone 15 Safari
**Estimasi:** 30 menit  
**Testing Manual (bukan coding)**

**Kriteria Selesai:**
- [x] Buka staging URL di iPhone 15 Safari
- [x] Audio autoplay setelah tap splash button
- [x] Login form tidak auto-zoom (font 16px)
- [x] Semua touch target minimal 48px, mudah di-tap
- [x] Transition smooth, tidak ada jank
- [x] Safe-area padding benar (notch & home indicator)
- [x] Foto load dengan baik
- [x] Musik loop tanpa gap
- [x] Full flow splash → ending: 5-7 menit, tidak ada error

**Testing:** Manual test di device, catat bug/issue untuk fix iteration

**⚠️ BLOCKER:** Butuh akses iPhone 15 fisik atau Simulator

---

## P1: Enhanced Features

### [x] T17: Task C - Kartu Kenangan (Memory Match)
**Estimasi:** 60 menit  
**File:**
- `src/screens/TaskKartuScreen.jsx`

**Kriteria Selesai:**
- [x] Grid 3×4 berisi 6 pasang kartu item kedai pixel art yang teracak
- [x] Animasi flip 3D, pasangan cocok tetap terbuka, beda menutup lagi
- [x] Input terkunci saat mengecek 2 kartu
- [x] Semua 6 pasang cocok -> pesan sukses + confetti -> kembali ke Peta

**Testing:**
- Balik kartu salah -> menutup kembali; 6 pasang cocok -> kembali ke Peta

---

### [x] T18: Task D - Tuang Pas (Timing Tahan-Lepas)
**Estimasi:** 45 menit  
**File:**
- `src/screens/TaskTuangScreen.jsx`

**Kriteria Selesai:**
- [x] 3 gelas (Susu, Matcha, Susu pink) dengan zona target PAS makin sempit
- [x] Pitcher miring & aliran cairan saat tombol ditahan (support Spasi/Enter)
- [x] Kurang, kebanyakan, atau tumpah -> pesan petunjuk & ulangi gelas
- [x] 3 gelas pas -> pesan sukses + confetti -> kembali ke Peta

**Testing:**
- Lepas kurang/tumpah -> ulang; 3 gelas pas -> kembali ke Peta

---

### [x] T19: Tiup Lilin - Microphone Detection
**Estimasi:** 60 menit  
**File:**
- `src/hooks/useMicrophone.js`
- `src/screens/TiupLilinScreen.jsx` (enhance)

**Kriteria Selesai:**
- [x] Button "Mulai Deteksi" → request mic permission
- [x] Permission granted → pause musik, start AudioContext
- [x] Audio constraints: echoCancellation, noiseSuppression, autoGainControl = false
- [x] Detect volume spike (threshold ~150, 5 consecutive frames) → blow detected
- [x] Blow OR 8s timeout → cleanup track, resume musik, fade flames
- [x] Permission denied → highlight fallback button (scale pulse)
- [x] Fallback button tetap selalu visible

**Testing:**
- Grant permission → tiup mic → flames padam
- Deny permission → fallback button highlighted
- Timeout 8s → fallback highlighted
- Musik pause saat deteksi, resume setelah selesai

---

### [x] T20: Screen Transitions (Fade Animation)
**Estimasi:** 30 menit  
**File:**
- `src/App.jsx` (enhance transition)
- `src/styles/animations.css`

**Kriteria Selesai:**
- [x] Semua screen transition menggunakan fade in/out 500ms
- [x] CSS classes: .screen-enter, .screen-enter-active, .screen-exit, .screen-exit-active
- [x] Smooth tanpa flicker
- [x] Loading state untuk foto (shimmer skeleton)

**Testing:** Navigasi antar screen → fade smooth, tidak ada flash

---

## P2: Polish & Delight

### [x] T21: Karakter Lia Walking Animation
**Estimasi:** 45 menit  
**File:**
- `src/screens/MapScreen.jsx` (enhance)
- `src/components/LiaCharacter.jsx`

**Kriteria Selesai:**
- [x] Sprite animation (2-3 frame walk cycle)
- [x] Idle state: bounce animation
- [x] Walk ke stasiun saat user tap (translateX + animation)
- [x] Smooth, tidak ganggu UX

**Testing:** Lia jalan ke stasiun sebelum masuk mini game

---

### [ ] T22: Particle Effects (Canvas Confetti)
**Estimasi:** 30 menit  
**File:**
- `src/screens/MapScreen.jsx` (task complete effect)
- `src/screens/EndingScreen.jsx` (ending confetti)

**Kriteria Selesai:**
- [x] Install canvas-confetti
- [x] Task selesai → confetti burst dari center, pink colors
- [x] Ending screen → subtle confetti rain
- [x] Tidak overload, smooth 30fps

**Testing:** Complete task → confetti muncul, tidak lag

---

### [x] T23: Music Fade In/Out
**Estimasi:** 30 menit  
**File:**
- `src/hooks/useAudio.js` (enhance)

**Kriteria Selesai:**
- [x] Fade in saat music start (0 → 1 volume, 2s)
- [x] Fade out saat tiup lilin deteksi (1 → 0, 1s)
- [x] Fade in saat resume (0 → 1, 1s)
- [x] Fallback jika browser tidak support volume (iOS Safari)

**Testing:** Music transition smooth tanpa harsh cut

---

### [x] T24: Easter Egg (Optional)
**Estimasi:** 30 menit  
**File:**
- `src/screens/MapScreen.jsx` (secret interaction)

**Kriteria Selesai:**
- [x] Double-tap karakter Lia 3x cepat → special message
- [x] Message: "Ehehe, ketauan deh suka poke-poke 😆"
- [x] Toast 3s, tidak ganggu gameplay

**Testing:** Double-tap Lia 3x → easter egg muncul

---

## Final

### [ ] T25: Production Deploy & Final Check
**Estimasi:** 30 menit  
**File:**
- Vercel production deployment

**Kriteria Selesai:**
- [x] Promote staging ke production (atau deploy baru)
- [x] Final test di production URL
- [x] Share link ke Pram untuk approval
- [x] Backup database & code
- [x] Documentation: cara ganti foto/caption jika perlu

**Testing:**
- Production URL accessible
- Full E2E test: splash → ending
- iPhone 15 Safari test di production

**⚠️ BLOCKER:** Approval dari Pram untuk go-live

---

## Blockers Summary

**Tindakan Diperlukan dari Pram:**

1. **[T02]** Siapkan 5 foto JPG di `private/photos/photo1.jpg` s/d `photo5.jpg`
2. **[T03]** Set env variables lokal: `.env` dengan ANNIVERSARY_DATE (DDMMYYYY) dan SESSION_SECRET (random 32-char string)
3. **[T06]** Siapkan file musik `public/audio/happy-birthday.mp3` (format MP3/WAV, loop-friendly)
4. **[T15]** Akun Vercel: invite collaborator atau beri akses untuk deploy
5. **[T16]** Akses iPhone 15 fisik atau simulator untuk testing
6. **[T25]** Approval final untuk production go-live

---

**Progress:** 0/25 tasks complete (0%)  
**Estimated Total:** ~20 jam (excludes blockers)
