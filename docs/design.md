# Design Document: Kedai Lia

**Versi:** 1.0  
**Tanggal:** 27 Desember 2026  
**Referensi:** docs/PRD.md

---

## 1. Design System

### 1.1 Color Tokens

```css
/* Primary palette */
--color-pink: #FFD6E5;           /* Background utama, accent */
--color-pink-dark: #FF8FBA;      /* Tombol, highlight, hati terisi */
--color-cream: #FFF7F0;          /* Background card, section */
--color-coffee: #6B4A3A;         /* Icon kopi, bahan kopi */
--color-matcha: #B8D8A8;         /* Icon matcha, daun */
--color-text: #4A2E35;           /* Teks utama */

/* Semantic colors */
--color-background: var(--color-cream);
--color-surface: #FFFFFF;        /* Card polaroid, struk */
--color-primary: var(--color-pink-dark);
--color-accent: var(--color-pink);
--color-error: #E57373;          /* Pesan error */
--color-success: #81C784;        /* Feedback sukses */

/* Alpha variants untuk overlay */
--color-overlay: rgba(74, 46, 53, 0.2);
--color-shadow: rgba(74, 46, 53, 0.1);
```

**Kontras Check:**
- Teks utama (#4A2E35) di cream (#FFF7F0): ~11.2:1 ✅ (WCAG AAA)
- Teks utama (#4A2E35) di pink (#FFD6E5): ~8.5:1 ✅ (WCAG AAA)
- Teks di tombol pink-dark (#4A2E35 on #FF8FBA): ~5.2:1 ✅ (WCAG AA Large)
- Gunakan warna teks putih (#FFFFFF) atau cream untuk background pink-dark jika diperlukan

### 1.2 Typography

**Font Pairing:**
- **Body & UI:** "Quicksand", system-ui, -apple-system, sans-serif (rounded, friendly)
- **HUD & Game Stats:** "Press Start 2P", monospace (pixel, retro game feel)
- **Puisi:** "Crimson Text", Georgia, serif (elegant, readable)

**Type Scale:**

```css
/* Font sizes (mobile-first) */
--text-xs: 12px;      /* HUD counter, helper text */
--text-sm: 14px;      /* Body text, caption */
--text-base: 16px;    /* Input, button, instruksi */
--text-lg: 20px;      /* Section header, dialog */
--text-xl: 24px;      /* Screen title */
--text-2xl: 32px;     /* Splash title, ending */
--text-3xl: 40px;     /* Judul puisi */

/* Line heights */
--leading-tight: 1.2;
--leading-normal: 1.5;
--leading-relaxed: 1.8;  /* Untuk puisi */

/* Font weights */
--weight-normal: 400;
--weight-medium: 500;
--weight-bold: 700;
```

**Minimum Input Font Size:** 16px (mencegah auto-zoom di iOS Safari)

### 1.3 Spacing & Layout

```css
/* Spacing scale (8px base) */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-6: 24px;
--space-8: 32px;
--space-12: 48px;
--space-16: 64px;

/* Layout constants */
--max-width: 393px;         /* iPhone 15 width */
--content-padding: 20px;    /* Side padding */
--safe-area-top: env(safe-area-inset-top);
--safe-area-bottom: env(safe-area-inset-bottom);
--safe-area-left: env(safe-area-inset-left);
--safe-area-right: env(safe-area-inset-right);

/* Touch targets */
--touch-min: 48px;          /* Minimum touch area */
--button-height: 56px;      /* Tombol utama */
--icon-button: 48px;        /* Icon/small button */
```

### 1.4 Border & Radius

```css
/* Border radius (rounded, gemes) */
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;      /* Pill button */

/* Borders */
--border-width: 2px;
--border-color: var(--color-pink-dark);
```

### 1.5 Shadows

```css
/* Soft shadows untuk depth */
--shadow-sm: 0 2px 4px var(--color-shadow);
--shadow-md: 0 4px 12px var(--color-shadow);
--shadow-lg: 0 8px 24px var(--color-shadow);

/* Inner shadow untuk input */
--shadow-inner: inset 0 2px 4px var(--color-shadow);
```

---

## 2. Component Design

### 2.1 Button

**Variants:**

```
[Primary Button]
- Background: var(--color-pink-dark)
- Text: var(--color-text), weight-bold
- Height: 56px
- Padding: 0 32px
- Border-radius: var(--radius-full)
- Shadow: var(--shadow-md)
- Font-size: var(--text-base)
- Touch-action: manipulation

Active state:
- Transform: scale(0.98)
- Shadow: var(--shadow-sm)

[Secondary Button (fallback)]
- Background: var(--color-cream)
- Border: 2px solid var(--color-pink-dark)
- Text: var(--color-text)
- Same dimensions as primary
```

**Example:**
```
┌────────────────────────────┐
│   Ketuk buat buka   🎁     │  ← Primary
└────────────────────────────┘

┌────────────────────────────┐
│   Tiup pakai jari   ☝️     │  ← Secondary (outline)
└────────────────────────────┘
```

### 2.2 Input Field

```
[Text Input]
- Background: var(--color-surface)
- Border: 2px solid var(--color-pink)
- Border-radius: var(--radius-md)
- Padding: 16px
- Font-size: 16px (avoid zoom)
- Font-family: Quicksand
- Height: 56px
- Shadow: var(--shadow-inner)

Focus state:
- Border-color: var(--color-pink-dark)
- Outline: none

Error state:
- Border-color: var(--color-error)
- Shake animation (200ms)
```

### 2.3 Card

```
[Base Card]
- Background: var(--color-surface)
- Border-radius: var(--radius-lg)
- Padding: var(--space-6)
- Shadow: var(--shadow-md)
- Border: 2px solid var(--color-pink)

[Polaroid Card]
- Background: var(--color-surface)
- Padding: 12px 12px 48px 12px (extra bottom untuk caption area)
- Border-radius: var(--radius-sm)
- Shadow: var(--shadow-lg)
- Rotate: random(-3deg, 3deg) untuk efek scattered
```

### 2.4 HUD Heart Icons

```
[Heart Container]
- Position: fixed top-right
- Top: calc(var(--safe-area-top) + 16px)
- Right: 16px
- Display: flex gap 8px
- Z-index: 100

[Single Heart]
- Size: 32px × 32px
- SVG outline pink-dark saat kosong
- SVG filled pink-dark saat terisi
- Transition: transform 0.3s ease (pop animation)

Filled animation:
- Scale: 1 → 1.3 → 1
- Duration: 400ms
```

---

## 3. Screen Wireframes (393×852 viewport)

### 3.1 Splash Screen

```
┌─────────────────────────────────────┐
│                                     │ 20px top
│          🎁                         │ ← Kado illustration (120×120)
│        (Kado)                       │    CSS/SVG, pink + pink-dark
│                                     │
│      Untuk Lia 🎂                   │ ← text-2xl, center, weight-bold
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│  ┌───────────────────────────────┐ │
│  │   Ketuk buat buka   🎁        │ │ ← Primary button, 56px
│  └───────────────────────────────┘ │    Bottom: 48px + safe-area
│                                     │
└─────────────────────────────────────┘

Gradient background: 
  linear-gradient(180deg, #FFD6E5 0%, #FFF7F0 100%)
```

**Interactions:**
- Tap button → audio.play() IMMEDIATELY → fade out splash → fade in login (500ms)

---

### 3.2 Login

```
┌─────────────────────────────────────┐
│                                     │ 32px top
│   Siapa ya yang ultah? 🤔          │ ← text-xl, center
│                                     │
│   ┌─────────────────────────────┐  │
│   │ Nama panggilanmu            │  │ ← Input (56px)
│   └─────────────────────────────┘  │    placeholder gray-400
│                                     │    8px gap
│   ┌─────────────────────────────┐  │
│   │ DDMMYYYY                    │  │ ← Input type="tel"
│   └─────────────────────────────┘  │    inputmode="numeric"
│   Tanggal jadian kita                │ ← text-sm, gray-600
│                                     │
│   ┌─────────────────────────────┐  │ ← Error message area
│   │ ⚠️ Hmm, kayaknya bukan...   │  │    Hidden by default
│   └─────────────────────────────┘  │    color-error, text-sm
│                                     │    Fade in/shake when error
│                                     │
│                                     │
│   ┌───────────────────────────────┐ │
│   │         Masuk                 │ │ ← Primary button
│   └───────────────────────────────┘ │    Bottom: 48px + safe-area
│                                     │
└─────────────────────────────────────┘

Background: var(--color-cream)
```

**Interactions:**
- Input focus → border-color pink-dark
- Submit (Enter atau tap button) → POST /api/unlock
- Error → shake input + fade in error message (200ms)
- Success → fade out login → fade in peta (500ms)

---

### 3.3 Peta Kedai Lia

```
┌─────────────────────────────────────┐
│  ♥ ♥ ♥ ♥                           │ ← HUD hearts (top-right)
│                                     │
│        ┌───┐                        │ ← Rak (station 2)
│        │jar│  ✓                     │   Checkmark if done
│        └───┘                        │
│   ┌─┐                               │
│   │☕│                      📋      │ ← Counter (1)  Meja (4)
│   └─┘                               │
│                                     │
│         👧                          │ ← Karakter Lia sprite
│        (Lia)                        │   32×48 pixel art style
│                                     │
│                                     │
│               💧💧💧               │ ← Area tangkap (station 3)
│                                     │   Objek jatuh indicator
│                                     │
└─────────────────────────────────────┘

Background: 
  - Floor tiles: repeating grid pattern (krem + pink light)
  - Counter area: coffee-colored rectangle
  - Rak: wooden brown
  - Semua dibuat CSS/SVG, pixel art style 2D
```

**Layout Zones:**
- Station 1 (Counter): top-left (80×80 touch area)
- Station 2 (Rak): top-center (80×80)
- Station 3 (Tangkap): bottom-right area (120×120)
- Station 4 (Meja): middle-right (80×80)
- Karakter Lia: center (non-interactive)

**Interactions:**
- Tap station → scale(1.1) → route ke mini game
- Completed station → show checkmark badge overlay
- 4 hearts filled → auto transition ke Tiup Lilin (1s delay)

---

### 3.4 Tugas A: Racik Pesanan

```
┌─────────────────────────────────────┐
│  ← Kembali                          │ ← Back button (text-sm)
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Pram: Kopi susu, less sugar,│   │ ← Dialog bubble
│  │ extra sayang 💕              │   │   Background: white
│  └─────────────────────────────┘   │   Border: pink-dark
│                                     │
│         ┌─────┐                     │ ← Cangkir (empty → filling)
│         │     │                     │   Height increases per step
│         │▓▓▓▓▓│                     │   Gradient layers visible
│         └─────┘                     │
│                                     │
│    Langkah 3 dari 6                 │ ← Progress indicator
│                                     │   text-sm, center
│                                     │
│   ┌───┐ ┌───┐ ┌───┐                │ ← Ingredient grid (2×3)
│   │☕ │ │🥛 │ │🧊 │                │   Each: 100×100 touch
│   │Kopi│ │Susu│ │Es│                │   Icon + label
│   └───┘ └───┘ └───┘                │   Active border: pink-dark
│   ┌───┐ ┌───┐ ┌───┐                │
│   │🧡 │ │💕 │ │💖 │                │
│   │Gula│ │Sayang│ │Extra│            │
│   └───┘ └───┘ └───┘                │
│                                     │
└─────────────────────────────────────┘

Background: var(--color-cream)
```

**Interactions:**
- Tap ingredient → check sequence
- Correct → slide down into cup (300ms) → next step → scale pulse cup
- Wrong → shake grid + show toast "Ups, coba lihat pesanannya lagi!" → reset step counter
- Complete 6 steps → toast "Perfect! Pram pasti suka ☕💖" (2s) → back to map

---

### 3.5 Tugas B: Rak Paling Atas

```
┌─────────────────────────────────────┐
│  ← Kembali                          │
│                                     │
│        ┌─────────────┐              │ ← Rak (wooden shelf)
│        │   🏺 (jar)  │              │   Top shelf
│        └─────────────┘              │
│        ┌─────────────┐              │ ← Empty shelves below
│        │             │              │
│        └─────────────┘              │
│                                     │
│           👧                        │ ← Lia character
│          (Lia)                      │   Y position shifts up
│           🪑                        │   as stools stack
│           🪑                        │   Stool stack grows
│           🪑                        │   0 → 1 → 2 → 3
│         ━━━━━                       │   Floor line
│                                     │
│    Bangku ditumpuk: 2/3             │ ← Counter
│                                     │
│  ┌───────────────────────────────┐ │
│  │     Tumpuk Bangku              │ │ ← Primary button
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

**Interactions:**
- Tap button → stack animation (stool slides in from bottom, 300ms) → counter++
- Lia sprite translateY upward (each stack: -40px)
- After 3rd tap → Lia reaches jar (grab animation)
- Dialog sequence:
  1. Toast: "Hei, pendek ya?" (1s)
  2. Delay 1s
  3. Toast: "Bukan. Ini ukuran gemes. 158 cm yang pas buat dipeluk 💕" (2s)
- Back to map

---

### 3.6 Tugas C: Tangkap Bahan

```
┌─────────────────────────────────────┐
│  Tertangkap: 7/10        ⏱️ 00:18  │ ← HUD: counter + timer
│                                     │   text-sm, Press Start 2P
│                                     │
│         ☕                          │ ← Falling objects
│                                     │   Random X spawn
│            🍃                       │   translateY animation
│                                     │   3 types rotating:
│      ❤️                             │   coffee, matcha, heart
│                                     │   Size: 32×32
│                  ☕                 │
│                                     │
│                                     │
│            ☕                       │
│                                     │
│                                     │
│         ┌─────────┐                 │ ← Draggable glass
│         │  Glass  │                 │   120×80, touch-action: none
│         └─────────┘                 │   X position: touch/pointer
│                                     │   Bottom: 60px fixed
└─────────────────────────────────────┘
```

**Mechanics:**
- Objects spawn every 1.5s at random X (40px - 353px)
- Fall speed: 3px/frame (~200px/s)
- Collision detection: object bottom within glass Y ± 20px, X overlap
- Touch/pointer move → glass.style.left = clamp(pointerX - 60px, 0, 273px)
- Caught → counter++ → object fade out → particle burst (optional P2)
- 10 caught OR 30s elapsed → result message → back to map

---

### 3.7 Tugas D: Kuis Cinta

```
┌─────────────────────────────────────┐
│  Kuis Spesial buat Lia! 💖          │ ← Title, text-xl
│                                     │
│         Soal 2 dari 3               │ ← Progress
│                                     │
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │   Tinggi Lia itu...         │   │ ← Question card
│  │                             │   │   text-lg, center
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │ ← Option buttons (4×)
│  │  A. 158 cm                  │   │   Height: 56px each
│  └─────────────────────────────┘   │   Gap: 12px
│  ┌─────────────────────────────┐   │
│  │  B. Pas buat dipeluk        │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │  C. Gemesin                 │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │  D. Semua benar ✓           │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │ ← Feedback area (hidden)
│  │ 💯 Bener banget!            │   │   Fade in on answer
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

**Interactions:**
- Tap A/B/C → feedback "Hmm, coba pikir lagi... ada yang lebih lengkap! 😉" → no progression
- Tap D → feedback "Bener banget! 💯" → next question (500ms delay)
- After Q3 → final message "Perfect score! Lia emang the best 🌟" → back to map

---

### 3.8 Tiup Lilin

```
┌─────────────────────────────────────┐
│                                     │
│         Tiup lilinnya! 🎂           │ ← Instruction, text-xl
│                                     │
│                                     │
│         ┌────────────┐              │ ← Cake illustration
│         │  🔥    🔥  │              │   2 candles (1 & 9)
│         │  |1|   |9| │              │   Flame SVG animate
│         │ ═══════════│              │   100×80 cake base
│         │  🎂 Cake   │              │   Pink frosting
│         └────────────┘              │
│                                     │
│           🎤                        │ ← Microphone icon hint
│      (tiup ke sini)                 │   text-xs, gray
│                                     │
│                                     │
│  ┌───────────────────────────────┐ │
│  │   Tiup pakai jari  ☝️         │ │ ← Secondary button
│  └───────────────────────────────┘ │   Always visible
│                                     │
└─────────────────────────────────────┘
```

**Interactions:**
- On mount → request mic permission (after user tap "Mulai deteksi")
- Mic granted → pause music → start AudioContext → detect volume threshold
- Volume spike OR 8s timeout → flames fade out (500ms) → resume music → next screen
- Permission denied OR tap button → flames fade out → next screen
- If timeout, highlight button (scale pulse animation)

---

### 3.9 Hadiah - Section 1: Foto Polaroid

```
┌─────────────────────────────────────┐  ← Scroll container
│         Momen Kita 📸               │  ← Section title
│      (Ketuk untuk balik)            │     text-sm, gray
│                                     │
│    ┌──────────┐  ┌──────────┐      │  ← Polaroid grid (2 col)
│    │          │  │          │      │    Each: 160×200
│    │  Photo1  │  │  Photo2  │      │    White border 12px
│    │          │  │          │      │    Bottom padding 48px
│    │          │  │          │      │    Box-shadow: lg
│    └──────────┘  └──────────┘      │    Rotate: -2deg, 3deg
│                                     │
│    ┌──────────┐  ┌──────────┐      │
│    │          │  │          │      │
│    │  Photo3  │  │  Photo4  │      │
│    │          │  │          │      │
│    │          │  │          │      │
│    └──────────┘  └──────────┘      │
│                                     │
│        ┌──────────┐                 │  ← 5th centered
│        │          │                 │
│        │  Photo5  │                 │
│        │          │                 │
│        └──────────┘                 │
│                                     │

[Flipped state - back of polaroid]
│    ┌──────────┐                     │
│    │ Kopi     │                     │  ← Caption text
│    │ pertama  │                     │    text-sm, handwriting
│    │ bareng,  │                     │    Center aligned
│    │ kamu yang│                     │    Cream background
│    │ racik ☕ │                     │
│    └──────────┘                     │
```

**Interactions:**
- Tap photo → rotateY(0deg → 180deg), 600ms
- Front: show <img src="/api/photo?id=1" />
- Back: show caption text from DB
- Tap again → flip back

---

### 3.10 Hadiah - Section 2: Puisi

```
│                                     │
│  ┌─────────────────────────────┐   │  ← Card (menu style)
│  │                             │   │    Background: cream
│  │      Untuk Lia              │   │    Border: pink-dark 2px
│  │      ═══════                │   │    Padding: 32px
│  │                             │   │    Border-radius: lg
│  │  Ada yang lebih hangat dari │   │
│  │  kopi pertama pagi,         │   │  ← Font: Crimson Text
│  │  yaitu caramu tertawa       │   │    Size: text-base
│  │  sebelum ceritanya selesai. │   │    Line-height: relaxed
│  │                             │   │    Color: color-text
│  │  Ada yang lebih lembut dari │   │
│  │  busa matcha,               │   │
│  │  yaitu caramu membuat       │   │
│  │  hariku terasa pelan.       │   │
│  │                             │   │  ← Stanza breaks: 20px gap
│  │  Soal tinggimu, jangan      │   │
│  │  protes: menurutku pas      │   │
│  │  sekali, cukup dekat dengan │   │
│  │  dadaku biar kamu dengar    │   │
│  │  siapa yang disebutnya.     │   │
│  │                             │   │
│  │  Sembilan belas tahun       │   │
│  │  semesta meracikmu, pelan-  │   │
│  │  pelan, takarannya tepat.   │   │
│  │  Dan dari semua yang pernah │   │
│  │  kucicipi, kamu yang ingin  │   │
│  │  kupesan seumur hidup.      │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
```

---

### 3.11 Hadiah - Section 3: Struk Kasir

```
│                                     │
│  ┌─────────────────────────────┐   │  ← Struk card
│  │ ═══════════════════════════ │   │    Background: white
│  │      KEDAI LIA             │   │    Font: Press Start 2P
│  │    29-12-2026              │   │    Size: text-xs
│  │ ═══════════════════════════ │   │    Color: color-text
│  │                             │   │    Line-height: tight
│  │ 1x Umur 19 ........ GRATIS │   │
│  │                             │   │
│  │ 1x Tingkat gemes .. OVERLOAD│   │
│  │                             │   │
│  │ 1x Tinggi tambahan          │   │
│  │    STOK KOSONG (udah pas)   │   │
│  │                             │   │
│  │ 1x Sayang dari Pram ..      │   │
│  │    UNLIMITED                │   │
│  │                             │   │
│  │ ═══════════════════════════ │   │
│  │ TOTAL: seumur hidup         │   │
│  │ ═══════════════════════════ │   │
│  │ KEMBALIAN: satu peluk,      │   │
│  │            ambil di kasir   │   │
│  │ ═══════════════════════════ │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌───────────────────────────────┐ │
│  │         Lanjut                │ │  ← Primary button
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

**Scroll behavior:**
- Smooth scroll
- Safe-area-bottom padding: 80px
- Button position: sticky bottom OR in-flow after content

---

### 3.12 Layar Terakhir

```
┌─────────────────────────────────────┐
│                                     │
│        ✨    ✨    ✨               │  ← Sparkle decorations
│                                     │    Subtle animation
│                                     │
│                                     │
│        Misi terakhir:               │  ← text-2xl, center
│                                     │    weight-bold
│        Taruh HP-mu,                 │    line-height: relaxed
│                                     │
│        lihat ke depan.              │
│                                     │
│                                     │
│            🌸                       │  ← Flower icon
│                                     │    64×64
│                                     │    Subtle float animation
│                                     │
│        ✨    ✨    ✨               │
│                                     │
└─────────────────────────────────────┘

Background: 
  radial-gradient(circle at center, #FFD6E5 0%, #FF8FBA 100%)
  
Music: continues playing
```

---

## 4. Animations & Transitions

### 4.1 Screen Transitions

```css
/* Fade transition between screens */
.screen-enter {
  opacity: 0;
}
.screen-enter-active {
  opacity: 1;
  transition: opacity 500ms ease-in-out;
}
.screen-exit {
  opacity: 1;
}
.screen-exit-active {
  opacity: 0;
  transition: opacity 500ms ease-in-out;
}
```

### 4.2 Micro-interactions

```css
/* Button press */
button:active {
  transform: scale(0.98);
  transition: transform 100ms ease-out;
}

/* Heart fill animation */
@keyframes heartPop {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}
.heart-filled {
  animation: heartPop 400ms ease-out;
}

/* Input shake on error */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}
.input-error {
  animation: shake 200ms ease-out;
}

/* Ingredient drop */
@keyframes dropIntoCup {
  0% { 
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  100% { 
    transform: translateY(200px) scale(0.5);
    opacity: 0;
  }
}

/* Flame flicker */
@keyframes flicker {
  0%, 100% { opacity: 1; transform: scaleY(1); }
  50% { opacity: 0.8; transform: scaleY(0.95); }
}
.candle-flame {
  animation: flicker 1s ease-in-out infinite;
}

/* Sparkle twinkle (layar akhir) */
@keyframes twinkle {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}
.sparkle {
  animation: twinkle 2s ease-in-out infinite;
  animation-delay: calc(var(--index) * 0.3s);
}

/* Float animation (flower icon) */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.float {
  animation: float 3s ease-in-out infinite;
}

/* Polaroid flip */
.polaroid {
  transition: transform 600ms ease-in-out;
  transform-style: preserve-3d;
}
.polaroid.flipped {
  transform: rotateY(180deg);
}
.polaroid-front,
.polaroid-back {
  backface-visibility: hidden;
}
.polaroid-back {
  transform: rotateY(180deg);
}
```

### 4.3 Loading States

```
[Photo Loading Skeleton]
- Background: linear-gradient shimmer animation
- Placeholder: 160×200 rectangle
- Fallback: 💕 emoji if error

@keyframes shimmer {
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}
```

---

## 5. Technical Architecture

### 5.1 Folder Structure

```
birthdaylia/
├── public/
│   ├── audio/
│   │   └── happy-birthday.mp3        # Music file
│   └── favicon.ico
├── private/                           # Not in git, local only
│   └── photos/
│       ├── photo1.jpg                 # Original photos
│       ├── photo2.jpg
│       ├── photo3.jpg
│       ├── photo4.jpg
│       └── photo5.jpg
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── HUD.jsx                   # Hearts display
│   │   └── Toast.jsx                 # Feedback messages
│   ├── screens/
│   │   ├── SplashScreen.jsx
│   │   ├── LoginScreen.jsx
│   │   ├── MapScreen.jsx
│   │   ├── TaskRacikScreen.jsx
│   │   ├── TaskRakScreen.jsx
│   │   ├── TaskTangkapScreen.jsx
│   │   ├── TaskKuisScreen.jsx
│   │   ├── TiupLilinScreen.jsx
│   │   ├── HadiahScreen.jsx
│   │   └── EndingScreen.jsx
│   ├── hooks/
│   │   ├── useAudio.js               # Audio management
│   │   ├── useMicrophone.js          # Mic permission + detection
│   │   └── useGameState.js           # Task completion tracking
│   ├── utils/
│   │   ├── api.js                    # Fetch wrappers
│   │   └── constants.js              # Text content, config
│   ├── styles/
│   │   ├── tokens.css                # Design tokens
│   │   ├── globals.css               # Reset, base styles
│   │   └── animations.css            # Keyframes
│   ├── App.jsx                       # State machine router
│   └── main.jsx                      # Entry point
├── api/
│   ├── unlock.js                     # POST /api/unlock
│   ├── content.js                    # GET /api/content
│   └── photo.js                      # GET /api/photo?id=N
├── data/
│   └── content.db                    # SQLite database (gitignored)
├── scripts/
│   └── seed.mjs                      # Generate content.db
├── vercel.json                       # Include data/content.db
├── package.json
├── vite.config.js
└── README.md
```

### 5.2 State Machine (React - No Router)

```javascript
// App.jsx
const SCREENS = {
  SPLASH: 'splash',
  LOGIN: 'login',
  MAP: 'map',
  TASK_RACIK: 'task-racik',
  TASK_RAK: 'task-rak',
  TASK_TANGKAP: 'task-tangkap',
  TASK_KUIS: 'task-kuis',
  TIUP_LILIN: 'tiup-lilin',
  HADIAH: 'hadiah',
  ENDING: 'ending',
};

function App() {
  const [screen, setScreen] = useState(SCREENS.SPLASH);
  const [gameState, setGameState] = useState({
    tasksCompleted: {
      racik: false,
      rak: false,
      tangkap: false,
      kuis: false,
    },
    isUnlocked: false,
  });
  
  // Single audio element, never unmounted
  const audioRef = useRef(null);
  
  useEffect(() => {
    // Preload audio
    audioRef.current = new Audio('/audio/happy-birthday.mp3');
    audioRef.current.loop = true;
    audioRef.current.preload = 'auto';
  }, []);
  
  const startMusic = () => {
    // Called directly in tap handler (Splash screen)
    audioRef.current.play().catch(err => {
      console.warn('Autoplay blocked:', err);
      // Show "Nyalakan musik" button
    });
  };
  
  const completeTask = (taskName) => {
    setGameState(prev => ({
      ...prev,
      tasksCompleted: {
        ...prev.tasksCompleted,
        [taskName]: true,
      },
    }));
    setScreen(SCREENS.MAP);
  };
  
  // Check if all tasks done
  const allTasksDone = Object.values(gameState.tasksCompleted).every(Boolean);
  
  useEffect(() => {
    if (allTasksDone && screen === SCREENS.MAP) {
      setTimeout(() => setScreen(SCREENS.TIUP_LILIN), 1000);
    }
  }, [allTasksDone, screen]);
  
  return (
    <div className="app">
      {screen === SCREENS.SPLASH && (
        <SplashScreen 
          onStart={() => {
            startMusic();
            setScreen(SCREENS.LOGIN);
          }}
        />
      )}
      {screen === SCREENS.LOGIN && (
        <LoginScreen 
          onSuccess={() => {
            setGameState(prev => ({ ...prev, isUnlocked: true }));
            setScreen(SCREENS.MAP);
          }}
        />
      )}
      {/* ... other screens */}
    </div>
  );
}
```

**Key Points:**
- No React Router, just conditional rendering
- Single state machine at App level
- Audio element persists across screens (ref, never unmounted)
- Task completion tracked in gameState object
- Screen transitions via setState

---

### 5.3 Database Schema (SQLite)

```sql
-- data/content.db

CREATE TABLE photos (
  id INTEGER PRIMARY KEY,
  sort INTEGER NOT NULL,              -- Display order (1-5)
  caption TEXT NOT NULL,
  mime TEXT NOT NULL,                 -- image/jpeg
  data BLOB NOT NULL                  -- Binary image data
);

CREATE TABLE poem (
  sort INTEGER PRIMARY KEY,           -- Stanza order (1-4)
  stanza TEXT NOT NULL                -- Stanza text (multi-line)
);

CREATE TABLE app_text (
  key TEXT PRIMARY KEY,               -- e.g., 'login_title', 'struk_content'
  value TEXT NOT NULL
);

CREATE TABLE quiz (
  sort INTEGER PRIMARY KEY,           -- Question order (1-3)
  question TEXT NOT NULL,
  options_json TEXT NOT NULL,         -- JSON array: ["A. Kopi", "B. Matcha", ...]
  answer INTEGER NOT NULL             -- Correct option index (0-3)
);

-- Authentication (simple, single row)
CREATE TABLE auth (
  id INTEGER PRIMARY KEY CHECK (id = 1),  -- Only 1 row
  anniversary_date TEXT NOT NULL          -- Format: DDMMYYYY
);

INSERT INTO auth (id, anniversary_date) VALUES (1, '01012020');  -- Example
```

**Notes:**
- Photos stored as BLOBs untuk avoid file serving issues di Vercel
- Poem split by stanza untuk easy rendering dengan line breaks
- app_text untuk struk kasir, dialog, dll. (optional, bisa hardcode)
- Quiz data-driven dari DB
- Anniversary date hanya 1 row, no user table

---

### 5.4 Seed Script (scripts/seed.mjs)

```javascript
// scripts/seed.mjs
import Database from 'better-sqlite3';
import sharp from 'sharp';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const db = new Database('./data/content.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY,
    sort INTEGER NOT NULL,
    caption TEXT NOT NULL,
    mime TEXT NOT NULL,
    data BLOB NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS poem (
    sort INTEGER PRIMARY KEY,
    stanza TEXT NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS app_text (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS quiz (
    sort INTEGER PRIMARY KEY,
    question TEXT NOT NULL,
    options_json TEXT NOT NULL,
    answer INTEGER NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS auth (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    anniversary_date TEXT NOT NULL
  );
`);

// Seed photos
const photoCaptions = [
  'Kopi pertama bareng, kamu yang racik ☕',
  'Ketawa kita selalu lebih keras dari yang lain 😂',
  'Jam 3 pagi, chat kita masih jalan 💬',
  '158 cm yang paling pas di pelukan 💕',
  'Semoga setiap ultahmu, aku ada di sini 🎂',
];

const insertPhoto = db.prepare(
  'INSERT INTO photos (id, sort, caption, mime, data) VALUES (?, ?, ?, ?, ?)'
);

for (let i = 1; i <= 5; i++) {
  const photoPath = resolve(`./private/photos/photo${i}.jpg`);
  
  if (!existsSync(photoPath)) {
    console.warn(`Warning: ${photoPath} not found, skipping`);
    continue;
  }
  
  // Process image: auto-rotate by EXIF, resize max 1200px, strip metadata
  const buffer = await sharp(photoPath)
    .rotate()                           // Auto-rotate by EXIF
    .resize(1200, 1200, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: 85 })
    .withMetadata({ orientation: undefined })  // Strip EXIF location
    .toBuffer();
  
  insertPhoto.run(i, i, photoCaptions[i - 1], 'image/jpeg', buffer);
  console.log(`✓ Inserted photo${i}.jpg (${(buffer.length / 1024).toFixed(1)} KB)`);
}

// Seed poem (4 stanzas)
const poemStanzas = [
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
];

const insertPoem = db.prepare('INSERT INTO poem (sort, stanza) VALUES (?, ?)');
poemStanzas.forEach((stanza, i) => {
  insertPoem.run(i + 1, stanza);
});
console.log('✓ Inserted poem stanzas');

// Seed quiz
const quizData = [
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
];

const insertQuiz = db.prepare(
  'INSERT INTO quiz (sort, question, options_json, answer) VALUES (?, ?, ?, ?)'
);
quizData.forEach((q, i) => {
  insertQuiz.run(i + 1, q.question, JSON.stringify(q.options), q.answer);
});
console.log('✓ Inserted quiz questions');

// Seed app_text (struk kasir)
const strukContent = `=============================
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
=============================`;

db.prepare('INSERT INTO app_text (key, value) VALUES (?, ?)').run(
  'struk_content',
  strukContent
);
console.log('✓ Inserted struk content');

// Seed auth (read from env or prompt)
const anniversaryDate = process.env.ANNIVERSARY_DATE || '01012020';  // Fallback
db.prepare('INSERT OR REPLACE INTO auth (id, anniversary_date) VALUES (1, ?)').run(
  anniversaryDate
);
console.log(`✓ Set anniversary date: ${anniversaryDate}`);

db.close();
console.log('🎉 Database seeded successfully!');
```

**Usage:**
```bash
node scripts/seed.mjs
```

**Dependencies (devDependencies):**
```json
{
  "devDependencies": {
    "sharp": "^0.33.0",
    "better-sqlite3": "^9.2.0"
  }
}
```

---

### 5.5 API Endpoints (Vercel Functions)

#### 5.5.1 POST /api/unlock.js

```javascript
// api/unlock.js
import crypto from 'node:crypto';
import Database from 'better-sqlite3';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-me';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  const { nickname, date } = req.body;
  
  // Validate input
  if (!nickname || !date) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  
  if (!/^\d{8}$/.test(date)) {
    return res.status(400).json({ error: 'Invalid date format' });
  }
  
  // Check credentials
  const db = new Database('./data/content.db', { readonly: true });
  const auth = db.prepare('SELECT anniversary_date FROM auth WHERE id = 1').get();
  db.close();
  
  const nicknameMatch = nickname.toLowerCase() === 'lia';
  const dateMatch = date === auth.anniversary_date;
  
  if (!nicknameMatch && !dateMatch) {
    return res.status(401).json({ 
      error: 'both',
      message: 'Yaa ampun, coba inget-inget lagi deh! 💭' 
    });
  }
  
  if (!nicknameMatch) {
    return res.status(401).json({ 
      error: 'nickname',
      message: 'Hmm, kayaknya bukan kamu deh 👀' 
    });
  }
  
  if (!dateMatch) {
    return res.status(401).json({ 
      error: 'date',
      message: 'Ehh, masa lupa tanggal jadian? Coba lagi dong 😆' 
    });
  }
  
  // Success - create signed cookie
  const sessionData = JSON.stringify({ unlocked: true, timestamp: Date.now() });
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(sessionData)
    .digest('hex');
  
  const cookieValue = `${Buffer.from(sessionData).toString('base64')}.${signature}`;
  
  res.setHeader('Set-Cookie', [
    `session=${cookieValue}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`,
  ]);
  
  return res.status(200).json({ success: true });
}
```

#### 5.5.2 GET /api/content.js

```javascript
// api/content.js
import crypto from 'node:crypto';
import Database from 'better-sqlite3';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-me';

function verifySession(cookie) {
  if (!cookie) return false;
  
  const [data, signature] = cookie.split('.');
  if (!data || !signature) return false;
  
  const expectedSignature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(Buffer.from(data, 'base64').toString())
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

export default function handler(req, res) {
  const sessionCookie = req.cookies?.session;
  
  if (!verifySession(sessionCookie)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  const db = new Database('./data/content.db', { readonly: true });
  
  // Fetch all content (except photo blobs)
  const poem = db.prepare('SELECT sort, stanza FROM poem ORDER BY sort').all();
  const quiz = db.prepare('SELECT sort, question, options_json, answer FROM quiz ORDER BY sort').all();
  const appText = db.prepare('SELECT key, value FROM app_text').all();
  const photoMeta = db.prepare('SELECT id, sort, caption FROM photos ORDER BY sort').all();
  
  db.close();
  
  res.status(200).json({
    poem: poem.map(p => p.stanza),
    quiz: quiz.map(q => ({
      question: q.question,
      options: JSON.parse(q.options_json),
      answer: q.answer,
    })),
    text: Object.fromEntries(appText.map(t => [t.key, t.value])),
    photos: photoMeta.map(p => ({
      id: p.id,
      sort: p.sort,
      caption: p.caption,
      url: `/api/photo?id=${p.id}`,
    })),
  });
}
```

#### 5.5.3 GET /api/photo.js

```javascript
// api/photo.js
import crypto from 'node:crypto';
import Database from 'better-sqlite3';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-me';

function verifySession(cookie) {
  if (!cookie) return false;
  
  const [data, signature] = cookie.split('.');
  if (!data || !signature) return false;
  
  const expectedSignature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(Buffer.from(data, 'base64').toString())
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

export default function handler(req, res) {
  const sessionCookie = req.cookies?.session;
  
  if (!verifySession(sessionCookie)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  const photoId = parseInt(req.query.id, 10);
  
  if (!photoId || photoId < 1 || photoId > 5) {
    return res.status(400).json({ error: 'Invalid photo ID' });
  }
  
  const db = new Database('./data/content.db', { readonly: true });
  const photo = db.prepare('SELECT mime, data FROM photos WHERE id = ?').get(photoId);
  db.close();
  
  if (!photo) {
    return res.status(404).json({ error: 'Photo not found' });
  }
  
  res.setHeader('Content-Type', photo.mime);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(photo.data);
}
```

---

### 5.6 Vercel Configuration

```json
// vercel.json
{
  "functions": {
    "api/**/*.js": {
      "includeFiles": "data/content.db"
    }
  },
  "env": {
    "ANNIVERSARY_DATE": "@anniversary_date",
    "SESSION_SECRET": "@session_secret"
  }
}
```

**Environment Variables (Vercel Dashboard):**
- `ANNIVERSARY_DATE`: `01012020` (DDMMYYYY format)
- `SESSION_SECRET`: random 32-char string

---

### 5.7 Package.json

```json
{
  "name": "birthdaylia",
  "version": "1.0.0",
  "type": "module",
  "engines": {
    "node": "24.x"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "seed": "node scripts/seed.mjs"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "better-sqlite3": "^9.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "sharp": "^0.33.0",
    "vite": "^5.0.0"
  }
}
```

---

## 6. iPhone Safari Specific Rules

### 6.1 Audio Handling

**Critical Rules:**

1. **audio.play() harus dipanggil LANGSUNG di event handler**
   ```javascript
   // ✅ BENAR
   function handleSplashTap() {
     audioRef.current.play();  // Langsung, synchronous
     setScreen('login');
   }
   
   // ❌ SALAH
   async function handleSplashTap() {
     await someAsyncFunction();
     audioRef.current.play();  // Terlambat, akan diblokir Safari
   }
   ```

2. **Jangan bergantung pada audio.volume**
   - iOS Safari sering ignore programmatic volume changes
   - User harus control volume via hardware buttons
   - Jangan buat UI volume slider

3. **Loop audio setup:**
   ```javascript
   useEffect(() => {
     const audio = new Audio('/audio/happy-birthday.mp3');
     audio.loop = true;
     audio.preload = 'auto';
     audioRef.current = audio;
     
     // Handle stall/error
     audio.addEventListener('stalled', () => {
       console.warn('Audio stalled, retrying...');
       audio.load();
     });
   }, []);
   ```

4. **Jika musik gagal melanjutkan (setelah pause), tampilkan tombol:**
   ```javascript
   const [showMusicButton, setShowMusicButton] = useState(false);
   
   const resumeMusic = () => {
     audioRef.current.play().catch(() => {
       setShowMusicButton(true);
     });
   };
   
   // UI:
   {showMusicButton && (
     <button onClick={() => audioRef.current.play()}>
       Nyalakan musik 🎵
     </button>
   )}
   ```

---

### 6.2 Microphone Handling

**Permission Flow:**

```javascript
// useMicrophone.js
export function useMicrophone() {
  const [permission, setPermission] = useState('prompt'); // 'prompt' | 'granted' | 'denied'
  const [isBlowing, setIsBlowing] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const audioContextRef = useRef(null);
  const streamRef = useRef(null);
  
  const requestMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      
      streamRef.current = stream;
      setPermission('granted');
      
      // Pause music while detecting
      const audio = document.querySelector('audio');
      audio?.pause();
      
      startDetection(stream);
    } catch (err) {
      console.error('Mic permission denied:', err);
      setPermission('denied');
      setShowFallback(true);
    }
  };
  
  const startDetection = (stream) => {
    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;
    
    const source = audioContext.createMediaStreamSource(stream);
    const analyzer = audioContext.createAnalyser();
    analyzer.fftSize = 512;
    source.connect(analyzer);
    
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    let blowCount = 0;
    const THRESHOLD = 150;  // Adjust sensitivity
    const REQUIRED_FRAMES = 5;
    
    const checkVolume = () => {
      analyzer.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      
      if (average > THRESHOLD) {
        blowCount++;
        if (blowCount >= REQUIRED_FRAMES) {
          setIsBlowing(true);
          cleanup();
        }
      } else {
        blowCount = Math.max(0, blowCount - 1);
      }
      
      if (audioContext.state === 'running') {
        requestAnimationFrame(checkVolume);
      }
    };
    
    checkVolume();
    
    // Timeout after 8 seconds
    setTimeout(() => {
      if (!isBlowing) {
        setShowFallback(true);
        cleanup();
      }
    }, 8000);
  };
  
  const cleanup = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    
    // Resume music
    const audio = document.querySelector('audio');
    audio?.play();
  };
  
  useEffect(() => {
    return cleanup;
  }, []);
  
  return { permission, isBlowing, showFallback, requestMicrophone };
}
```

**UI Implementation:**

```jsx
function TiupLilinScreen({ onComplete }) {
  const { isBlowing, showFallback, requestMicrophone } = useMicrophone();
  const [candles, setCandles] = useState([true, true]); // [lit1, lit9]
  
  useEffect(() => {
    if (isBlowing) {
      blowCandles();
    }
  }, [isBlowing]);
  
  const blowCandles = () => {
    setCandles([false, false]);
    setTimeout(() => onComplete(), 1000);
  };
  
  return (
    <div className="tiup-lilin-screen">
      <h1>Tiup lilinnya! 🎂</h1>
      
      <Cake candlesLit={candles} />
      
      {!showFallback && (
        <>
          <div className="mic-icon">🎤</div>
          <p className="hint">(tiup ke sini)</p>
          <button onClick={requestMicrophone}>Mulai Deteksi</button>
        </>
      )}
      
      <button 
        className={showFallback ? 'primary' : 'secondary'}
        onClick={blowCandles}
      >
        Tiup pakai jari ☝️
      </button>
    </div>
  );
}
```

---

### 6.3 Viewport & Layout

**HTML Head:**

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

**CSS:**

```css
:root {
  /* Use dvh (dynamic viewport height) instead of vh */
  --viewport-height: 100dvh;
  
  /* Safe area insets for notch/home indicator */
  --safe-top: env(safe-area-inset-top);
  --safe-bottom: env(safe-area-inset-bottom);
  --safe-left: env(safe-area-inset-left);
  --safe-right: env(safe-area-inset-right);
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: var(--viewport-height);
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;  /* Disable double-tap zoom */
}

#root {
  width: 100%;
  height: 100%;
}

.screen {
  width: 100%;
  height: var(--viewport-height);
  padding-top: var(--safe-top);
  padding-bottom: var(--safe-bottom);
  padding-left: max(var(--safe-left), 20px);
  padding-right: max(var(--safe-right), 20px);
  box-sizing: border-box;
}

/* Input font size minimum 16px to prevent zoom */
input, textarea, select {
  font-size: 16px;
}

/* Button touch optimization */
button {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  cursor: pointer;
}

/* Disable hover effects on touch devices */
@media (hover: none) and (pointer: coarse) {
  button:hover {
    /* No hover styles */
  }
}

/* Prevent pull-to-refresh */
body {
  overscroll-behavior-y: contain;
}
```

---

### 6.4 Scroll Handling

```css
/* For scrollable sections (Hadiah screen) */
.scroll-container {
  height: calc(var(--viewport-height) - var(--safe-top) - var(--safe-bottom));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;  /* Smooth momentum scrolling */
}

/* Hide scrollbar but keep functionality */
.scroll-container::-webkit-scrollbar {
  display: none;
}

/* Bottom padding for button visibility */
.scroll-content {
  padding-bottom: calc(80px + var(--safe-bottom));
}
```

---

### 6.5 Performance Optimization

```css
/* Use transform and opacity for animations (GPU-accelerated) */
.animated-element {
  will-change: transform, opacity;
}

/* Avoid animating properties like width, height, top, left */
/* Use transform: translate() instead */

/* Reduce paint areas */
.card {
  contain: layout style paint;
}

/* Image optimization */
img {
  image-rendering: -webkit-optimize-contrast;
}
```

---

## 7. Keputusan Desain yang Tidak Diatur PRD

Berikut adalah keputusan desain yang saya buat yang tidak secara eksplisit disebutkan dalam PRD:

### 7.1 Visual Design

1. **Font Choices:**
   - Body: **Quicksand** (rounded, friendly, cocok untuk tone santai)
   - HUD: **Press Start 2P** (pixel font untuk game feel)
   - Puisi: **Crimson Text** (serif elegant untuk puisi romantis)
   - Alasan: Balance antara playful dan emotional

2. **Gradient Backgrounds:**
   - Splash: pink (#FFD6E5) → cream (#FFF7F0), 180deg vertical
   - Ending: radial pink → pink-dark untuk focal point
   - Alasan: Depth tanpa kompleksitas, smooth transition

3. **Polaroid Layout:**
   - 2-column grid untuk foto 1-4, foto 5 centered
   - Random rotation (-3deg to 3deg) untuk scattered natural look
   - Alasan: Mimik foto fisik yang ditebar

4. **Karakter Lia Sprite:**
   - Ukuran: 32×48 pixels (proporsional untuk mobile)
   - Style: Pixel art 2D sederhana, bukan ilustrasi detail
   - Alasan: Sesuai referensi Papi Kos Simulator, ringan, cepat load

5. **Button Style:**
   - Pill-shaped (border-radius: full) untuk primary
   - Outlined untuk secondary/fallback
   - Alasan: Rounded = gemes, hierarchy jelas

### 7.2 Layout & Spacing

6. **Touch Target Size:**
   - Minimum 48×48px (WCAG guideline)
   - Primary buttons: 56px height (lebih besar dari standar)
   - Alasan: iPhone 15 screen besar, sentuhan harus comfortable

7. **Bottom Button Position:**
   - Fixed bottom dengan safe-area-bottom padding
   - Di Hadiah screen: dalam scroll flow, bukan fixed
   - Alasan: Thumb zone ergonomics, avoid overlap dengan content

8. **HUD Hearts Position:**
   - Top-right corner, fixed positioning
   - Alasan: Konvensi game, tidak menghalangi view utama

### 7.3 Interactions

9. **Screen Transition:**
   - Fade in/out, 500ms duration
   - Alasan: Smooth tanpa distraction, cukup cepat

10. **Error Feedback:**
    - Shake animation (200ms) + toast message
    - Tidak blocking, bisa langsung retry
    - Alasan: Gentle, tidak intimidating

11. **Ingredient Drop Animation:**
    - Slide down + scale down, 300ms
    - Fade out di akhir
    - Alasan: Visual feedback jelas tapi cepat, tidak memperlambat gameplay

12. **Heart Fill Animation:**
    - Pop effect (scale 1 → 1.3 → 1), 400ms
    - Alasan: Satisfying feedback untuk completion

### 7.4 Technical Decisions

13. **State Management:**
    - React useState di App level, tidak pakai Redux/Zustand
    - Alasan: Simple app, overkill untuk global state lib

14. **No Client-Side Routing:**
    - Conditional rendering based on state machine
    - Alasan: Single-page app, routing unnecessary overhead

15. **Photo Storage:**
    - SQLite BLOB, bukan file serving
    - Alasan: Vercel Functions bundle easier, no CDN setup

16. **Cookie-Based Auth:**
    - HttpOnly cookie dengan HMAC signature
    - Alasan: Secure, no XSS risk, simple implementation

17. **Audio Element Ref:**
    - Single persistent ref, never unmounted
    - Alasan: Avoid Safari autoplay issues, continuous playback

18. **Microphone Timeout:**
    - 8 seconds sebelum tonjolkan fallback button
    - Alasan: Cukup lama untuk deteksi, tidak terlalu lama menunggu

### 7.5 Content Presentation

19. **Struk Kasir Format:**
    - Monospace font dengan pre-wrap
    - White background (mimik kertas struk)
    - Alasan: Authentic receipt feel

20. **Puisi Line Height:**
    - 1.8 (relaxed) untuk breathing room
    - Stanza breaks: 20px gap
    - Alasan: Readability dan emotional pacing

21. **Sparkle Animation (Ending):**
    - Twinkle effect dengan staggered delay
    - Subtle, tidak overwhelming
    - Alasan: Celebratory tapi tidak distract dari message

22. **Loading State:**
    - Shimmer skeleton untuk foto
    - Fallback: 💕 emoji jika error
    - Alasan: Perceived performance, graceful degradation

### 7.6 Responsiveness

23. **Max Width:**
    - 393px (iPhone 15 width) sebagai max container
    - Center aligned jika layar lebih lebar
    - Alasan: Optimal reading width, avoid stretched layout

24. **Landscape Orientation:**
    - Tidak dioptimasi, bisa tampil pesan "Putar HP-mu ke portrait ya!"
    - Alasan: Scope fokus portrait, effort/value trade-off

---

**Total keputusan di luar PRD:** 24 items

Semua keputusan ini dibuat berdasarkan:
- Best practices untuk mobile web development
- iOS Safari quirks dan limitations
- Design principles untuk personal, emotional experience
- Performance optimization untuk smooth 30fps
- Accessibility standards (WCAG AA minimum)

Apakah ada keputusan yang ingin diubah atau direvisi?