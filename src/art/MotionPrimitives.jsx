import { motion } from 'motion/react';

/**
 * Kurva & preset transisi terpusat (MOTION 3: slide-in, slide-out, spring pegas)
 */
export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 28 };
export const SPRING_BOUNCY = { type: 'spring', stiffness: 320, damping: 18 };
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

/**
 * Slide-in / Slide-out antar layar.
 * direction = 1 (maju ke kanan -> masuk dari kanan, keluar ke kiri)
 * direction = -1 (kembali -> masuk dari kiri, keluar ke kanan)
 */
export const screenSlideVariants = {
  initial: (direction = 1) => ({
    x: direction >= 0 ? '26%' : '-26%',
    opacity: 0,
    scale: 0.985,
  }),
  animate: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 340, damping: 32 },
      opacity: { duration: 0.28, ease: EASE_SMOOTH },
      scale: { duration: 0.3, ease: EASE_SMOOTH },
    },
  },
  exit: (direction = 1) => ({
    x: direction >= 0 ? '-22%' : '22%',
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { duration: 0.24, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.2, ease: 'easeIn' },
      scale: { duration: 0.22 },
    },
  }),
};

/**
 * Pembungkus layar dengan animasi slide-in / slide-out
 */
export function ScreenStage({ direction = 1, className = '', children }) {
  return (
    <motion.div
      className={`screen-stage ${className}`}
      custom={direction}
      variants={screenSlideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

/**
 * Elemen masuk bergeser halus (stagger-friendly)
 */
export function SlideItem({ from = 'bottom', delay = 0, distance = 22, className = '', children }) {
  const offset = {
    bottom: { y: distance, x: 0 },
    top: { y: -distance, x: 0 },
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
  }[from] || { y: distance, x: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, ...offset }}
      transition={{ duration: 0.42, delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}

const CONFETTI_COLORS = ['#FF8FBA', '#FFD6E5', '#B8D8A8', '#6B4A3A', '#FFF7F0'];

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.12;
  const dist = 62 + (i % 4) * 28;
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 18,
    rot: (i % 2 === 0 ? 1 : -1) * (120 + i * 18),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: 7 + (i % 3) * 3,
    isCircle: i % 3 === 0,
  };
});

/**
 * Ledakan confetti ringan berbasis motion (tanpa dependency tambahan)
 */
export function ConfettiBurst({ active, className = '' }) {
  if (!active) return null;
  return (
    <div className={`confetti-burst ${className}`} aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="confetti-piece"
          style={{
            width: p.size,
            height: p.isCircle ? p.size : p.size * 0.58,
            borderRadius: p.isCircle ? '999px' : '2px',
            backgroundColor: p.color,
            border: '1.5px solid #4A2E35',
          }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.tx, y: p.ty, scale: [0, 1.15, 0.85], opacity: [1, 1, 0], rotate: p.rot }}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
        />
      ))}
    </div>
  );
}
