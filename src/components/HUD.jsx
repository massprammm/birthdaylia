import { motion } from 'motion/react';
import PixelSprite from '../art/PixelSprite';
import { HEART, HEART_EMPTY_PALETTE } from '../art/sprites';
import './HUD.css';

export default function HUD({ hearts = [false, false, false, false] }) {
  const filledCount = hearts.filter(Boolean).length;

  return (
    <div
      className="hud"
      role="status"
      aria-label={`Progress tugas: ${filledCount} dari ${hearts.length} hati terisi`}
    >
      {hearts.map((filled, i) => (
        <motion.div
          key={i}
          className={`hud-heart ${filled ? 'hud-heart-filled' : ''}`}
          initial={false}
          animate={
            filled
              ? { scale: [1, 1.45, 0.92, 1.08, 1], rotate: [0, -8, 8, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <PixelSprite
            rows={HEART}
            scale={2.2}
            palette={filled ? undefined : HEART_EMPTY_PALETTE}
          />
        </motion.div>
      ))}
    </div>
  );
}
