import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MusicNoteSvg } from '../art/Vectors';
import './MusicDock.css';

const AUTO_HIDE_MS = 3600;

/**
 * Tombol musik berbentuk logo yang menempel di tepi kanan.
 * Diam: hanya sebagian logo yang mengintip. Diketuk: panel kontrol meluncur keluar,
 * lalu menyembunyikan diri lagi setelah beberapa detik tanpa interaksi.
 */
export default function MusicDock({ isPlaying, audioError, needsTap, onToggle }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const timerRef = useRef(null);

  const armAutoHide = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setOpen(false), AUTO_HIDE_MS);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Tutup saat mengetuk di luar dock atau menekan Escape
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleLogo = () => {
    setOpen((o) => {
      const next = !o;
      if (next) armAutoHide();
      return next;
    });
  };

  const handleAction = () => {
    if (audioError) {
      armAutoHide();
      return;
    }
    onToggle();
    armAutoHide();
  };

  const label = audioError
    ? 'Lagu belum dipasang'
    : isPlaying
      ? 'Jeda musik'
      : 'Nyalakan musik';

  return (
    <div className="music-dock" ref={rootRef}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.button
            key="panel"
            type="button"
            className={`music-dock-panel ${audioError ? 'is-disabled' : ''}`}
            onClick={handleAction}
            aria-disabled={audioError || undefined}
            initial={{ x: 24, opacity: 0, scale: 0.92 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 24, opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
          >
            {label}
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`music-dock-logo ${open ? 'is-open' : ''} ${needsTap && !open ? 'is-nudging' : ''}`}
        onClick={handleLogo}
        aria-label={open ? 'Tutup kontrol musik' : 'Buka kontrol musik'}
        aria-expanded={open}
        animate={{ x: open ? 0 : 14 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        {isPlaying ? (
          <span className="music-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <MusicNoteSvg size={20} />
        )}
      </motion.button>
    </div>
  );
}
