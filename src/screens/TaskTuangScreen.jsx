import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BackArrowSvg } from '../art/Vectors';
import { ConfettiBurst, SlideItem } from '../art/MotionPrimitives';
import './TaskTuangScreen.css';

const ROUNDS = [
  { name: 'Susu', color: '#F5E9D8', edge: '#C9B29A', min: 0.6, max: 0.8, speed: 0.42 },
  { name: 'Matcha', color: '#B8D8A8', edge: '#7FA86E', min: 0.65, max: 0.79, speed: 0.5 },
  { name: 'Susu pink', color: '#FFB3D1', edge: '#FF8FBA', min: 0.68, max: 0.78, speed: 0.58 },
];

// Geometri gelas (viewBox 220 x 300): dasar y=270, bibir y=60
const BOTTOM = 270;
const TOP = 60;
const H = BOTTOM - TOP;
const GLASS_PATH = 'M40 60 H180 L158 270 H62 Z';

export default function TaskTuangScreen({ onComplete, onBack }) {
  const [round, setRound] = useState(0);
  const [level, setLevel] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | ok | fail | finished
  const [pouring, setPouring] = useState(false);
  const [hint, setHint] = useState({ text: 'Tahan tombol buat nuang, lepas pas di dalam garis pink!', tone: '' });

  const levelRef = useRef(0);
  const holdingRef = useRef(false);
  const phaseRef = useRef('ready');
  const roundRef = useRef(0);
  const timersRef = useRef([]);

  const setPhaseBoth = (p) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const later = (fn, ms) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  const resetLevel = useCallback(() => {
    levelRef.current = 0;
    setLevel(0);
    setPhaseBoth('ready');
  }, []);

  const finishPour = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    setPouring(false);
    if (phaseRef.current !== 'ready') return;

    const lv = levelRef.current;
    if (lv < 0.03) return;

    const r = ROUNDS[roundRef.current];
    if (lv >= r.min && lv <= r.max) {
      const next = roundRef.current + 1;
      setPhaseBoth('ok');
      if (next >= ROUNDS.length) {
        setPhaseBoth('finished');
        setHint({ text: 'Takarannya pas semua! Mantap ☕💖', tone: 'good' });
        later(onComplete, 2300);
      } else {
        setHint({ text: 'Pas banget! Lanjut gelas berikutnya.', tone: 'good' });
        later(() => {
          roundRef.current = next;
          setRound(next);
          resetLevel();
        }, 1100);
      }
    } else {
      setPhaseBoth('fail');
      setHint({
        text: lv < r.min ? 'Kurang dikit. Coba lagi, tuang lebih banyak.' : 'Kebanyakan dikit. Coba lagi pelan-pelan.',
        tone: 'bad',
      });
      later(resetLevel, 1000);
    }
  }, [onComplete, resetLevel]);

  const startPour = () => {
    if (phaseRef.current !== 'ready' || holdingRef.current) return;
    holdingRef.current = true;
    setPouring(true);
  };

  // Loop tuang berbasis delta-time
  useEffect(() => {
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (holdingRef.current && phaseRef.current === 'ready') {
        const r = ROUNDS[roundRef.current];
        levelRef.current = Math.min(1, levelRef.current + r.speed * dt);
        setLevel(levelRef.current);

        if (levelRef.current >= 1) {
          holdingRef.current = false;
          setPouring(false);
          setPhaseBoth('fail');
          setHint({ text: 'Tumpah! Tenang, gelasnya diganti. Coba lagi.', tone: 'bad' });
          later(resetLevel, 1100);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timersRef.current.forEach(clearTimeout);
    };
  }, [resetLevel]);

  const r = ROUNDS[Math.min(round, ROUNDS.length - 1)];
  const levelY = BOTTOM - level * H;
  const zoneTop = BOTTOM - r.max * H;
  const zoneBottom = BOTTOM - r.min * H;
  const inZone = level >= r.min && level <= r.max;
  const spilling = phase === 'fail' && level >= 1;
  const canPour = phase === 'ready';

  const onKeyDown = (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      startPour();
    }
  };
  const onKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      finishPour();
    }
  };

  return (
    <div className="task-tuang-screen screen">
      <div className="task-topbar">
        <button type="button" className="back-btn" onClick={onBack} disabled={phase === 'finished'}>
          <BackArrowSvg size={18} />
          Kembali
        </button>
        <div className="game-pill" aria-live="polite">
          Gelas {Math.min(round + 1, ROUNDS.length)}/{ROUNDS.length}
        </div>
      </div>

      <SlideItem from="top" delay={0.04}>
        <h1 className="game-title">Tuang Pas</h1>
        <p className="game-sub">Tuang {r.name}, berhenti tepat di garis.</p>
      </SlideItem>

      <div className="tuang-stage">
        <AnimatePresence mode="wait">
          <motion.svg
            key={round}
            className="tuang-svg"
            viewBox="0 -28 220 328"
            role="img"
            aria-label={`Gelas ${r.name}, terisi ${Math.round(level * 100)} persen`}
            initial={{ x: 70, opacity: 0 }}
            animate={{ x: spilling ? [0, -5, 5, -4, 4, 0] : 0, opacity: 1 }}
            exit={{ x: -70, opacity: 0 }}
            transition={{ duration: spilling ? 0.35 : 0.3 }}
          >
            <defs>
              <clipPath id="tuang-clip">
                <path d={GLASS_PATH} />
              </clipPath>
            </defs>

            {/* Pitcher */}
            <g transform="translate(112 46)">
              <motion.g
                animate={{ rotate: pouring ? -30 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                style={{ originX: 0, originY: 1 }}
              >
                <rect x="0" y="-46" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#4A2E35" strokeWidth="3.5" />
                <rect x="4" y="-30" width="48" height="24" rx="4" fill={r.color} stroke={r.edge} strokeWidth="2" />
                <path d="M56 -38 C74 -38 74 -12 56 -12" fill="none" stroke="#4A2E35" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M-8 -46 L0 -34 V0 H-2 Z" fill="#FFFFFF" stroke="#4A2E35" strokeWidth="3" strokeLinejoin="round" />
              </motion.g>
            </g>

            {/* Aliran */}
            {pouring && (
              <motion.rect
                x="108"
                width="7"
                rx="3.5"
                fill={r.color}
                stroke={r.edge}
                strokeWidth="1.5"
                initial={{ y: 48, height: 0 }}
                animate={{ y: 48, height: Math.max(0, levelY - 48) }}
                transition={{ duration: 0.08 }}
              />
            )}

            {/* Gelas */}
            <path d={GLASS_PATH} fill="#FFFFFF" fillOpacity="0.7" />
            <g clipPath="url(#tuang-clip)">
              <rect x="30" y={levelY} width="160" height={Math.max(0, BOTTOM - levelY)} fill={r.color} />
              <rect x="30" y={levelY} width="160" height="5" fill={r.edge} opacity="0.55" />

              {/* Zona target */}
              <rect x="30" y={zoneTop} width="160" height={zoneBottom - zoneTop} fill="#FF8FBA" fillOpacity="0.28" />
            </g>
            <line x1="30" x2="190" y1={zoneTop} y2={zoneTop} stroke="#FF8FBA" strokeWidth="3" strokeDasharray="7 5" />
            <line x1="30" x2="190" y1={zoneBottom} y2={zoneBottom} stroke="#FF8FBA" strokeWidth="3" strokeDasharray="7 5" />
            <text x="196" y={(zoneTop + zoneBottom) / 2 + 4} fontSize="12" fontWeight="700" fill="#4A2E35" fontFamily="Quicksand, sans-serif">
              PAS
            </text>

            <path d={GLASS_PATH} fill="none" stroke="#4A2E35" strokeWidth="4" strokeLinejoin="round" />
            <rect x="34" y="54" width="152" height="10" rx="5" fill="#FFF7F0" stroke="#4A2E35" strokeWidth="3" />
            <path d="M54 80 L66 240" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.6" />

            {/* Tumpahan */}
            {spilling && (
              <motion.ellipse
                cx="110"
                cy="284"
                rx="10"
                ry="4"
                fill={r.color}
                stroke={r.edge}
                strokeWidth="2"
                initial={{ rx: 10, opacity: 0 }}
                animate={{ rx: 70, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.svg>
        </AnimatePresence>

        <ConfettiBurst active={phase === 'finished' || phase === 'ok'} />
      </div>

      <div className={`game-hint ${hint.tone ? `is-${hint.tone}` : ''}`} role="status" aria-live="polite">
        {pouring ? (inZone ? 'Sekarang! Lepas!' : 'Terus tuang...') : hint.text}
      </div>

      <motion.button
        type="button"
        className={`tuang-hold ${pouring ? 'is-pouring' : ''} ${inZone && pouring ? 'is-zone' : ''}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          startPour();
        }}
        onPointerUp={finishPour}
        onPointerCancel={finishPour}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onContextMenu={(e) => e.preventDefault()}
        disabled={!canPour}
        whileTap={canPour ? { scale: 0.97 } : undefined}
      >
        Tahan buat nuang
      </motion.button>
    </div>
  );
}
