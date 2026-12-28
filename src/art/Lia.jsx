import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import PixelSprite from './PixelSprite';
import { LIA } from './sprites';

/**
 * Karakter Lia (pixel art) dengan frame hidup:
 * - idle: napas naik-turun + kedip acak
 * - walk: ganti frame kaki tiap 140ms
 * - cheer: tangan ke atas, lompat kecil
 */
export default function Lia({ pose = 'idle', facing = 1, scale = 4, silhouette = false, className }) {
  const [frame, setFrame] = useState('idle');

  useEffect(() => {
    if (pose === 'walk') {
      let tick = 0;
      const id = setInterval(() => {
        tick += 1;
        setFrame(tick % 2 ? 'step' : 'idle');
      }, 140);
      return () => clearInterval(id);
    }

    if (pose === 'cheer') {
      setFrame('cheer');
      return undefined;
    }

    setFrame('idle');
    let timer;
    const scheduleBlink = () => {
      timer = setTimeout(() => {
        setFrame('blink');
        timer = setTimeout(() => {
          setFrame('idle');
          scheduleBlink();
        }, 150);
      }, 2000 + Math.random() * 2200);
    };
    scheduleBlink();
    return () => clearTimeout(timer);
  }, [pose]);

  const bob =
    pose === 'cheer'
      ? { y: [0, -10, 0], transition: { duration: 0.5, repeat: Infinity, ease: 'easeOut' } }
      : pose === 'walk'
        ? { y: [0, -3, 0], transition: { duration: 0.28, repeat: Infinity } }
        : { y: [0, -2, 0], transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } };

  return (
    <motion.div
      className={className}
      style={{ display: 'inline-block', lineHeight: 0, scaleX: facing }}
      animate={bob}
    >
      <PixelSprite
        rows={LIA[frame]}
        scale={scale}
        title="Lia"
        palette={silhouette ? SILHOUETTE : undefined}
      />
    </motion.div>
  );
}

const SILHOUETTE = Object.fromEntries(
  ['g', 'h', 'H', 's', 'S', 'b', 'l', 'e', 'n', 't', 'T', 'w', 'y', 'p', 'P'].map((k) => [k, '#C9B3BA'])
);
