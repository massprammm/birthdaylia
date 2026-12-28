import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PixelSprite from '../art/PixelSprite';
import { BEAN, CUSTOMER, HEART, ICE, LEAF, MILK, SUGAR } from '../art/sprites';
import { BackArrowSvg, CheckBadgeSvg } from '../art/Vectors';
import { ConfettiBurst, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './TaskRushScreen.css';

const ING = {
  kopi: { name: 'Kopi', sprite: BEAN, scale: 2.6 },
  susu: { name: 'Susu', sprite: MILK, scale: 2.6 },
  matcha: { name: 'Matcha', sprite: LEAF, scale: 2.6 },
  es: { name: 'Es batu', sprite: ICE, scale: 2.6 },
  gula: { name: 'Gula', sprite: SUGAR, scale: 2.5 },
  hati: { name: 'Sayang', sprite: HEART, scale: 2.6 },
};

const GRID = ['kopi', 'susu', 'matcha', 'es', 'gula', 'hati'];

const ORDERS = [
  { who: 'Pelanggan 1', look: { h: '#6B4A3A', B: '#B8D8A8' }, items: ['kopi', 'susu'] },
  { who: 'Pelanggan 2', look: { h: '#2B2B33', B: '#A9D6E8' }, items: ['matcha', 'es'] },
  { who: 'Pelanggan 3', look: { h: '#A0705A', B: '#FFD6E5' }, items: ['kopi', 'es', 'gula'] },
  { who: 'Pelanggan 4', look: { h: '#4A2E35', B: '#F7D08A' }, items: ['matcha', 'susu', 'hati'] },
  {
    who: 'Pram',
    look: { h: '#2B2B33', B: '#7C9CC4' },
    items: ['kopi', 'susu', 'gula', 'hati'],
    note: 'Kopi susu, less sugar, extra sayang',
  },
];

const TARGET = ORDERS.length;
const PATIENCE_BASE = 16000;
const PATIENCE_BONUS = 4000;
const PRAISE = ['Mantap!', 'Cepat banget!', 'Pas banget!', 'Jago!'];

export default function TaskRushScreen({ onComplete, onBack }) {
  const [served, setServed] = useState(0);
  const [orderIdx, setOrderIdx] = useState(0);
  const [cup, setCup] = useState([]);
  const [phase, setPhase] = useState('waiting'); // waiting | served | left | finished
  const [patience, setPatience] = useState(1);
  const [customerKey, setCustomerKey] = useState(0);
  const [hint, setHint] = useState({ text: 'Ketuk bahan sesuai pesanan sebelum pelanggannya bosan.', tone: '' });
  const [shake, setShake] = useState(0);

  const phaseRef = useRef('waiting');
  const missesRef = useRef(0);
  const deadlineRef = useRef(performance.now() + PATIENCE_BASE);
  const durationRef = useRef(PATIENCE_BASE);
  const timersRef = useRef([]);

  const setPhaseBoth = (p) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const nextCustomer = useCallback((nextIdx) => {
    durationRef.current = PATIENCE_BASE + missesRef.current * PATIENCE_BONUS;
    deadlineRef.current = performance.now() + durationRef.current;
    setPatience(1);
    setCup([]);
    if (typeof nextIdx === 'number') setOrderIdx(nextIdx);
    setPhaseBoth('waiting');
    setCustomerKey((k) => k + 1);
  }, []);

  useEffect(() => {
    deadlineRef.current = performance.now() + PATIENCE_BASE;
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  // Penghitung kesabaran pelanggan
  useEffect(() => {
    const id = setInterval(() => {
      if (phaseRef.current !== 'waiting') return;
      const remaining = deadlineRef.current - performance.now();
      setPatience(Math.max(0, remaining / durationRef.current));
      if (remaining <= 0) {
        missesRef.current += 1;
        setPhaseBoth('left');
        setHint({ text: 'Yah, pelanggannya keburu pulang. Berikutnya lebih sabar kok.', tone: 'bad' });
        later(() => nextCustomer(), 1100);
      }
    }, 100);
    return () => clearInterval(id);
  }, [nextCustomer]);

  const order = ORDERS[Math.min(orderIdx, TARGET - 1)];

  const handleIngredient = (id) => {
    if (phaseRef.current !== 'waiting' || cup.includes(id)) return;

    if (!order.items.includes(id)) {
      setShake((s) => s + 1);
      setCup([]);
      setHint({ text: 'Eh, bukan itu. Gelas dikosongin, cek pesanannya lagi!', tone: 'bad' });
      return;
    }

    const nextCup = [...cup, id];
    setCup(nextCup);
    setHint({ text: `${ING[id].name} masuk!`, tone: '' });

    if (nextCup.length === order.items.length) {
      const nextServed = served + 1;
      setServed(nextServed);
      if (nextServed >= TARGET) {
        setPhaseBoth('finished');
        setHint({ text: 'Perfect! Pram pasti suka ☕💖', tone: 'good' });
        later(onComplete, 2300);
      } else {
        setPhaseBoth('served');
        setHint({ text: PRAISE[nextServed % PRAISE.length], tone: 'good' });
        later(() => nextCustomer(nextServed), 1000);
      }
    }
  };

  const barColor = patience > 0.5 ? '#B8D8A8' : patience > 0.25 ? '#F7D08A' : '#E57373';
  const canTap = phase === 'waiting';

  return (
    <div className="task-rush-screen screen">
      <div className="task-topbar">
        <button type="button" className="back-btn" onClick={onBack} disabled={phase === 'finished'}>
          <BackArrowSvg size={18} />
          Kembali
        </button>
        <div className="game-pill" aria-live="polite">
          Pelanggan {Math.min(served + (phase === 'finished' ? 0 : 1), TARGET)}/{TARGET}
        </div>
      </div>

      <div className="rush-progress" aria-hidden="true">
        {ORDERS.map((_, i) => (
          <span key={i} className={`rush-dot ${i < served ? 'is-done' : ''}`} />
        ))}
      </div>

      {/* Meja pelanggan */}
      <div className="rush-counter">
        <AnimatePresence mode="wait">
          <motion.div
            key={customerKey}
            className="rush-customer"
            initial={{ x: 90, opacity: 0 }}
            animate={{ x: 0, opacity: phase === 'left' ? 0.35 : 1 }}
            exit={{ x: -90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="rush-who">
              <motion.div
                animate={
                  phase === 'served' || phase === 'finished'
                    ? { y: [0, -10, 0, -6, 0] }
                    : phase === 'left'
                      ? { x: -26 }
                      : { y: [0, -2, 0] }
                }
                transition={
                  phase === 'waiting'
                    ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.6 }
                }
              >
                <PixelSprite rows={CUSTOMER} palette={order.look} scale={5} />
              </motion.div>
              <span className="rush-name">{order.who}</span>
            </div>

            <div className="rush-bubble" aria-label={`Pesanan ${order.who}`}>
              <div className="rush-order-row">
                {order.items.map((id) => {
                  const inCup = cup.includes(id) || phase === 'served' || phase === 'finished';
                  return (
                    <span key={id} className={`rush-chip ${inCup ? 'is-in' : ''}`}>
                      <PixelSprite rows={ING[id].sprite} scale={2.2} />
                      <span>{ING[id].name}</span>
                      {inCup && (
                        <span className="rush-chip-check">
                          <CheckBadgeSvg size={16} />
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
              {order.note && <p className="rush-note">{order.note} 💕</p>}
              <div className="rush-patience" role="progressbar" aria-label="Kesabaran pelanggan" aria-valuenow={Math.round(patience * 100)} aria-valuemin={0} aria-valuemax={100}>
                <motion.div
                  className="rush-patience-fill"
                  style={{ backgroundColor: barColor }}
                  animate={{ width: `${Math.round(patience * 100)}%` }}
                  transition={{ duration: 0.1, ease: 'linear' }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {(phase === 'served' || phase === 'finished') && (
            <motion.span
              className="rush-heart-pop"
              initial={{ y: 0, opacity: 1, scale: 0.6 }}
              animate={{ y: -50, opacity: 0, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
            >
              <PixelSprite rows={HEART} scale={3} />
            </motion.span>
          )}
        </AnimatePresence>
        <ConfettiBurst active={phase === 'finished'} />
      </div>

      {/* Gelas yang sedang disiapkan */}
      <motion.div
        className="rush-tray"
        key={`tray-${shake}`}
        animate={shake ? { x: [0, -9, 9, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.32 }}
      >
        <span className="rush-tray-label">Gelasmu</span>
        <div className="rush-slots">
          {order.items.map((_, i) => {
            const id = cup[i];
            return (
              <span key={i} className={`rush-slot ${id ? 'is-filled' : ''}`}>
                <AnimatePresence>
                  {id && (
                    <motion.span
                      key={id}
                      initial={{ y: -24, opacity: 0, scale: 0.7 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={SPRING_BOUNCY}
                    >
                      <PixelSprite rows={ING[id].sprite} scale={2.2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            );
          })}
        </div>
      </motion.div>

      <div className={`game-hint ${hint.tone ? `is-${hint.tone}` : ''}`} role="status" aria-live="polite">
        {hint.text}
      </div>

      <div className="rush-grid">
        {GRID.map((id, idx) => {
          const used = cup.includes(id);
          return (
            <motion.button
              key={id}
              type="button"
              className={`rush-ing ${used ? 'is-used' : ''}`}
              onClick={() => handleIngredient(id)}
              disabled={!canTap || used}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_BOUNCY, delay: 0.05 + idx * 0.04 }}
              whileTap={canTap && !used ? { scale: 0.9, y: 2 } : undefined}
            >
              <PixelSprite rows={ING[id].sprite} scale={ING[id].scale} />
              <span>{ING[id].name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
