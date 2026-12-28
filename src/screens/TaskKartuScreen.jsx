import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import PixelSprite from '../art/PixelSprite';
import { BEAN, CARD_BACK, CUP, HEART, LEAF, MILK, SUGAR } from '../art/sprites';
import { BackArrowSvg } from '../art/Vectors';
import { ConfettiBurst, SlideItem } from '../art/MotionPrimitives';
import './TaskKartuScreen.css';

const FACES = [
  { key: 'cup', name: 'Cangkir', sprite: CUP, scale: 4 },
  { key: 'bean', name: 'Biji kopi', sprite: BEAN, scale: 4.2 },
  { key: 'leaf', name: 'Matcha', sprite: LEAF, scale: 4.2 },
  { key: 'heart', name: 'Hati', sprite: HEART, scale: 4 },
  { key: 'milk', name: 'Susu', sprite: MILK, scale: 4.2 },
  { key: 'sugar', name: 'Gula', sprite: SUGAR, scale: 4 },
];

function buildDeck() {
  const deck = FACES.flatMap((f) => [
    { uid: `${f.key}-a`, ...f },
    { uid: `${f.key}-b`, ...f },
  ]);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function TaskKartuScreen({ onComplete, onBack }) {
  const deck = useMemo(buildDeck, []);
  const [open, setOpen] = useState([]); // indeks kartu yang sedang terbuka (maks 2)
  const [matched, setMatched] = useState([]); // key pasangan yang sudah cocok
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState({ text: 'Balik dua kartu, cari pasangan yang kembar.', tone: '' });
  const [done, setDone] = useState(false);

  const lockRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const later = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  const handleFlip = (index) => {
    const card = deck[index];
    if (lockRef.current || done) return;
    if (open.includes(index) || matched.includes(card.key)) return;

    const nextOpen = [...open, index];
    setOpen(nextOpen);

    if (nextOpen.length < 2) return;

    lockRef.current = true;
    setTries((t) => t + 1);
    const [a, b] = nextOpen.map((i) => deck[i]);

    if (a.key === b.key) {
      later(() => {
        const nextMatched = [...matched, a.key];
        setMatched(nextMatched);
        setOpen([]);
        lockRef.current = false;
        if (nextMatched.length === FACES.length) {
          setDone(true);
          setHint({ text: 'Semua pasangan ketemu! Kamu jago banget 💕', tone: 'good' });
          later(onComplete, 2300);
        } else {
          setHint({ text: `Cocok! ${a.name} ketemu pasangannya.`, tone: 'good' });
        }
      }, 450);
    } else {
      later(() => {
        setOpen([]);
        lockRef.current = false;
        setHint({ text: 'Belum cocok, coba ingat posisinya.', tone: '' });
      }, 850);
    }
  };

  return (
    <div className="task-kartu-screen screen">
      <div className="task-topbar">
        <button type="button" className="back-btn" onClick={onBack} disabled={done}>
          <BackArrowSvg size={18} />
          Kembali
        </button>
        <div className="game-pill" aria-live="polite">
          Pasangan {matched.length}/{FACES.length}
        </div>
      </div>

      <SlideItem from="top" delay={0.04}>
        <h1 className="game-title">Kartu Kenangan</h1>
        <p className="game-sub">Percobaan: {tries}</p>
      </SlideItem>

      <div className="kartu-grid">
        {deck.map((card, index) => {
          const isOpen = open.includes(index);
          const isMatched = matched.includes(card.key);
          const faceUp = isOpen || isMatched;

          return (
            <motion.button
              key={card.uid}
              type="button"
              className={`kartu-card ${isMatched ? 'is-matched' : ''}`}
              onClick={() => handleFlip(index)}
              aria-label={faceUp ? `Kartu ${card.name}` : `Kartu tertutup ${index + 1}`}
              aria-pressed={faceUp}
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: isMatched ? [1, 1.1, 1] : 1 }}
              transition={{ delay: 0.04 + index * 0.03, type: 'spring', stiffness: 360, damping: 22 }}
              whileTap={faceUp ? undefined : { scale: 0.93 }}
            >
              <motion.div
                className="kartu-inner"
                animate={{ rotateY: faceUp ? 180 : 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="kartu-face kartu-back">
                  <PixelSprite rows={CARD_BACK} scale={5} />
                </div>
                <div className="kartu-face kartu-front">
                  <PixelSprite rows={card.sprite} scale={card.scale} />
                  <span className="kartu-name">{card.name}</span>
                </div>
              </motion.div>
            </motion.button>
          );
        })}
        <ConfettiBurst active={done} />
      </div>

      <div className={`game-hint ${hint.tone ? `is-${hint.tone}` : ''}`} role="status" aria-live="polite">
        {hint.text}
      </div>
    </div>
  );
}
