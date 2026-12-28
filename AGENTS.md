# Aturan Kerja Agent

## Sumber Kebenaran
1. **docs/PRD.md** adalah sumber kebenaran utama untuk fitur, flow, dan konten.
2. **docs/design.md** adalah sumber kebenaran untuk visual, layout, dan teknis.
3. Jika PRD dan design.md bertentangan atau kurang jelas, **TANYA dulu, jangan mengarang**.

## Workflow
4. Baca **docs/tasks.md** sebelum mulai kerja.
5. Kerjakan **SATU task per giliran**, edit hanya file yang relevan dengan task tersebut.
6. Task selesai HANYA jika:
   - Build lolos tanpa error (`npm run build`)
   - Kriteria selesai di PRD sudah dicek
   - Laporan: file yang berubah, cara mengetes, hal yang belum bisa diverifikasi
7. Setelah selesai, centang task di **docs/tasks.md** lalu **BERHENTI**.

## Batasan Fitur & Library
8. **JANGAN** tambah fitur, library, halaman, atau endpoint di luar PRD/design.md.
9. Dependency yang **diizinkan**:
   - react, react-dom, vite, @vitejs/plugin-react
   - better-sqlite3 (production)
   - sharp (devDependencies)
   - canvas-confetti (optional, P2 saja)
10. **Minta izin** sebelum:
    - Tambah dependency lain
    - Hapus file existing
    - Ubah skema database
    - Ubah stack teknologi
    - Deploy ke Vercel

## Keamanan & Privacy
11. **JANGAN** tulis tanggal jadian, SESSION_SECRET, atau nilai env di:
    - Kode sumber
    - Dokumentasi
    - Commit message
12. Sediakan **.env.example** berisi nama variabel saja (tanpa nilai).
13. Pastikan **.env** dan **private/** masuk **.gitignore**.
14. **JANGAN** taruh foto di **public/**, pakai SQLite BLOB sesuai design.md.
15. Tambahkan meta tag `<meta name="robots" content="noindex, nofollow">` di HTML.

## Konten yang Tidak Boleh Diubah
16. **Puisi** di PRD section 4.6.2 TIDAK BOLEH diubah (copy-paste persis).
17. **Struk kasir** di PRD section 4.6.3 TIDAK BOLEH diubah (copy-paste persis).
18. **Candaan tinggi badan** selalu berakhir sebagai **pujian** ("ukuran gemes", "pas buat dipeluk").

## Aturan iPhone Safari (WAJIB)
19. `audio.play()` dipanggil **LANGSUNG** di event handler, **sebelum** await apapun.
20. Mikrofon:
    - Minta permission hanya setelah tombol diketuk
    - Pause musik saat deteksi
    - `echoCancellation`, `noiseSuppression`, `autoGainControl` = **false**
    - Matikan track setelah selesai
    - Izin ditolak atau 8 detik timeout → highlight tombol fallback
21. Gunakan **100dvh**, **viewport-fit=cover**, **safe-area-inset**.
22. Font input **minimal 16px** (hindari auto-zoom iOS).
23. **touch-action: manipulation** di button.
24. Jangan bergantung pada hover atau navigator.vibrate.

## Prioritas
25. Fokus pada **P0 features** (lihat PRD section 8) untuk MVP.
26. P1 dan P2 hanya setelah P0 selesai dan disetujui.

## Komunikasi
27. Jika ada keraguan atau ambiguitas, **TANYA** sebelum implement.
28. Laporkan blocker atau ketergantungan eksternal (foto belum ada, env belum diset).
29. Jangan assume nilai config atau credential.

## Testing & Quality
30. Manual test di browser setelah setiap task (minimal Chrome/Safari).
31. Pastikan tidak ada console error atau warning krusial.
32. Cek kontras warna sesuai design.md (WCAG AA minimum).
33. Verifikasi touch target minimal 48px.

---

**Prinsip Utama:**
- **Jangan mengarang.** Ikuti dokumen.
- **Satu task, satu giliran.** Fokus dan selesaikan dengan baik.
- **Keamanan dan privacy.** Jangan commit secrets.
- **Tanya jika ragu.** Lebih baik tanya daripada salah arah.
