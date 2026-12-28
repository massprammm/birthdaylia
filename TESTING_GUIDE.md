# Testing Guide: Kedai Lia

## Pre-Test Checklist

Pastikan sudah:
- [x] Install dependencies: `npm install`
- [x] Siapkan 5 foto di `private/photos/photo1.jpg` - `photo5.jpg`
- [x] Buat file `.env` dengan ANNIVERSARY_DATE dan SESSION_SECRET
- [x] Taruh musik di `public/audio/happy-birthday.mp3`
- [x] Run seed: `npm run seed` (harus sukses, database terbuat)

## Test Flow (Local Development)

### 1. Start Dev Server

```bash
npm run dev
```

Expected output:
```
  VITE v6.4.6  ready in XXX ms

  ➜  Local:   http://localhost:3000/
```

### 2. Open Browser

Buka http://localhost:3000 di browser (Chrome/Safari)

### 3. Test Alur P0 (End-to-End)

#### ✅ Splash Screen
- **Tampilan:** Kado 🎁, judul "Untuk Lia 🎂", tombol "Ketuk buat buka"
- **Action:** Ketuk tombol
- **Expected:** 
  - Musik instrumental play (loop)
  - Transisi ke Login (500ms fade)

#### ✅ Login Screen
- **Tampilan:** "Siapa ya yang ultah? 🤔", 2 input, tombol "Masuk"
- **Test Cases:**
  
  **Case 1: Nama salah**
  - Input: "Lisa" (atau nama lain)
  - Date: (tanggal jadian benar)
  - Expected: Toast error "Hmm, kayaknya bukan kamu deh 👀"
  
  **Case 2: Tanggal salah**
  - Input: "Lia"
  - Date: "12345678" (salah)
  - Expected: Toast error "Ehh, masa lupa tanggal jadian? Coba lagi dong 😆"
  
  **Case 3: Keduanya salah**
  - Input: "Lisa"
  - Date: "12345678"
  - Expected: Toast error "Yaa ampun, coba inget-inget lagi deh! 💭"
  
  **Case 4: BENAR**
  - Input: "Lia" (atau "lia", "LIA" - case insensitive)
  - Date: (tanggal jadian dari .env)
  - Expected: Transisi ke Peta Kedai

#### ✅ Peta Kedai Screen
- **Tampilan:** 
  - Title "Kedai Lia"
  - Karakter Lia 👧 di tengah
  - 4 stasiun: Racik ☕, Rak 🏺, Tangkap 🫘, Kuis 📝
  - HUD 4 hati kosong di kanan atas
- **Action:** Ketuk stasiun "Racik Pesanan"
- **Expected:** Masuk ke Task Racik

#### ✅ Task Racik Pesanan
- **Tampilan:** 
  - Dialog "Pram: Kopi susu, less sugar, extra sayang 💕"
  - Cangkir kosong
  - 6 bahan: Kopi, Susu, Gula, Es, Sayang, Extra sayang
  - Progress "Langkah 0 dari 6"

- **Test Urutan BENAR:**
  1. Ketuk Kopi → "Langkah 1 dari 6", cangkir mulai terisi
  2. Ketuk Susu → "Langkah 2 dari 6"
  3. Ketuk Gula → "Langkah 3 dari 6"
  4. Ketuk Es → "Langkah 4 dari 6"
  5. Ketuk Sayang → "Langkah 5 dari 6"
  6. Ketuk Extra sayang → "Langkah 6 dari 6"
  - Expected: Toast "Perfect! Pram pasti suka ☕💖" (2s) → kembali ke Peta
  - Stasiun Racik ada checkmark ✓
  - Hati pertama terisi (pop animation)

- **Test Urutan SALAH:**
  - Ketuk Susu dulu (atau apapun selain Kopi)
  - Expected: Toast "Ups, coba lihat pesanannya lagi!" → reset ke langkah 0

#### ✅ Peta Kedai (kembali)
- **Tampilan:** Hati pertama terisi, stasiun Racik ada checkmark
- **Action:** Ketuk stasiun "Rak Paling Atas"

#### ✅ Task Rak Paling Atas
- **Tampilan:**
  - Rak dengan toples 🏺 di atas
  - Karakter Lia di bawah
  - Tombol "Tumpuk Bangku"
  - Counter "Bangku ditumpuk: 0/3"

- **Action:**
  1. Ketuk "Tumpuk Bangku" → Counter 1/3, karakter naik
  2. Ketuk lagi → Counter 2/3, karakter naik lagi
  3. Ketuk lagi → Counter 3/3, karakter ambil toples
  - Expected: 
    - Toast "Hei, pendek ya?" (1s)
    - Delay 1 detik
    - Toast "Bukan. Ini ukuran gemes. 158 cm yang pas buat dipeluk 💕" (3s)
    - Kembali ke Peta
  - Hati kedua terisi
  - Stasiun Rak ada checkmark ✓

#### ✅ Peta Kedai (2 task selesai)
- **Tampilan:** 2 hati terisi, 2 stasiun ada checkmark
- **Expected:** 
  - Karena hanya 2 task P0 (racik & rak), stasiun lain belum ada (P1)
  - Setelah kedua task selesai, **auto transisi ke Tiup Lilin** (delay 1s)

#### ✅ Tiup Lilin Screen
- **Tampilan:**
  - "Tiup lilinnya! 🎂"
  - Kue dengan 2 lilin (1 & 9) menyala 🔥
  - Icon mic hint 🎤 "(tiup ke sini)"
  - Tombol "Tiup pakai jari ☝️"

- **Action:** Ketuk "Tiup pakai jari"
- **Expected:**
  - Lilin padam (flame fade out)
  - Transisi ke Hadiah (1s)

#### ✅ Hadiah Screen
- **Tampilan:** Scroll container dengan 3 section

**Section 1: Foto Polaroid**
- **Tampilan:**
  - "Momen Kita 📸"
  - "(Ketuk untuk balik)"
  - 5 foto dalam frame polaroid putih
  - Layout: 2-2-1 (grid 2 kolom untuk 4 foto pertama, 1 centered)

- **Action:** Ketuk foto pertama
- **Expected:**
  - Flip animation (600ms)
  - Belakang tampil caption "Kopi pertama bareng, kamu yang racik ☕"
  - Ketuk lagi → flip kembali ke foto

- **Test Loading:**
  - Jika foto belum load: shimmer skeleton
  - Jika foto error: 💕 fallback

**Section 2: Puisi**
- **Tampilan:**
  - Card menu style (cream bg, pink border)
  - "Untuk Lia" (font Crimson Text)
  - Divider "═══════"
  - 4 stanza puisi (line-height relaxed)

- **Verify:** Teks puisi EXACT sesuai PRD (copy-paste persis)

**Section 3: Struk Kasir**
- **Tampilan:**
  - Card putih, font monospace (Press Start 2P)
  - "KEDAI LIA"
  - "29-12-2026"
  - 4 item dengan format kasir
  - Total & kembalian

- **Verify:** Teks struk EXACT sesuai PRD

**Action:** Scroll ke bawah, ketuk "Lanjut"
- **Expected:** Transisi ke Ending

#### ✅ Ending Screen
- **Tampilan:**
  - Background radial gradient (pink → pink-dark)
  - Sparkle ✨ atas & bawah (twinkle animation)
  - Teks center:
    ```
    Misi terakhir:
    Taruh HP-mu,
    lihat ke depan.
    ```
  - Flower 🌸 (float animation)
  - Musik tetap play

- **Expected:** 
  - Tidak ada tombol/interaksi lagi
  - Ini ending, user taruh HP dan lihat ke Pram (buket momen)

---

## ✅ P0 Test Completion Checklist

Semua harus centang (✓) untuk P0 pass:

- [ ] Splash: Musik play saat ketuk tombol
- [ ] Login: Validasi error message tepat, success masuk peta
- [ ] Peta: 4 stasiun tampil, HUD 4 hati, bisa pilih task
- [ ] Task Racik: Urutan benar work, urutan salah reset, complete mark stasiun
- [ ] Task Rak: 3x tumpuk, dialog "pendeknya gemesin", complete mark stasiun
- [ ] Auto transisi ke Tiup Lilin setelah 2 task selesai
- [ ] Tiup Lilin: Tombol fallback work, lilin padam, lanjut hadiah
- [ ] Hadiah Foto: 5 foto load, flip work, caption tampil
- [ ] Hadiah Puisi: Teks exact sesuai PRD, font Crimson Text
- [ ] Hadiah Struk: Teks exact sesuai PRD, font monospace
- [ ] Ending: Teks "Misi terakhir" tampil, sparkle & flower animasi
- [ ] Musik: Loop tanpa gap dari splash sampai ending

---

## Troubleshooting

### Musik tidak play
→ Check console error, pastikan `public/audio/happy-birthday.mp3` ada dan valid

### Login selalu error "Unauthorized"
→ Pastikan `npm run seed` berhasil, database ada di `data/content.db`

### Foto tidak muncul
→ Check Network tab (DevTools), pastikan `/api/photo?id=1` return 200 (bukan 401/404)

### "Cannot read property 'unlocked' of undefined"
→ Clear browser cookie, login ulang

### Build error
→ Run `npm run build`, check error message, fix syntax/import

---

## Performance Check

- [ ] No console errors
- [ ] No console warnings (kecuali autoplay blocked di awal)
- [ ] Animasi smooth 30fps+
- [ ] Transisi tidak flicker
- [ ] Touch response < 100ms
- [ ] Photo load < 2s per foto (network throttled 4G)

---

## Next: Deploy Test (T15-T16)

Setelah lokal test pass, lanjut:
1. Deploy ke Vercel staging
2. Test di iPhone 15 Safari
3. Fix bugs jika ada
4. Production deploy

See `docs/tasks.md` untuk detail T15-T16.
