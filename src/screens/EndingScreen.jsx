import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Button from '../components/Button';
import Lia from '../art/Lia';
import PixelSprite from '../art/PixelSprite';
import { CUP, HEART, LEAF } from '../art/sprites';
import { BackArrowSvg, CafeAwningSvg, CheckBadgeSvg } from '../art/Vectors';
import { ConfettiBurst, EASE_SMOOTH, SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './EndingScreen.css';

const VOUCHERS = [
  {
    id: 'drink',
    title: '1× Matcha atau Kopi Favorit',
    desc: 'Bebas pilih kedai, Pram yang traktir.',
    claimedNote: 'Siap ditraktir kapan aja',
    sprite: LEAF,
    scale: 2.8,
    accent: 'matcha',
  },
  {
    id: 'hug',
    title: '1× Peluk Tanpa Batas',
    desc: 'Berlaku seumur hidup, berlaku mulai hari ini.',
    claimedNote: 'Ambil langsung sekarang',
    sprite: HEART,
    scale: 2.8,
    accent: 'pink',
  },
  {
    id: 'secret',
    title: '1× Hadiah Rahasia',
    desc: 'Ada sesuatu yang udah disiapin khusus buat kamu.',
    claimedNote: 'Tagih langsung ke Pram sekarang',
    sprite: CUP,
    scale: 2.8,
    accent: 'cream',
  },
];

export default function EndingScreen({ onBackToHadiah }) {
  const [claimed, setClaimed] = useState({});

  const claimedCount = Object.values(claimed).filter(Boolean).length;
  const allClaimed = claimedCount === VOUCHERS.length;

  const toggleClaim = (id) => {
    setClaimed((prev) => {
      if (prev[id]) return prev;
      return { ...prev, [id]: true };
    });
  };

  return (
    <div className="ending-screen">
      <div className="scroll-container">
        <div className="ending-awning-wrap">
          <CafeAwningSvg />
        </div>

        <div className="ending-container">
          <SlideItem from="top" delay={0.05} className="ending-hero">
            <motion.div
              className="ending-lia-badge"
              animate={allClaimed ? { scale: [1, 1.08, 1] } : { scale: 1 }}
              transition={SPRING_BOUNCY}
            >
              <Lia pose={allClaimed ? 'cheer' : 'idle'} scale={2.5} />
            </motion.div>
            <h1 className="ending-title">Kupon Spesial Kedai Lia</h1>
            <p className="ending-subtitle">
              Selamat ulang tahun ke-19, Lia. Ketuk setiap kupon buat klaim hadiahmu.
            </p>
          </SlideItem>

          {/* 3 Kupon Interaktif */}
          <div className="voucher-list">
            {VOUCHERS.map((v, idx) => {
              const isClaimed = Boolean(claimed[v.id]);
              return (
                <motion.button
                  key={v.id}
                  type="button"
                  className={`voucher-card voucher-${v.accent} ${isClaimed ? 'is-claimed' : ''}`}
                  onClick={() => toggleClaim(v.id)}
                  aria-pressed={isClaimed}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -28 : 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.42, delay: 0.12 + idx * 0.09, ease: EASE_SMOOTH }}
                  whileTap={isClaimed ? undefined : { scale: 0.97, y: 2 }}
                >
                  <span className="voucher-notch voucher-notch-left" aria-hidden="true" />
                  <span className="voucher-notch voucher-notch-right" aria-hidden="true" />

                  <div className="voucher-icon-box">
                    <PixelSprite rows={v.sprite} scale={v.scale} />
                  </div>

                  <div className="voucher-divider" aria-hidden="true" />

                  <div className="voucher-body">
                    <div className="voucher-head">
                      <span className="voucher-title">{v.title}</span>
                    </div>
                    <p className="voucher-desc">{isClaimed ? v.claimedNote : v.desc}</p>
                    <div className="voucher-status-row">
                      {isClaimed ? (
                        <motion.span
                          className="voucher-stamp"
                          initial={{ scale: 1.5, rotate: -14, opacity: 0 }}
                          animate={{ scale: 1, rotate: -3, opacity: 1 }}
                          transition={SPRING_BOUNCY}
                        >
                          <CheckBadgeSvg size={16} />
                          Diklaim
                        </motion.span>
                      ) : (
                        <span className="voucher-cta">Ketuk buat klaim</span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Pesan saat semua kupon sudah diklaim */}
          <div className="ending-celebrate-wrap">
            <AnimatePresence>
              {allClaimed && (
                <motion.div
                  className="ending-final-card"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={SPRING_BOUNCY}
                >
                  <p className="ending-final-text">
                    Semua kupon udah aktif! Sekarang tinggal tagih ke Pram ya 💕
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            <ConfettiBurst active={allClaimed} />
          </div>

          <SlideItem from="bottom" delay={0.32} className="ending-footer">
            <Button variant="secondary" onClick={onBackToHadiah} className="ending-back-btn">
              <BackArrowSvg size={18} />
              Lihat lagi foto & puisi
            </Button>
          </SlideItem>
        </div>
      </div>
    </div>
  );
}
