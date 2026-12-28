/**
 * Character & Theme Configuration
 * Ganti nilai di sini untuk customize karakter, minuman, dan inside joke
 */

export const CHARACTER = {
  name: 'Lia',
  
  // Karakter sprite (16x24 pixel)
  appearance: {
    hair: {
      color: '#6B4A3A', // Coklat
      style: 'shoulder-length', // Sebahu
    },
    hasGlasses: true,
    outfit: {
      top: '#FFFFFF', // Baju putih
      apron: '#FFD6E5', // Apron pink pastel
    },
  },
  
  // Minuman favorit / menu andalan
  favoritedrink: {
    name: 'Matcha Latte',
    nameShort: 'matcha latte',
    emoji: '🍵',
    description: 'Menu andalan kedai, minuman favorit Lia',
  },
  
  // Inside joke
  insideJoke: {
    setup: 'Hei, pendek ya?',
    punchline: 'Pendeknya gemesin',
    fullPhrase: 'Pendeknya gemesin',
    context: 'Selalu berakhir sebagai pujian',
  },
  
  // Physical traits
  height: {
    cm: 158,
    description: '158 cm yang pas buat dipeluk',
  },
};

export const CAFE_NAME = 'Kedai Lia';

export const MENU_ITEMS = [
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    price: 'SIGNATURE',
    isSpecial: true,
  },
  {
    id: 'kopi-susu',
    name: 'Kopi Susu',
    price: 'UNLIMITED',
  },
];
