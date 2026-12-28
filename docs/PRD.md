# PRD: Kedai Lia – Hadiah Ulang Tahun ke-19

## 1. Tujuan Proyek

Membuat website interaktif berbentuk simulasi kedai kopi sebagai hadiah ulang tahun ke-19 untuk Lia, yang akan dibuka saat bertemu langsung pada 29 Desember 2026. Website ini bertujuan untuk:

- Memberikan pengalaman personal dan interaktif yang mencerminkan kepribadian Lia
- Menyampaikan pesan kasih sayang melalui mini games, puisi, dan foto kenangan
- Menciptakan momen spesial sebelum pemberian buket bunga secara langsung
- Menampilkan apresiasi terhadap hal-hal yang Lia sukai (kopi, matcha, humor, estetika pink pastel)

**Target Go-Live:** Sebelum 29 Desember 2026, deploy di Vercel

## 2. Profil Pengguna

**Pengguna Utama:** Lia (19 tahun, lahir 29 Desember 2007)

**Karakteristik:**
- Barista part-time, familiar dengan dunia kopi
- Humoris, suka konten yang ringan dan lucu
- Menyukai estetika pink pastel yang gemes
- Pemain Papi Kos Simulator (familiar dengan game simulasi 2D sederhana)
- Sensitif soal tinggi badan (158 cm), tapi menerima humor yang berakhir manis

**Konteks Penggunaan:**
- Perangkat: iPhone 15, Safari, orientasi portrait
- Situasi: Saat ketemuan dengan Pram, suasana intimate
- Durasi sesi: ~5-7 menit
- Koneksi: Diasumsikan stabil (WiFi/4G)

## 3. User Flow Lengkap

```
START
  ↓
[1] Splash Screen
  ↓ (ketuk kado)
[2] Login (nama panggilan + tanggal jadian)
  ↓ (validasi berhasil)
[3] Peta Kedai Lia
  ↓ (pilih stasiun tugas)
[4a] Tugas: Latte Art (20-40 detik)
  ↓
[3] Kembali ke Peta
  ↓
[4b] Tugas: Barista Rush (40-60 detik)
  ↓
[3] Kembali ke Peta
  ↓
[4c] Tugas: Kartu Kenangan (30-60 detik)
  ↓
[3] Kembali ke Peta
  ↓
[4d] Tugas: Tuang Pas (25-45 detik)
  ↓
[5] Tiup Lilin (mikrofon/tombol)
  ↓
[6] Hadiah (5 foto + puisi + struk)
  ↓
[7] Layar Terakhir (momen buket)
  ↓
END
```

## 4. Spesifikasi Layar

### 4.1 Splash Screen

**Deskripsi:**
Layar pembuka dengan visual kado dan tombol interaksi pertama.

**Elemen Visual:**
- Ilustrasi/icon kado dengan pita (warna pink pastel)
- Judul: "Untuk Lia 🎂"
- Tombol: "Ketuk buat buka"
- Background: gradient pink pastel lembut

**Interaksi:**
- Ketuk tombol → mulai musik instrumental + transisi ke Login

**Kriteria Selesai (Ya/Tidak):**
- [ ] Tampil kado dengan warna pink pastel
- [ ] Ada tombol "Ketuk buat buka" yang jelas terlihat
- [ ] Ketuk tombol memulai musik dari audio/happy-birthday.mp3
- [ ] Musik loop terus sampai user tutup website
- [ ] Transisi smooth ke layar Login dalam 0.5 detik

---

### 4.2 Login

**Deskripsi:**
Verifikasi identitas sederhana menggunakan nama panggilan dan tanggal jadian.

**Elemen Visual:**
- Judul: "Siapa ya yang ultah? 🤔"
- Input 1: "Nama panggilanmu" (text field)
- Input 2: "Tanggal jadian kita (DDMMYYYY)" (number field)
- Tombol: "Masuk"
- Area pesan error (tersembunyi saat awal)

**Validasi:**
- Nama panggilan: "Lia" (case-insensitive)
- Tanggal jadian: format DDMMYYYY (nilai benar disimpan di database SQLite)

**Interaksi:**
- Input salah → pesan lucu muncul:
  - Nama salah: "Hmm, kayaknya bukan kamu deh 👀"
  - Tanggal salah: "Ehh, masa lupa tanggal jadian? Coba lagi dong 😆"
  - Keduanya salah: "Yaa ampun, coba inget-inget lagi deh! 💭"
- Input benar → transisi ke Peta Kedai Lia

**Kriteria Selesai (Ya/Tidak):**
- [ ] Input nama panggilan case-insensitive
- [ ] Input tanggal dalam format DDMMYYYY (8 digit)
- [ ] Validasi gagal menampilkan pesan error lucu sesuai kondisi
- [ ] Validasi gagal tidak memblokir, bisa coba lagi
- [ ] Validasi berhasil transisi ke Peta dalam 0.5 detik
- [ ] Tanggal jadian diambil dari SQLite (read-only)

---

### 4.3 Peta Kedai Lia

**Deskripsi:**
Peta 2D kedai kopi kecil dengan karakter Lia dan 4 stasiun tugas yang bisa dipilih.

**Elemen Visual:**
- Background: interior kedai kopi sederhana (counter, meja, rak, area kasir)
- Karakter Lia: sprite mungil 2D, berdiri di tengah kedai
- 4 stasiun tugas dengan icon/indicator:
  1. Latte Art (icon cangkir kopi)
  2. Barista Rush (icon kertas pesanan)
  3. Kartu Kenangan (icon kartu hati)
  4. Tuang Pas (icon botol susu)
- HUD (Header): 4 icon hati di sudut kanan atas (representasi progress, bukan nyawa)

**Interaksi:**
- Ketuk stasiun → masuk ke mini game terkait
- Selesaikan tugas → 1 hati berubah warna/terisi
- Semua hati terisi → otomatis transisi ke Tiup Lilin

**State Management:**
- Tracking: tugas mana yang sudah selesai
- Stasiun yang selesai menampilkan checkmark/badge "Selesai ✓"

**Kriteria Selesai (Ya/Tidak):**
- [ ] Tampil interior kedai kopi sederhana dengan 4 stasiun jelas terlihat
- [ ] Karakter Lia (sprite 2D) muncul di tengah
- [ ] HUD 4 hati muncul di pojok kanan atas
- [ ] Ketuk stasiun membuka mini game terkait
- [ ] Progress tersimpan: tugas selesai tetap selesai saat kembali ke peta
- [ ] Hati terisi/berubah warna saat tugas selesai
- [ ] Semua 4 tugas selesai → auto transisi ke Tiup Lilin dalam 1 detik

---

### 4.4a Tugas: Latte Art

**Deskripsi:**
Mini game menggambar hati 1 jalur mulus (guided single-stroke) di atas kopi dengan menggeser jari, seperti menuang susu saat latte art.

**Elemen Visual:**
- Cangkir kopi tampak dari atas (tatakan, cangkir, kopi dengan crema)
- Jalur panduan berbentuk hati dengan titik awal berkedip di tengah atas
- Ujung tuang & aliran susu mulus berbasis spring (`motion`)
- Pill progres: "Hati X%"
- Tombol "Ulang" dan "Bantu aku"

**Interaksi:**
- Sentuh titik awal di tengah atas, lalu geser mengikuti jalur (searah atau berlawanan jarum jam) tanpa loncat hingga menutup 100% bentuk hati
- Tidak bisa selesai sebelum seluruh bentuk hati tertutup penuh; jika melepas jari di tengah jalan, progres tertahan dan bisa dilanjutkan dari titik terakhir
- "Ulang" mereset jalur ke 0%
- "Bantu aku" menuang hati otomatis secara halus (tidak ada game over)
- Selesai 100%: hati susu mekar + uap kopi naik + confetti + pesan "Latte art-nya sempurna. Cantik banget!" lalu kembali ke Peta

**Kriteria Selesai (Ya/Tidak):**
- [ ] Hanya maju saat jari mengikuti jalur secara berurutan (tidak bisa potong jalan)
- [ ] Selesai hanya saat 100% bentuk hati tertutup
- [ ] Aliran susu & ujung tuang halus (spring motion, touch-action: none)
- [ ] Tombol "Ulang" dan "Bantu aku" berfungsi
- [ ] Durasi gameplay 20-40 detik

---

### 4.4b Tugas: Barista Rush

**Deskripsi:**
Pelanggan datang bergiliran dengan pesanan berbeda. Pemain mengetuk bahan yang sesuai sebelum kesabaran pelanggan habis.

**Elemen Visual:**
- Meja kedai dengan pelanggan (sprite pixel art) dan gelembung pesanan berisi ikon bahan
- Bar kesabaran pelanggan
- Slot gelas yang terisi saat bahan dipilih
- 6 bahan: Kopi, Susu, Matcha, Es batu, Gula, Sayang
- Pill progres: "Pelanggan X/5"

**Pesanan (urut):**
1. Pelanggan 1: Kopi + Susu
2. Pelanggan 2: Matcha + Es batu
3. Pelanggan 3: Kopi + Es batu + Gula
4. Pelanggan 4: Matcha + Susu + Sayang
5. Pram: Kopi + Susu + Gula + Sayang ("Kopi susu, less sugar, extra sayang 💕")

**Interaksi:**
- Ketuk bahan yang ada di pesanan: masuk ke gelas (urutan bebas)
- Ketuk bahan yang bukan pesanan: gelas dikosongkan + goyang + pesan "Eh, bukan itu. Gelas dikosongin, cek pesanannya lagi!"
- Semua bahan benar: pelanggan senang, pelanggan berikutnya masuk
- Kesabaran habis: pelanggan pulang, pelanggan baru dengan pesanan yang sama datang dan lebih sabar (+4 detik per pelanggan yang pulang). Tidak ada game over
- Pelanggan ke-5 selesai: "Perfect! Pram pasti suka ☕💖" + confetti, kembali ke Peta

**Kriteria Selesai (Ya/Tidak):**
- [ ] 5 pelanggan dengan pesanan sesuai daftar
- [ ] Bar kesabaran berkurang dan berubah warna
- [ ] Bahan salah mengosongkan gelas, bahan benar mengisi slot
- [ ] Pelanggan yang pulang digantikan, tidak ada game over
- [ ] Pesan "Perfect! Pram pasti suka ☕💖" muncul lalu kembali ke Peta
- [ ] Durasi gameplay 40-60 detik

---

### 4.4c Tugas: Kartu Kenangan

**Deskripsi:**
Memory match 12 kartu (6 pasang) bergambar item kedai.

**Elemen Visual:**
- Grid 3 kolom x 4 baris, kartu tertutup berwarna pink dengan motif hati
- 6 pasang: Cangkir, Biji kopi, Matcha, Hati, Susu, Gula (pixel art)
- Pill progres "Pasangan X/6" dan hitungan percobaan

**Interaksi:**
- Ketuk kartu: membalik (flip 3D)
- Dua kartu cocok: tetap terbuka (hijau muda) + pesan "Cocok! ..."
- Dua kartu beda: menutup lagi setelah sekitar 0,9 detik
- Kartu diacak setiap kali game dibuka. Tidak ada batas waktu atau game over
- Semua cocok: "Semua pasangan ketemu! Kamu jago banget 💕" + confetti, kembali ke Peta

**Kriteria Selesai (Ya/Tidak):**
- [ ] 12 kartu teracak, flip animasi
- [ ] Pasangan cocok tetap terbuka, tidak cocok menutup kembali
- [ ] Input terkunci saat dua kartu sedang dicek
- [ ] Semua 6 pasangan cocok menampilkan pesan sukses lalu kembali ke Peta
- [ ] Durasi gameplay 30-60 detik

---

### 4.4d Tugas: Tuang Pas

**Deskripsi:**
Game timing menuang minuman: tahan tombol untuk menuang, lepas tepat di dalam zona target.

**Elemen Visual:**
- Gelas samping dengan pitcher yang miring saat menuang dan aliran cairan
- Zona target pink bergaris putus-putus berlabel "PAS"
- Tombol besar "Tahan buat nuang"
- Pill "Gelas X/3": Susu, Matcha, Susu pink

**Interaksi:**
- Tahan tombol: cairan naik. Lepas: dinilai
- Dalam zona: gelas berhasil, lanjut gelas berikutnya (zona makin sempit, cairan makin cepat)
- Kurang atau kebanyakan: pesan petunjuk, gelas dikosongkan, ulangi gelas yang sama
- Melebihi bibir gelas: "Tumpah!" lalu ulangi. Tidak ada game over
- 3 gelas pas: "Takarannya pas semua! Mantap ☕💖" + confetti, kembali ke Peta
- Dapat dimainkan dengan keyboard (tahan Spasi atau Enter)

**Kriteria Selesai (Ya/Tidak):**
- [ ] Tahan menaikkan cairan, lepas menilai hasil
- [ ] 3 gelas dengan zona yang makin sempit
- [ ] Pesan petunjuk untuk kurang, kebanyakan, dan tumpah
- [ ] Gagal selalu bisa diulang
- [ ] 3 gelas pas menampilkan pesan sukses lalu kembali ke Peta
- [ ] Durasi gameplay 25-45 detik

---

### 4.5 Tiup Lilin

**Deskripsi:**
Interaksi meniup lilin di kue ulang tahun, dengan 2 metode input.

**Elemen Visual:**
- Kue ulang tahun dengan lilin angka "1" dan "9" (menyala)
- Instruksi: "Tiup lilinnya! 🎂"
- Icon mikrofon (menunjukkan user bisa tiup ke mic)
- Tombol fallback: "Tiup pakai jari ☝️" (di bawah)

**Interaksi Metode 1 (Mikrofon):**
- Minta permission akses mikrofon
- Deteksi suara/hembusan → lilin padam dengan animasi
- Transisi ke Hadiah

**Interaksi Metode 2 (Tombol):**
- Ketuk tombol "Tiup pakai jari" → lilin padam dengan animasi
- Transisi ke Hadiah

**Edge Case:**
- Permission mikrofon ditolak → tombol fallback tetap terlihat dan fungsional
- Metode manapun yang dipilih, hasilnya sama

**Kriteria Selesai (Ya/Tidak):**
- [ ] Tampil kue dengan 2 lilin (angka 1 dan 9) yang menyala
- [ ] Ada instruksi jelas "Tiup lilinnya!"
- [ ] Ada icon mikrofon untuk hint
- [ ] Tombol "Tiup pakai jari" terlihat jelas
- [ ] Deteksi hembusan mikrofon (saat permission granted) → lilin padam
- [ ] Ketuk tombol → lilin padam
- [ ] Animasi lilin padam (bisa sederhana: fade out api)
- [ ] Setelah lilin padam → transisi ke Hadiah dalam 1 detik
- [ ] Tombol fallback berfungsi meski permission mikrofon ditolak

---

### 4.6 Hadiah

**Deskripsi:**
Layar final dengan 5 foto polaroid, puisi di kartu menu, dan struk kasir.

**Struktur Konten:**
1. Section: Foto Polaroid
2. Section: Puisi
3. Section: Struk Kasir

#### 4.6.1 Section Foto Polaroid

**Elemen Visual:**
- Judul section: "Momen Kita 📸"
- 5 foto dalam frame polaroid (stack/grid layout)
- Setiap foto punya bagian depan (gambar) dan belakang (caption)
- Instruksi: "Ketuk untuk balik"

**Foto Placeholder (dari private/photos/):**
1. `photo1.jpg` - Caption: "Kopi pertama bareng, kamu yang racik ☕"
2. `photo2.jpg` - Caption: "Ketawa kita selalu lebih keras dari yang lain 😂"
3. `photo3.jpg` - Caption: "Jam 3 pagi, chat kita masih jalan 💬"
4. `photo4.jpg` - Caption: "158 cm yang paling pas di pelukan 💕"
5. `photo5.jpg` - Caption: "Semoga setiap ultahmu, aku ada di sini 🎂"

**Interaksi:**
- Ketuk foto → flip animation, tampil caption di belakang
- Ketuk lagi → flip kembali ke foto

**Kriteria Selesai (Ya/Tidak):**
- [ ] Tampil 5 foto dalam frame polaroid
- [ ] Foto diambil dari private/photos/photo1.jpg sampai photo5.jpg
- [ ] Setiap foto bisa diketuk → animasi flip horizontal
- [ ] Caption tampil di belakang foto sesuai mapping
- [ ] Ketuk lagi → foto balik ke depan
- [ ] Instruksi "Ketuk untuk balik" jelas terlihat

#### 4.6.2 Section Puisi

**Elemen Visual:**
- Background: kartu menu kafe (desain sederhana, warna pink pastel)
- Judul puisi: "Untuk Lia" (font script/handwriting)
- Isi puisi (font serif atau handwriting)

**Konten Puisi (SALIN PERSIS):**

```
Untuk Lia

Ada yang lebih hangat dari kopi pertama pagi,
yaitu caramu tertawa sebelum ceritanya selesai.

Ada yang lebih lembut dari busa matcha,
yaitu caramu membuat hariku terasa pelan.

Soal tinggimu, jangan protes:
menurutku pas sekali,
cukup dekat dengan dadaku
biar kamu dengar siapa yang disebutnya.

Sembilan belas tahun semesta meracikmu,
pelan-pelan, takarannya tepat.
Dan dari semua yang pernah kucicipi,
kamu yang ingin kupesan seumur hidup.
```

**Kriteria Selesai (Ya/Tidak):**
- [ ] Puisi ditampilkan dalam card/background kartu menu
- [ ] Judul "Untuk Lia" tampil di atas puisi
- [ ] Semua baris puisi sesuai teks PERSIS tanpa perubahan
- [ ] Font mudah dibaca, ukuran proporsional di mobile
- [ ] Spasi antar bait jelas (ada line break)

#### 4.6.3 Section Struk Kasir

**Elemen Visual:**
- Background: kertas struk kasir (putih, font monospace)
- Header kedai: "KEDAI LIA"
- Tanggal: "29-12-2026"
- Daftar item dengan harga
- Total dan kembalian

**Konten Struk (SALIN PERSIS):**

```
=============================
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
=============================
```

**Kriteria Selesai (Ya/Tidak):**
- [ ] Struk tampil dengan format kasir (font monospace)
- [ ] Header "KEDAI LIA" dan tanggal "29-12-2026" tampil
- [ ] Semua 4 item tampil dengan teks PERSIS
- [ ] Format alignment konsisten (item di kiri, value di kanan)
- [ ] Total dan kembalian tampil dengan teks PERSIS
- [ ] Garis pemisah (====) tampil dengan benar

**Interaksi Keseluruhan Section Hadiah:**
- Scroll vertical untuk melihat semua konten
- Tombol di paling bawah: "Lanjut" → ke Layar Terakhir

**Kriteria Selesai Section Hadiah (Ya/Tidak):**
- [ ] 3 section tampil dalam 1 layar scroll
- [ ] Urutan: Foto → Puisi → Struk
- [ ] Tombol "Lanjut" di bawah struk
- [ ] Ketuk "Lanjut" → transisi ke Layar Terakhir

---

### 4.7 Layar Terakhir (Kupon Spesial Kedai Lia)

**Deskripsi:**
Layar penutup interaktif berisi 3 kupon hadiah yang bisa diketuk/diklaim Lia (tanpa membocorkan buket bunga), dengan tombol kembali ke layar Hadiah jika ingin melihat ulang foto & puisi.

**Elemen Visual:**
- Kanopi kedai di atas + sprite Lia
- Judul: "Kupon Spesial Kedai Lia"
- 3 kartu kupon bergaya tiket kafe:
  1. `1× Matcha atau Kopi Favorit`
  2. `1× Peluk Tanpa Batas`
  3. `1× Hadiah Rahasia` ("Tagih langsung ke Pram sekarang")
- Tombol sekunder: "Lihat lagi foto & puisi"

**Interaksi:**
- Ketuk setiap kupon → stempel "Diklaim" muncul dengan animasi pegas
- Ketiga kupon diklaim → kartu penutup "Semua kupon udah aktif! Sekarang tinggal tagih ke Pram ya 💕" + confetti
- Ketuk "Lihat lagi foto & puisi" → slide kembali ke layar Hadiah
- Musik piano tetap bermain

**Kriteria Selesai (Ya/Tidak):**
- [ ] 3 kupon interaktif bisa diketuk dan berubah status menjadi "Diklaim"
- [ ] Pesan penutup + confetti muncul saat semua 3 kupon diklaim
- [ ] Tombol kembali ke Hadiah berfungsi mulus
- [ ] Musik tetap bermain di background
- [ ] Layout responsif di iPhone 15 portrait tanpa overflow

---

## 5. Teks UI Lengkap

### Tone & Voice
- **Gaya:** Santai, lucu, hangat, personal
- **Persona:** Pram yang ngomong ke Lia (second person "kamu")
- **Hindari:** Formal, kaku, klise yang berlebihan
- **Pakai:** Emoji secukupnya, bahasa sehari-hari, inside jokes (tinggi badan, Pram, kopi)

### Contoh Teks Per Konteks

**Pesan Error/Hint:**
- "Hmm, kayaknya bukan kamu deh 👀"
- "Ups, coba lihat pesanannya lagi!"
- "Yaa ampun, coba inget-inget lagi deh! 💭"

**Pesan Sukses:**
- "Perfect! Pram pasti suka ☕💖"
- "Kerja bagus! Lia emang jago ☕🍵💚"
- "Bener banget! 💯"
- "Perfect score! Lia emang the best 🌟"

**Instruksi:**
- "Ketuk buat buka"
- "Tiup lilinnya! 🎂"
- "Ketuk untuk balik"

**Narasi/Dialog:**
- "Siapa ya yang ultah? 🤔"
- "Pram: Kopi susu, less sugar, extra sayang 💕"
- "Hei, pendek ya?" → "Bukan. Ini ukuran gemes. 158 cm yang pas buat dipeluk 💕"

---

## 6. Kebutuhan Non-Fungsional

### 6.1 Performance
- **Load time awal:** < 3 detik pada koneksi 4G
- **Musik:** Preload audio sebelum mulai, tidak boleh delay saat splash
- **Animasi:** Smooth 30fps minimum, hindari jank di iPhone
- **Asset foto:** Optimasi ukuran < 500KB per foto (total < 2.5MB)

### 6.2 Responsiveness
- **Target device:** iPhone 15, Safari, portrait mode (390 x 844 px)
- **Fallback:** Responsif di mobile portrait lain (320px - 428px width)
- **Tidak support:** Desktop, tablet, landscape (boleh tampil pesan "Buka di HP, portrait mode ya!")

### 6.3 Accessibility
- **Contrast:** Semua teks memenuhi WCAG AA (minimum 4.5:1 untuk body text)
- **Font size:** Minimum 14px untuk body, 16px untuk instruksi utama
- **Touch target:** Minimum 44x44px untuk semua tombol/interaksi
- **Fallback mikrofon:** Harus tersedia dan jelas (tombol "Tiup pakai jari")

### 6.4 Browser Compatibility
- **Primary:** Safari iOS 15+ (iPhone 15 menggunakan iOS 17+)
- **Fallback:** Chrome/Firefox mobile (best effort)
- **API:** Gunakan Web Audio API untuk mikrofon dengan proper permission handling

### 6.5 Data & Security
- **SQLite:** Read-only access, hanya untuk validasi login (1 row: nama, tanggal jadian)
- **Tidak ada:** Cookie, localStorage, session storage, analytics, tracking
- **Privacy:** Tidak ada data dikirim ke server selain initial page load

### 6.6 Deployment
- **Platform:** Vercel
- **Functions:** Vercel Serverless Functions untuk read SQLite (jika diperlukan, atau bisa hardcode di build time)
- **Domain:** Default Vercel domain (*.vercel.app) atau custom jika ada
- **Environment:** Production-ready sebelum 29 Desember 2026

---

## 7. Risiko & Mitigasi

### 7.1 Risiko Teknis

| Risiko | Dampak | Probabilitas | Mitigasi |
|--------|--------|--------------|----------|
| Mikrofon permission ditolak | User tidak bisa tiup lilin dengan mic | Tinggi | Tombol fallback "Tiup pakai jari" selalu visible (P0) |
| Musik tidak autoplay (Safari policy) | Pengalaman kurang immersive | Sedang | Musik dimulai saat user ketuk tombol pertama (splash), user interaction unlock audio |
| Foto tidak ter-load (koneksi lambat) | Layar hadiah kosong/broken | Sedang | Loading state + retry + fallback placeholder "💕" |
| SQLite query error | Login gagal | Rendah | Hardcode kredensial di build time sebagai fallback |
| Performance issue di device lama | Lag/jank | Rendah | Target iPhone 15, tapi optimize asset + animasi CSS ringan |

### 7.2 Risiko Konten

| Risiko | Dampak | Probabilitas | Mitigasi |
|--------|--------|--------------|----------|
| Typo di puisi/struk | Merusak kesan personal | Rendah | Review ketat sebelum deploy, copy-paste langsung dari spec |
| Caption foto placeholder jelek | Kehilangan momen saat ganti foto | Sedang | Tulis caption placeholder yang gampang dicari (format jelas, misal "[CAPTION 1: ...") |
| Humor tinggi badan menyinggung | Mood rusak | Rendah | Selalu tutup dengan pujian/affirming statement sesuai spec |

### 7.3 Risiko Jadwal

| Risiko | Dampak | Probabilitas | Mitigasi |
|--------|--------|--------------|----------|
| Tidak selesai sebelum 29 Des 2026 | Hadiah terlambat | Rendah | Prioritas P0 selesai dulu (see section 8) |
| Testing tidak cukup di device asli | Bug saat event | Sedang | Test di iPhone 15 / Safari iOS minimal 2 hari sebelum |
| Deployment issue last minute | Website tidak accessible | Rendah | Deploy ke Vercel staging 1 minggu sebelum, production 2 hari sebelum |

---

## 8. Prioritas Fitur

### P0 (Must Have - MVP)
**Deadline:** 25 Desember 2026

✅ Harus selesai agar website fungsional untuk momen spesial.

- Splash screen dengan tombol
- Musik autoplay (triggered by user interaction)
- Login dengan validasi
- Peta Kedai Lia dengan 4 stasiun + HUD hati
- **Tugas A:** Latte Art
- **Tugas B:** Barista Rush
- Tiup Lilin (versi tombol fallback)
- Section Hadiah: 5 foto polaroid (flip interaction)
- Section Hadiah: Puisi
- Section Hadiah: Struk kasir
- Layar Terakhir
- Responsive layout iPhone portrait
- Deploy ke Vercel production

### P1 (Should Have)
**Deadline:** 27 Desember 2026

🎯 Meningkatkan experience, tapi tidak critical.

- **Tugas C:** Kartu Kenangan (memory match)
- **Tugas D:** Tuang Pas (timing tahan-lepas)
- Tiup Lilin (versi mikrofon + permission handling)
- Animasi transisi antar layar (fade/slide)
- Loading state untuk foto

### P2 (Nice to Have)
**Deadline:** 28 Desember 2026 (jika ada waktu)

✨ Polish dan delight, bisa diskip kalau waktu mepet.

- Animasi karakter Lia jalan di peta
- Particle effect saat tugas selesai
- Background music fade in/out
- Dekorasi/ornamen tambahan di UI
- Easter egg tersembunyi
- Animasi confetti di layar terakhir

---

## 9. Asumsi yang Diambil

Berikut asumsi-asumsi yang saya buat dalam menyusun PRD ini:

### 9.1 Teknis
1. **Musik file sudah tersedia** di `public/audio/happy-birthday.mp3` dan formatnya compatible dengan Web Audio API (MP3/WAV)
2. **SQLite database** sudah tersedia dengan schema sederhana (tabel minimal: `credentials` dengan kolom `nickname` dan `anniversary_date`), atau kredensial bisa di-hardcode di environment variable
3. **5 foto sudah disediakan** oleh Pram di `private/photos/photo1.jpg` s/d `photo5.jpg` sebelum development selesai
4. **Koneksi internet stabil** saat Lia membuka website (WiFi/4G dengan speed >2Mbps)
5. **iPhone 15 dengan iOS versi terbaru** (iOS 17+), Safari up-to-date
6. **Tidak ada user lain** yang akan mengakses website ini (single-user experience, tidak perlu user management)

### 9.2 Konten & Desain
7. **Karakter Lia dan asset visual** akan dibuat orisinal (bukan ambil dari Papi Kos Simulator), bisa menggunakan sprite sederhana atau icon/ilustrasi flat design
8. **Warna pink pastel** menggunakan palette sekitar `#FFD6E8`, `#FFC4DD`, `#FFB3D9` atau serupa (soft, tidak neon)
9. **Font** akan menggunakan Google Fonts atau system font (tidak perlu custom font berbayar)
10. **Caption foto placeholder** akan diganti oleh Pram sebelum deployment, maka format caption dibuat jelas dan mudah dicari (misal dalam constant/config file terpisah)

### 9.3 Interaksi & Gameplay
11. **Durasi total experience 5-7 menit** adalah estimasi untuk user pertama kali, tanpa skip/fast-forward
12. **"Tidak ada game over"** berarti semua tugas pasti bisa diselesaikan tanpa kondisi gagal yang memblokir progress
13. **Urutan tugas tidak wajib linear** (user bisa pilih tugas di peta sesuai keinginan), tapi semua harus selesai untuk lanjut ke Tiup Lilin
14. **Mikrofon permission ditolak** adalah skenario umum, maka tombol fallback harus sangat jelas dan tidak tersembunyi

### 9.4 Scope & Batasan
15. **Tidak ada halaman admin/CMS** untuk update konten dinamis (semua konten hardcoded atau dari asset files)
16. **Tidak ada analytics atau tracking** (purely client-side experience setelah load)
17. **Tidak ada save/resume** (user diharapkan menyelesaikan dalam 1 session, tapi jika refresh halaman, harus mulai dari awal)
18. **Tidak ada multiplayer atau social sharing** (purely personal, tidak ada tombol share ke social media)

### 9.5 Testing & Deployment
19. **Testing akan dilakukan di device asli** (iPhone 15 atau simulator) minimal 2 hari sebelum 29 Desember
20. **Vercel deployment** tidak memiliki hambatan (account sudah setup, domain ready, no billing issue)
21. **Konten struk kasir dan puisi FINAL** (tidak akan ada perubahan teks, karena sudah final di spec)

---

## Penutup

PRD ini menjelaskan keseluruhan produk "Kedai Lia" sebagai hadiah ulang tahun interaktif. Fokus utama ada pada **pengalaman personal yang hangat dan menyenangkan**, dengan mini games sederhana yang mencerminkan kepribadian Lia.

**Next Steps:**
1. ✅ Review dan approval PRD ini oleh Pram
2. ⚙️ Setup project structure (React + Vite + Vercel)
3. 🎨 Design asset (sprite Lia, icon stasiun, kado, dll)
4. 💻 Development sprint (prioritas P0 → P1 → P2)
5. 🧪 Testing di iPhone 15 / Safari iOS
6. 🚀 Deploy to Vercel production
7. 🎂 Launch pada 29 Desember 2026!

**Kontak untuk perubahan:** Jika ada perubahan konten (puisi, struk, caption foto) atau feedback setelah testing, dokumentasikan sebagai addendum PRD ini.

---

**Dibuat oleh:** Kiro AI
**Untuk:** Pram & Lia 💕
**Tanggal:** 27 Desember 2026
**Versi:** 1.0
