/**
 * Mock API untuk `npm run dev` (tanpa Vercel functions).
 * Tanggal jadian dibaca dari .env lewat vite.config.js, tidak pernah ditulis di source.
 */

/* global __DEV_ANNIVERSARY_DATE__ */
const DEV_DATE = typeof __DEV_ANNIVERSARY_DATE__ !== 'undefined' ? __DEV_ANNIVERSARY_DATE__ : '';

// Sesi mock hanya hidup di memori (refresh = mulai dari awal, sesuai PRD 9.4)
let mockSession = false;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async login(nickname, date) {
    await wait(350);

    if (!DEV_DATE) {
      throw new Error('ANNIVERSARY_DATE belum diisi di .env (mode dev)');
    }

    const nicknameMatch = nickname.toLowerCase().trim() === 'lia';
    const dateMatch = date === DEV_DATE;

    if (!nicknameMatch && !dateMatch) {
      throw new Error('Yaa ampun, coba inget-inget lagi deh! 💭');
    }
    if (!nicknameMatch) {
      throw new Error('Hmm, kayaknya bukan kamu deh 👀');
    }
    if (!dateMatch) {
      throw new Error('Ehh, masa lupa tanggal jadian? Coba lagi dong 😆');
    }

    mockSession = true;
    return { success: true };
  },

  async getContent() {
    await wait(400);

    if (!mockSession) {
      throw new Error('Unauthorized');
    }

    return {
      poem: [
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
      ],
      quiz: [
        {
          question: 'Lia paling suka apa?',
          options: ['A. Kopi', 'B. Matcha', 'C. Pram', 'D. Semua benar'],
          answer: 3,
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
      ],
      text: {
        struk_content: `=============================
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
=============================`,
      },
      photos: [
        { id: 1, sort: 1, caption: 'Kopi pertama bareng, kamu yang racik ☕' },
        { id: 2, sort: 2, caption: 'Ketawa kita selalu lebih keras dari yang lain 😂' },
        { id: 3, sort: 3, caption: 'Jam 3 pagi, chat kita masih jalan 💬' },
        { id: 4, sort: 4, caption: '158 cm yang paling pas di pelukan 💕' },
        { id: 5, sort: 5, caption: 'Semoga setiap ultahmu, aku ada di sini 🎂' },
      ],
    };
  },

  getPhotoUrl(id) {
    // Di mode dev, vite.config.js menyajikan BLOB langsung dari data/content.db
    return `/api/photo?id=${id}`;
  },
};
