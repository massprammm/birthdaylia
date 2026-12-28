/**
 * Data sprite pixel art (karakter & objek).
 * Setiap karakter = 1 pixel, kunci warna lihat PALETTE.
 * `mirror()` dipakai untuk sprite simetris: tulis setengah kiri, kanan dicerminkan.
 *
 * Lia dibuat mengikuti foto referensi dari Pram: rambut hitam bergelombang sebahu
 * dengan belahan tengah, kacamata bulat bingkai gelap, senyum tipis, tindik hidung
 * kecil, dan atasan merah.
 */

export const PALETTE = {
  o: '#4A2E35', // outline / teks
  g: '#4A2E2A', // bingkai kacamata bulat gelap
  h: '#1F1820', // rambut hitam
  H: '#4A3B47', // highlight rambut
  s: '#E3AE86', // kulit sawo cerah
  S: '#C48B66', // bayangan kulit
  b: '#E4877F', // blush
  l: '#B5605C', // bibir
  e: '#2A1A1F', // mata
  n: '#E9E1EA', // tindik hidung
  t: '#D93A2F', // atasan merah
  T: '#B02A22', // lipatan atasan
  w: '#FFFFFF',
  y: '#FFF7F0', // cream (apron)
  p: '#FFD6E5', // pink pastel
  P: '#FF8FBA', // pink dark
  c: '#6B4A3A', // kopi
  C: '#A0705A', // kopi terang
  m: '#B8D8A8', // matcha
  M: '#7FA86E', // matcha gelap
  k: '#EDE3E6', // kaca
  i: '#D9F0F7', // es
  I: '#A9D6E8', // es gelap
  r: '#C98B5E', // kayu
  R: '#A0663F', // kayu gelap
};

const mirror = (rows) => rows.map((half) => half + [...half].reverse().join(''));
const setPx = (rows, r, c, ch) =>
  rows.map((row, i) => (i === r ? row.slice(0, c) + ch + row.slice(c + 1) : row));

/* ---------- Lia (22 x 31) ---------- */
const HEAD_HALF = [
  '.......oooo',
  '.....oohhhh',
  '...oohhhhhh',
  '..ohhhhhhhH',
  '.ohhhhhhhhH',
  '.ohhhhhhhhH',
  'ohhhhhhhhss',
  'ohhhhhhhsss',
  'ohhhhhhssss',
  'ohhhggggsss',
  'ohhgseesggg',
  'ohhgseesgss',
  'ohhgssssgss',
  'ohhsggggsss',
  'ohhsbbsssss',
  'ohhsssssssS',
  'ohhsssslsss',
  'ohhssssslll',
  'ohhhhssssss',
  'ohhhhhooooo',
  'ohhhhhhhSss',
  'ohhhHhhhSss',
];

// Tindik hidung kecil di sisi kiri hidung (sama seperti di foto)
const LIA_HEAD = setPx(mirror(HEAD_HALF), 15, 9, 'n');
// Kedip: kelopak turun, mata tinggal satu baris
const LIA_HEAD_BLINK = LIA_HEAD.map((row, i) =>
  i === 10 ? mirror(['ohhgssssggg'])[0] : row
);

const BODY_HALF = [
  '.otttttttSs',
  'ottttttttts',
  'ottttyyyyyy',
  'otTtoyyyyyP',
  'ossToyyyyyy',
  'ossToyyyyyy',
  '.oooyyyyyyy',
];
const LIA_BODY = mirror(BODY_HALF);

// Tangan terangkat (senang / menyapa)
const CHEER_HALF = [
  'ss.otttttSs',
  'ssottttttts',
  'ottttyyyyyy',
  'otTtoyyyyyP',
  'otTtoyyyyyy',
  'otTtoyyyyyy',
  '.oooyyyyyyy',
];
const LIA_BODY_CHEER = mirror(CHEER_HALF);

const LEGS_IDLE = mirror(['......osso.', '......oPPo.']);
const LEGS_STEP = ['.....osso....osso.....', '....oPPo......oPPo....'];

export const LIA = {
  idle: [...LIA_HEAD, ...LIA_BODY, ...LEGS_IDLE],
  blink: [...LIA_HEAD_BLINK, ...LIA_BODY, ...LEGS_IDLE],
  step: [...LIA_HEAD, ...LIA_BODY, ...LEGS_STEP],
  cheer: [...LIA_HEAD_BLINK, ...LIA_BODY_CHEER, ...LEGS_IDLE],
};

/* ---------- Pelanggan (12 x 13), warna rambut & baju diganti lewat palette ---------- */
export const CUSTOMER = mirror([
  '...ooo',
  '..ohhh',
  '.ohhhh',
  '.ohsss',
  '.osess',
  '.osssl',
  '..osss',
  '..oooo',
  '.oBBBB',
  'oBBBBB',
  'oBBBBB',
  '.oBBBB',
  '..oooo',
]);

export const CUSTOMER_LOOKS = [
  { h: '#6B4A3A', B: '#B8D8A8' },
  { h: '#2B2B33', B: '#A9D6E8' },
  { h: '#A0705A', B: '#FFD6E5' },
  { h: '#4A2E35', B: '#F7D08A' },
];

// Kartu belakang untuk memory match
export const CARD_BACK = [
  'oooooooooo',
  'oPPPPPPPPo',
  'oPPPPPPPPo',
  'oPPwwPwwPo',
  'oPwwwwwwPo',
  'oPwwwwwwPo',
  'oPPwwwwPPo',
  'oPPPwwPPPo',
  'oPPPPPPPPo',
  'oPPPPPPPPo',
  'oooooooooo',
];

/* ---------- Objek ---------- */
export const BEAN = [
  '...oooo...',
  '..oCcccoo.',
  '.oCccccco.',
  '.oCccoccco',
  'oCccocccco',
  'occcocccco',
  'occcocccco',
  'occccoccco',
  '.occccocco',
  '.occccocco',
  '..occccoo.',
  '...oooo...',
];

export const LEAF = [
  '......oo..',
  '....oommo.',
  '...ommmmo.',
  '..ommMmmo.',
  '.ommmMmmo.',
  '.ommMmmo..',
  'ommmMmmo..',
  'ommMmmo...',
  'omMmmo....',
  'oMmoo.....',
  'oMo.......',
  'o.........',
];

export const HEART = [
  '.oooo..oooo.',
  'oPPPPooPPPPo',
  'oPwwPPPPPPPo',
  'oPwPPPPPPPPo',
  'oPPPPPPPPPPo',
  '.oPPPPPPPPo.',
  '..oPPPPPPo..',
  '...oPPPPo...',
  '....oPPo....',
  '.....oo.....',
];

// Hati kosong untuk HUD: isi cream
export const HEART_EMPTY_PALETTE = { P: '#FFF7F0', w: '#FFF7F0' };

export const JAR = [
  '..oooooooo..',
  '..oPPPPPPo..',
  '..oooooooo..',
  '..okkkkkko..',
  '.okkkkkkkko.',
  'okwkkkkkkkko',
  'okwkkkkkkkko',
  'okwcckckccko',
  'okccccccccko',
  'okcCccCcccko',
  'okccccccccko',
  '.okccccccko.',
  '..oooooooo..',
];

export const STOOL = [
  '.oooooooooooo.',
  'oppppppppppppo',
  'oPPPPPPPPPPPPo',
  '.oooooooooooo.',
  '..or......ro..',
  '..or......ro..',
  '..orooooooro..',
  '..orRRRRRRro..',
  '..orooooooro..',
  '..or......ro..',
  '.oro......oro.',
  '.ooo......ooo.',
];

export const CUP = [
  'oooooooooo...',
  'occCccccco...',
  'owwwwwwwwoooo',
  'owwPwwwwwo..o',
  'owPPPwwwwo..o',
  'owwPwwwwwoooo',
  '.owwwwwwo....',
  '..oooooo.....',
];

export const MILK = [
  '...oooo...',
  '..owwwwo..',
  '.owwwwwwo.',
  'oooooooooo',
  'owwwwwwwko',
  'oppppppPko',
  'opwwpppPko',
  'oppppppPko',
  'owwwwwwwko',
  'owwwwwwwko',
  'oooooooooo',
];

export const SUGAR = [
  '...oooooo...',
  '...owwwwo...',
  '...owwwko...',
  '...okkkko...',
  'oooooooooooo',
  'owwwwoowwwwo',
  'owwwkoowwwko',
  'owwwkoowwwko',
  'okkkkookkkko',
  'oooooooooooo',
];

export const PAPER = [
  'oooooooooo',
  'owwwwwwwwo',
  'owoooooowo',
  'owwwwwwwwo',
  'owoooooowo',
  'owwwwwwwwo',
  'owooowwwwo',
  'owwwwPwPwo',
  'owwwwPPPwo',
  'owwwwwPwwo',
  'oooooooooo',
];

export const ICE = [
  '..ooooooo..',
  '.owwiiiiio.',
  'owwiiiiiIIo',
  'owiiiiiiIIo',
  'oiiiiiiiIIo',
  'oiiiiiiiIIo',
  'oiiiiiiIIIo',
  'oIiiiiIIIIo',
  '.oIIIIIIIo.',
  '..ooooooo..',
];
