import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useSpring } from 'motion/react';
import Button from '../components/Button';
import { BackArrowSvg } from '../art/Vectors';
import { ConfettiBurst, SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './TaskLatteScreen.css';

const SIZE = 300;
const SAMPLES = 120; // titik berjarak seragam sepanjang keliling hati
const SNAP_RADIUS = 36; // toleransi nyaman untuk ibu jari di HP
const MAX_STEP_AHEAD = 14; // cukup lega untuk geseran cepat, tetap cegah potong jalan

/**
 * Bangun kurva hati dengan jarak antar titik seragam (arc-length resampling),
 * dimulai tepat dari lekukan tengah atas (t = 0) lalu memutar searah jarum jam
 * hingga kembali menutup di titik awal.
 */
function buildEvenHeart(count) {
  const dense = 1200;
  const raw = [];
  for (let i = 0; i <= dense; i += 1) {
    const t = (i / dense) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    raw.push({ x: 150 + x * 6.2, y: 136 + y * 6.2 });
  }

  const cum = [0];
  for (let i = 1; i < raw.length; i += 1) {
    cum.push(cum[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y));
  }
  const total = cum[cum.length - 1];

  const pts = [];
  let cursor = 0;
  for (let k = 0; k <= count; k += 1) {
    const target = (k / count) * total;
    while (cursor < cum.length - 2 && cum[cursor + 1] < target) cursor += 1;
    const segLen = cum[cursor + 1] - cum[cursor] || 1;
    const f = (target - cum[cursor]) / segLen;
    pts.push({
      x: raw[cursor].x + (raw[cursor + 1].x - raw[cursor].x) * f,
      y: raw[cursor].y + (raw[cursor + 1].y - raw[cursor].y) * f,
    });
  }
  return { pts, total };
}

function buildSmoothPath(pts) {
  if (!pts.length) return '';
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

const HEART_GEO = buildEvenHeart(SAMPLES);
const CW_PTS = HEART_GEO.pts;
const TOTAL_LEN = Math.ceil(HEART_GEO.total) + 4;
const CCW_PTS = [...CW_PTS].reverse();
const CW_PATH = buildSmoothPath(CW_PTS);
const CCW_PATH = buildSmoothPath(CCW_PTS);

// Titik panduan visual yang merata (16 titik di sepanjang keliling)
const GUIDE_DOTS = Array.from({ length: 16 }, (_, i) => {
  const idx = Math.round((i / 16) * SAMPLES);
  return { idx, ...CW_PTS[idx] };
});

export default function TaskLatteScreen({ onComplete, onBack }) {
  const svgRef = useRef(null);
  const outerMilkRef = useRef(null);
  const innerMilkRef = useRef(null);
  const draggingRef = useRef(false);
  const idxRef = useRef(0);
  const dirRef = useRef(null); // null | 'cw' | 'ccw'
  const doneRef = useRef(false);
  const timerRef = useRef(null);
  const assistAnimRef = useRef(null);

  const [dir, setDir] = useState('cw');
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState(false);
  const [done, setDone] = useState(false);
  const [assisting, setAssisting] = useState(false);
  const [offTrack, setOffTrack] = useState(false);

  // MotionValues + Spring agar aliran susu & ujung tuang 60/120fps super halus
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, { stiffness: 260, damping: 30, mass: 0.5 });

  const activePath = useMemo(() => (dir === 'ccw' ? CCW_PATH : CW_PATH), [dir]);

  // Sinkronkan stroke-dashoffset SVG langsung dari Framer Motion spring (120fps, bebas glitch Safari/Chrome)
  useEffect(() => {
    const outer = outerMilkRef.current;
    const inner = innerMilkRef.current;
    if (!outer || !inner) return undefined;

    const len = outer.getTotalLength() || TOTAL_LEN;
    outer.setAttribute('stroke-dasharray', String(len));
    inner.setAttribute('stroke-dasharray', String(len));

    const sync = (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      const offset = String(len * (1 - clamped));
      const vis = clamped > 0.002 ? '1' : '0';
      outer.setAttribute('stroke-dashoffset', offset);
      inner.setAttribute('stroke-dashoffset', offset);
      outer.style.opacity = vis;
      inner.style.opacity = vis;
    };

    sync(smoothProgress.get());
    return smoothProgress.on('change', sync);
  }, [smoothProgress, activePath]);

  const startPt = CW_PTS[0];
  const rawTipX = useMotionValue(startPt.x);
  const rawTipY = useMotionValue(startPt.y);
  const tipX = useSpring(rawTipX, { stiffness: 360, damping: 30, mass: 0.4 });
  const tipY = useSpring(rawTipY, { stiffness: 360, damping: 30, mass: 0.4 });

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      assistAnimRef.current?.stop?.();
    };
  }, []);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    draggingRef.current = false;
    setActive(false);
    setOffTrack(false);
    setPct(100);
    rawProgress.set(1);
    setDone(true);
    timerRef.current = setTimeout(onComplete, 2200);
  }, [onComplete, rawProgress]);

  const toSvgPoint = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    const k = SIZE / rect.width;
    return { x: (e.clientX - rect.left) * k, y: (e.clientY - rect.top) * k };
  };

  const getActivePts = () => (dirRef.current === 'ccw' ? CCW_PTS : CW_PTS);

  const advanceAlongPath = useCallback(
    (pt) => {
      // Tentukan arah hanya setelah jari jelas bergerak ke lobus kanan (cw) atau kiri (ccw)
      if (!dirRef.current) {
        const movedFromStart = Math.hypot(pt.x - startPt.x, pt.y - startPt.y);
        if (movedFromStart < 14) return;
        const cwProbe = CW_PTS[8];
        const ccwProbe = CCW_PTS[8];
        const dCw = Math.hypot(pt.x - cwProbe.x, pt.y - cwProbe.y);
        const dCcw = Math.hypot(pt.x - ccwProbe.x, pt.y - ccwProbe.y);
        if (Math.min(dCw, dCcw) < SNAP_RADIUS * 1.25 && Math.abs(dCw - dCcw) > 6) {
          const chosen = dCw < dCcw ? 'cw' : 'ccw';
          dirRef.current = chosen;
          setDir(chosen);
        } else {
          return;
        }
      }

      const pts = getActivePts();
      const cur = idxRef.current;
      const limit = Math.min(SAMPLES, cur + MAX_STEP_AHEAD);

      let bestIdx = -1;
      let bestDist = SNAP_RADIUS;
      for (let i = cur + 1; i <= limit; i += 1) {
        const d = Math.hypot(pt.x - pts[i].x, pt.y - pts[i].y);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }

      if (bestIdx > cur) {
        idxRef.current = bestIdx;
        const ratio = bestIdx / SAMPLES;
        rawProgress.set(ratio);
        rawTipX.set(pts[bestIdx].x);
        rawTipY.set(pts[bestIdx].y);
        setPct(Math.round(ratio * 100));
        setOffTrack(false);

        if (bestIdx >= SAMPLES) {
          finish();
        }
      } else {
        // Cek apakah jari terlalu jauh dari titik aktif
        const curPt = pts[cur];
        const away = Math.hypot(pt.x - curPt.x, pt.y - curPt.y);
        setOffTrack(away > SNAP_RADIUS * 1.65);
      }
    },
    [finish, rawProgress, rawTipX, rawTipY]
  );

  const handleDown = (e) => {
    if (doneRef.current || assisting) return;
    const pt = toSvgPoint(e);
    const pts = getActivePts();
    const anchor = pts[idxRef.current];
    const dist = Math.hypot(pt.x - anchor.x, pt.y - anchor.y);

    // Harus mulai / lanjut dari titik aktif (tidak bisa loncat langsung ke sisi lain!)
    if (dist <= SNAP_RADIUS * 1.35) {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      draggingRef.current = true;
      setActive(true);
      setOffTrack(false);
      advanceAlongPath(pt);
    } else {
      setOffTrack(true);
    }
  };

  const handleMove = (e) => {
    if (!draggingRef.current || doneRef.current) return;
    advanceAlongPath(toSvgPoint(e));
  };

  const handleUp = () => {
    draggingRef.current = false;
    setActive(false);
  };

  const handleReset = () => {
    if (doneRef.current || assisting) return;
    idxRef.current = 0;
    dirRef.current = null;
    setDir('cw');
    setPct(0);
    setOffTrack(false);
    rawProgress.set(0);
    rawTipX.set(startPt.x);
    rawTipY.set(startPt.y);
  };

  const handleAssist = () => {
    if (doneRef.current || assisting) return;
    setAssisting(true);
    setOffTrack(false);
    const pts = getActivePts();
    const fromRatio = idxRef.current / SAMPLES;

    assistAnimRef.current = animate(fromRatio, 1, {
      duration: Math.max(0.6, (1 - fromRatio) * 1.9),
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        rawProgress.set(v);
        const i = Math.min(SAMPLES, Math.round(v * SAMPLES));
        idxRef.current = i;
        rawTipX.set(pts[i].x);
        rawTipY.set(pts[i].y);
        setPct(Math.round(v * 100));
      },
      onComplete: () => {
        setAssisting(false);
        finish();
      },
    });
  };

  let hint = 'Sentuh titik pink di atas, lalu geser mengikuti jalur sampai nutup penuh.';
  if (done) hint = 'Latte art-nya sempurna. Cantik banget!';
  else if (assisting) hint = 'Susu dituang pelan-pelan...';
  else if (offTrack) hint = 'Mulai atau lanjutkan dari titik pink yang berkedip ya.';
  else if (pct > 0 && pct < 50) hint = 'Mantap, ikuti terus garisnya tanpa loncat.';
  else if (pct >= 50) hint = `Dikit lagi nutup sempurna (${pct}%).`;

  return (
    <div className="task-latte-screen screen">
      <div className="task-topbar">
        <button type="button" className="back-btn" onClick={onBack} disabled={done}>
          <BackArrowSvg size={18} />
          Kembali
        </button>
        <div className="game-pill" aria-live="polite">
          Hati {pct}%
        </div>
      </div>

      <SlideItem from="top" delay={0.04}>
        <h1 className="game-title">Latte Art</h1>
        <p className="game-sub">Ikuti 1 jalur mulus sampai bentuk hatinya menutup 100%.</p>
      </SlideItem>

      <div className="latte-stage">
        <motion.div
          className="latte-cup-wrap"
          animate={done ? { scale: [1, 1.05, 1], rotate: [0, -1.8, 1.8, 0] } : { scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            ref={svgRef}
            className="latte-svg"
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label="Cangkir kopi tampak atas. Sentuh titik awal di tengah atas hati lalu geser melingkar sampai menutup."
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={handleUp}
            onPointerCancel={handleUp}
          >
            <defs>
              <clipPath id="latte-clip">
                <circle cx="150" cy="150" r="108" />
              </clipPath>
            </defs>

            {/* Tatakan, cangkir, gagang */}
            <circle cx="150" cy="150" r="145" fill="#FFFFFF" stroke="#4A2E35" strokeWidth="3.5" />
            <circle cx="150" cy="150" r="133" fill="#FFD6E5" opacity="0.55" />
            <rect x="262" y="130" width="32" height="40" rx="14" fill="#FFFFFF" stroke="#4A2E35" strokeWidth="3.5" />
            <circle cx="150" cy="150" r="123" fill="#FFF7F0" stroke="#4A2E35" strokeWidth="3.5" />

            {/* Kopi + crema */}
            <circle cx="150" cy="150" r="109" fill="#6B4A3A" stroke="#4A2E35" strokeWidth="3" />
            <circle cx="150" cy="150" r="102" fill="none" stroke="#A0705A" strokeWidth="6" opacity="0.55" />

            {/* Jalur panduan putus-putus */}
            <g clipPath="url(#latte-clip)">
              <path
                d={CW_PATH}
                fill="none"
                stroke="#FFD6E5"
                strokeWidth="5"
                strokeDasharray="6 9"
                strokeLinecap="round"
                opacity="0.55"
              />

              {/* Titik panduan merata */}
              {GUIDE_DOTS.map((d) => (
                <circle
                  key={d.idx}
                  cx={d.x}
                  cy={d.y}
                  r="2.8"
                  fill="#FFD6E5"
                  opacity="0.65"
                />
              ))}

              {/* Isi hati mekar mulus saat 100% tertutup */}
              <motion.path
                d={`${CW_PATH} Z`}
                fill="#FFF7F0"
                initial={{ opacity: 0, scale: 0.86 }}
                animate={done ? { opacity: 0.92, scale: 1 } : { opacity: 0, scale: 0.86 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0.5, originY: 0.5 }}
              />

              {/* Garis susu luar (crema blend) digerakkan Framer Motion spring */}
              <path
                ref={outerMilkRef}
                d={activePath}
                fill="none"
                stroke="#E9CDB6"
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0 }}
              />

              {/* Garis susu inti putih hangat */}
              <path
                ref={innerMilkRef}
                d={activePath}
                fill="none"
                stroke="#FFF7F0"
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0 }}
              />
            </g>

            {/* Ujung tuang interaktif (berkedip lembut saat menunggu disentuh) */}
            {!done && (
              <motion.g style={{ x: tipX, y: tipY }}>
                <motion.circle
                  cx={0}
                  cy={0}
                  r={active ? 16 : 18}
                  fill="#FF8FBA"
                  opacity={active ? 0.35 : 0.25}
                  animate={
                    active
                      ? { scale: [1, 1.15, 1] }
                      : { scale: [0.95, 1.35, 0.95], opacity: [0.38, 0.12, 0.38] }
                  }
                  transition={{ duration: active ? 0.6 : 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <circle
                  cx={0}
                  cy={0}
                  r={active ? 10 : 9}
                  fill={active ? '#FFF7F0' : '#FF8FBA'}
                  stroke="#4A2E35"
                  strokeWidth="2.8"
                />
              </motion.g>
            )}

            {/* Uap hangat naik saat latte art selesai */}
            {done && (
              <g aria-hidden="true">
                {[122, 150, 178].map((sx, i) => (
                  <motion.path
                    key={sx}
                    d={`M ${sx} 82 Q ${sx - 6} 66 ${sx + 4} 52 T ${sx} 26`}
                    fill="none"
                    stroke="#FFF7F0"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: [0, 0.85, 0], y: -12 }}
                    transition={{ duration: 1.6, delay: i * 0.22, repeat: Infinity, ease: 'easeOut' }}
                  />
                ))}
              </g>
            )}
          </svg>

          <ConfettiBurst active={done} />
        </motion.div>
      </div>

      <div
        className={`game-hint ${done ? 'is-good' : offTrack ? 'is-bad' : ''}`}
        role="status"
        aria-live="polite"
      >
        {hint}
      </div>

      <motion.div
        className="latte-actions"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING_BOUNCY, delay: 0.1 }}
      >
        <Button variant="secondary" onClick={handleReset} disabled={done || assisting || pct === 0}>
          Ulang
        </Button>
        <Button variant="secondary" onClick={handleAssist} disabled={done || assisting}>
          Bantu aku
        </Button>
      </motion.div>
    </div>
  );
}
