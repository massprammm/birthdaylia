import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Button from '../components/Button';
import { useMicrophone } from '../hooks/useMicrophone';
import { BirthdayCakeSvg, CafeAwningSvg, MicSvg } from '../art/Vectors';
import { ConfettiBurst, SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './TiupLilinScreen.css';

export default function TiupLilinScreen({
  onComplete,
  pauseMusic,
  resumeMusic,
  onPrepareNextTrack,
}) {
  const [lit, setLit] = useState(true);
  const doneTimerRef = useRef(null);

  const extinguish = useCallback(() => {
    setLit((prev) => {
      if (!prev) return prev;
      doneTimerRef.current = setTimeout(() => {
        onComplete();
      }, 1350);
      return false;
    });
  }, [onComplete]);

  useEffect(() => () => clearTimeout(doneTimerRef.current), []);

  const { status, blowPower, highlightFallback, startListening, stopListening } = useMicrophone({
    onBlowDetected: extinguish,
    pauseMusic,
    resumeMusic,
  });

  const handleFingerBlow = () => {
    onPrepareNextTrack?.();
    stopListening();
    extinguish();
  };

  const handleMicStart = () => {
    onPrepareNextTrack?.();
    startListening();
  };

  return (
    <div className="tiup-lilin-screen screen">
      <div className="awning-strip">
        <CafeAwningSvg />
      </div>

      <div className="tiup-lilin-container">
        <SlideItem from="top" delay={0.05} className="tiup-header">
          <h1 className="tiup-lilin-title">
            {lit ? 'Tiup lilinnya!' : 'Make a wish, Lia!'}
          </h1>
          <p className="tiup-lilin-sub">
            {lit
              ? 'Tutup mata sebentar, terus tiup lilin ke-19 ini.'
              : 'Semoga semua doa baikmu terkabul.'}
          </p>
        </SlideItem>

        <motion.div
          className="tiup-cake-stage"
          initial={{ scale: 0.85, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={SPRING_BOUNCY}
        >
          <BirthdayCakeSvg lit={lit} blowPower={blowPower} size={244} />
          <ConfettiBurst active={!lit} />
        </motion.div>

        {/* Status mikrofon & meter tiupan */}
        <AnimatePresence mode="wait">
          {lit && status === 'listening' && (
            <motion.div
              key="mic-active"
              className="mic-meter-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <div className="mic-meter-head">
                <MicSvg size={20} active />
                <span>Tiup sekarang ke arah mikrofon...</span>
              </div>
              <div className="mic-meter-track" aria-hidden="true">
                <motion.div
                  className="mic-meter-fill"
                  animate={{ width: `${Math.max(8, Math.round(blowPower * 100))}%` }}
                  transition={{ duration: 0.08 }}
                />
              </div>
            </motion.div>
          )}

          {lit && (status === 'denied' || status === 'timeout') && (
            <motion.p
              key="mic-fallback-note"
              className="mic-fallback-note"
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {status === 'denied'
                ? 'Izin mikrofon belum aktif. Pakai tombol jari aja di bawah!'
                : 'Belum kedengeran nih. Coba tiup pakai jari aja!'}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Dua metode tiup: tombol mikrofon (izin baru diminta saat diketuk) + tombol jari */}
        {lit && (
          <SlideItem from="bottom" delay={0.18} className="tiup-actions">
            {status !== 'listening' && (
              <Button variant="secondary" onClick={handleMicStart} className="tiup-btn">
                <MicSvg size={20} />
                Tiup pakai mikrofon
              </Button>
            )}

            <motion.div
              className="tiup-fallback-wrap"
              animate={highlightFallback ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={
                highlightFallback
                  ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                  : undefined
              }
            >
              <Button
                variant={highlightFallback ? 'primary' : 'secondary'}
                onClick={handleFingerBlow}
                className="tiup-btn"
              >
                Tiup pakai jari
              </Button>
            </motion.div>
          </SlideItem>
        )}
      </div>
    </div>
  );
}
