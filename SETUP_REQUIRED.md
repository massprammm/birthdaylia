# ⚠️ Setup Required - Action Needed!

Alur P0 sudah selesai diimplementasi! Tapi butuh 3 hal dari kamu sebelum bisa dijalankan:

## 1. 📸 Lima Foto (REQUIRED)

Taruh 5 foto JPG di folder `private/photos/`:

```bash
mkdir -p private/photos
# Copy foto-fotomu ke:
private/photos/photo1.jpg
private/photos/photo2.jpg
private/photos/photo3.jpg
private/photos/photo4.jpg
private/photos/photo5.jpg
```

Caption otomatis untuk tiap foto:
1. "Kopi pertama bareng, kamu yang racik ☕"
2. "Ketawa kita selalu lebih keras dari yang lain 😂"
3. "Jam 3 pagi, chat kita masih jalan 💬"
4. "158 cm yang paling pas di pelukan 💕"
5. "Semoga setiap ultahmu, aku ada di sini 🎂"

## 2. 🔐 Environment Variables (REQUIRED)

Buat file `.env` di root proyek:

```bash
# Copy dari template
cp .env.example .env
```

Lalu edit `.env` dan isi nilai berikut:

```env
ANNIVERSARY_DATE=DDMMYYYY
SESSION_SECRET=abcd1234efgh5678ijkl9012mnop3456qrst7890uvwxyz123456
```

**Contoh:**
- Jadian tanggal 15 Januari 2020 → `ANNIVERSARY_DATE=15012020`
- SESSION_SECRET: string random 32+ karakter (pakai generator atau ketik random)

**PENTING:** Jangan commit file `.env` ke git! (sudah di-.gitignore)

## 3. 🎵 File Musik (REQUIRED)

Taruh file musik instrumental MP3 di:

```bash
public/audio/happy-birthday.mp3
```

Format: MP3 atau WAV, durasi 2-5 menit (akan di-loop otomatis)

---

## Setelah Semua Siap, Jalankan:

### 1. Seed Database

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

### 2. Run Dev Server

```bash
npm run dev
```

Buka http://localhost:3000

### 3. Test Full Flow

Alur P0 yang sudah bisa dimainkan:

1. ✅ **Splash** → Ketuk "Ketuk buat buka" → Musik play
2. ✅ **Login** → Nama: "Lia", Tanggal: (tanggal jadian kamu)
3. ✅ **Peta Kedai** → Pilih task (racik atau rak)
4. ✅ **Task Racik** → Ketuk bahan urutan benar: Kopi → Susu → Gula → Es → Sayang → Extra sayang
5. ✅ **Task Rak** → Ketuk "Tumpuk Bangku" 3x → Dialog "pendeknya gemesin"
6. ✅ **Tiup Lilin** → Ketuk "Tiup pakai jari"
7. ✅ **Hadiah** → Ketuk foto untuk flip, scroll lihat puisi & struk
8. ✅ **Ending** → Layar terakhir "Taruh HP-mu, lihat ke depan"

---

## Troubleshooting

### "ANNIVERSARY_DATE not set or invalid format"
→ Pastikan `.env` ada dan berisi `ANNIVERSARY_DATE=DDMMYYYY` (8 digit)

### "photo1.jpg not found, skipping"
→ Pastikan file ada di `private/photos/photo1.jpg` (nama exact, case-sensitive)

### Musik tidak play
→ Pastikan `public/audio/happy-birthday.mp3` ada dan valid MP3

### Login selalu error
→ Cek tanggal jadian di `.env` cocok dengan yang diinput

---

## Status Task P0

✅ **T01-T14 SELESAI!** (12/14 P0 tasks)

Remaining P0 tasks:
- [ ] T15: Vercel Deploy Staging (butuh akun Vercel)
- [ ] T16: Test di iPhone 15 (butuh device fisik)

**Next:** Setelah test lokal berhasil, lanjut deploy test ke Vercel.

---

Need help? Check `README.md` atau `docs/tasks.md` untuk detail lengkap.
