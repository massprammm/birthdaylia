# 🚀 Quick Start: Kedai Lia

**Status:** ✅ Alur P0 SELESAI! Siap ditest lokal.

---

## Yang Harus Kamu Lakukan Sekarang:

### 1️⃣ Siapkan 3 File/Folder (WAJIB)

```bash
# 1. Foto (5 file JPG)
mkdir -p private/photos
# Copy 5 foto ke: private/photos/photo1.jpg s/d photo5.jpg

# 2. Environment variables
cp .env.example .env
# Edit .env, isi:
#   ANNIVERSARY_DATE=DDMMYYYY
#   SESSION_SECRET=random-32-char-string

# 3. Musik
# Taruh file MP3 di: public/audio/happy-birthday.mp3
```

### 2️⃣ Seed Database

```bash
npm run seed
```

Harus muncul:
```
🎉 Database seeded successfully!
```

### 3️⃣ Run Dev Server

```bash
npm run dev
```

### 4️⃣ Test di Browser

Buka http://localhost:3000

**Test Flow:**
1. Splash → Ketuk tombol (musik play)
2. Login → "Lia" + tanggal jadian
3. Peta → Pilih "Racik Pesanan"
4. Racik → Urutan: Kopi, Susu, Gula, Es, Sayang, Extra sayang
5. Peta → Pilih "Rak Paling Atas"
6. Rak → Ketuk "Tumpuk Bangku" 3x (dialog "pendeknya gemesin")
7. Auto lanjut → Tiup Lilin → Ketuk "Tiup pakai jari"
8. Hadiah → Ketuk foto untuk flip, scroll lihat puisi & struk
9. Ending → "Taruh HP-mu, lihat ke depan"

**Expected:** Semua flow lancar tanpa error!

---

## 📄 Documentation

- `SETUP_REQUIRED.md` - Detail setup 3 file wajib
- `TESTING_GUIDE.md` - Checklist testing lengkap
- `README.md` - Dokumentasi proyek
- `docs/tasks.md` - Task checklist (T01-T14 done!)
- `docs/PRD.md` - Spesifikasi produk
- `docs/design.md` - Design system

---

## ⚠️ Jika Ada Error

### "ANNIVERSARY_DATE not set"
→ File `.env` belum dibuat atau kosong

### "photo1.jpg not found"
→ File foto belum ada di `private/photos/`

### Musik tidak play
→ File musik belum ada di `public/audio/happy-birthday.mp3`

### Login error "Unauthorized"
→ Database belum di-seed, run `npm run seed`

---

## ✅ P0 Checklist (12/14 Done)

**SELESAI:**
- [x] T01: Setup proyek
- [x] T02: Database schema & seed
- [x] T03: API unlock (login)
- [x] T04: API content & photo
- [x] T05: Component library
- [x] T06: Splash screen + audio
- [x] T07: Login screen
- [x] T08: Peta kedai
- [x] T09: Task racik pesanan
- [x] T10: Task rak paling atas
- [x] T11: Tiup lilin (tombol)
- [x] T12: Hadiah - foto polaroid
- [x] T13: Hadiah - puisi & struk
- [x] T14: Layar terakhir

**REMAINING P0:**
- [ ] T15: Vercel deploy staging (butuh akun Vercel)
- [ ] T16: Test iPhone 15 (butuh device fisik)

**Next:** Setelah test lokal OK, lanjut deploy test.

---

## 🎨 Visual Enhancement (Nanti)

Config karakter sudah siap di `src/config/character.js`:
- Karakter Lia: rambut coklat sebahu, kacamata, baju putih + apron pink
- Minuman andalan: Matcha Latte
- Inside joke: "pendeknya gemesin"

Pixel art system siap di `src/utils/pixelArt.js`.

**Strategi:** Selesaikan P0 dulu (fungsional), baru terapkan pixel art visual (dimulai dari Peta Kedai).

---

Need help? Ask me anything! 💬
