import { motion } from 'motion/react';
import Button from '../components/Button';
import PixelSprite from '../art/PixelSprite';
import { HEART } from '../art/sprites';
import { CafeAwningSvg, GiftBoxSvg } from '../art/Vectors';
import { SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './SplashScreen.css';

export default function SplashScreen({ onStart }) {
  return (
    <div className="splash-screen screen">
      <motion.div
        className="awning-strip"
        initial={{ y: -40 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <CafeAwningSvg />
      </motion.div>

      <div className="splash-content">
        <SlideItem from="top" delay={0.1} distance={16}>
          <span className="splash-date">29 Desember 2026</span>
        </SlideItem>

        <motion.button
          type="button"
          className="splash-gift-btn"
          onClick={onStart}
          aria-label="Ketuk kado untuk membuka hadiah ulang tahun Lia"
          initial={{ scale: 0.65, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileTap={{ scale: 0.94 }}
          transition={{ ...SPRING_BOUNCY, delay: 0.14 }}
        >
          <motion.span
            className="splash-heart-float splash-heart-left"
            animate={{ y: [0, -8, 0], rotate: [-8, 4, -8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <PixelSprite rows={HEART} scale={2.2} />
          </motion.span>

          <GiftBoxSvg size={168} />

          <motion.span
            className="splash-heart-float splash-heart-right"
            animate={{ y: [0, -10, 0], rotate: [10, -4, 10] }}
            transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <PixelSprite rows={HEART} scale={1.8} />
          </motion.span>
        </motion.button>

        <SlideItem from="bottom" delay={0.24} distance={18}>
          <h1 className="splash-title">Untuk Lia</h1>
          <p className="splash-subtitle">Ada kedai kecil buat ulang tahunmu ke-19.</p>
        </SlideItem>
      </div>

      <SlideItem from="bottom" delay={0.34} distance={24} className="splash-footer">
        <Button onClick={onStart} className="splash-button">
          Ketuk buat buka
        </Button>
      </SlideItem>
    </div>
  );
}
