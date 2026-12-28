import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Button from '../components/Button';
import PixelSprite from '../art/PixelSprite';
import { HEART } from '../art/sprites';
import { CafeAwningSvg, CameraSvg } from '../art/Vectors';
import { EASE_SMOOTH, SPRING_BOUNCY } from '../art/MotionPrimitives';
import { getContent, getPhotoUrl } from '../utils/api';
import './HadiahScreen.css';

const TILTS = [-2.5, 2.2, -1.8, 2.5, -1.2];

function Polaroid({ photoId, caption, tilt = 0 }) {
  const [flipped, setFlipped] = useState(false);
  const src = getPhotoUrl(photoId);
  const [loading, setLoading] = useState(Boolean(src));
  const [error, setError] = useState(!src);

  return (
    <motion.button
      type="button"
      className="polaroid-btn"
      onClick={() => setFlipped((f) => !f)}
      style={{ rotate: `${tilt}deg` }}
      whileTap={{ scale: 0.96 }}
      aria-pressed={flipped}
      aria-label={flipped ? `Caption foto ${photoId}: ${caption}` : `Foto ${photoId}, ketuk untuk balik`}
    >
      <motion.div
        className="polaroid-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: EASE_SMOOTH }}
      >
        <div className="polaroid-face polaroid-front">
          <div className="polaroid-frame">
            {loading && <div className="photo-loading shimmer" />}
            {error ? (
              <div className="photo-placeholder">
                <CameraSvg size={32} />
                <span className="photo-placeholder-title">Foto {photoId}</span>
                <span className="photo-placeholder-note">Belum dipasang</span>
              </div>
            ) : (
              <img
                src={src}
                alt={`Foto kenangan ${photoId}`}
                onLoad={() => setLoading(false)}
                onError={() => {
                  setLoading(false);
                  setError(true);
                }}
                style={{ display: loading ? 'none' : 'block' }}
              />
            )}
          </div>
          <span className="polaroid-foot-label">#{photoId} · ketuk</span>
        </div>

        <div className="polaroid-face polaroid-back">
          <PixelSprite rows={HEART} scale={2} />
          <p className="polaroid-caption">{caption}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

function ReceiptEdge({ flip = false }) {
  return (
    <svg
      className={`receipt-edge ${flip ? 'is-bottom' : ''}`}
      viewBox="0 0 320 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 12 L10 2 L20 12 L30 2 L40 12 L50 2 L60 12 L70 2 L80 12 L90 2 L100 12 L110 2 L120 12 L130 2 L140 12 L150 2 L160 12 L170 2 L180 12 L190 2 L200 12 L210 2 L220 12 L230 2 L240 12 L250 2 L260 12 L270 2 L280 12 L290 2 L300 12 L310 2 L320 12 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function HadiahScreen({ onComplete }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const loadContent = useCallback(() => {
    setLoading(true);
    setFailed(false);
    getContent()
      .then((data) => {
        setContent(data);
        setLoading(false);
      })
      .catch(() => {
        setFailed(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  if (loading) {
    return (
      <div className="hadiah-screen screen">
        <div className="hadiah-state-wrap">
          <div className="hadiah-skeleton-grid">
            <div className="hadiah-skeleton shimmer" />
            <div className="hadiah-skeleton shimmer" />
          </div>
          <p className="hadiah-state-text">Menyiapkan hadiah buat Lia...</p>
        </div>
      </div>
    );
  }

  if (failed || !content) {
    return (
      <div className="hadiah-screen screen">
        <div className="hadiah-state-wrap">
          <p className="hadiah-state-text">Hadiahnya belum bisa dimuat. Coba lagi ya!</p>
          <Button onClick={loadContent}>Coba muat ulang</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="hadiah-screen">
      <div className="scroll-container">
        <div className="hadiah-awning-wrap">
          <CafeAwningSvg />
        </div>

        <div className="hadiah-content">
          {/* Section 1: Foto Polaroid */}
          <motion.section
            className="hadiah-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          >
            <h2 className="section-title">Momen Kita</h2>
            <p className="section-hint">Ketuk foto untuk melihat ceritanya di belakang</p>

            <div className="polaroids-grid">
              {content.photos.slice(0, 4).map((photo, idx) => (
                <Polaroid
                  key={photo.id}
                  photoId={photo.id}
                  caption={photo.caption}
                  tilt={TILTS[idx]}
                />
              ))}
            </div>

            {content.photos[4] && (
              <div className="polaroid-centered">
                <Polaroid
                  photoId={content.photos[4].id}
                  caption={content.photos[4].caption}
                  tilt={TILTS[4]}
                />
              </div>
            )}
          </motion.section>

          {/* Section 2: Puisi (teks PERSIS sesuai PRD 4.6.2) */}
          <motion.section
            className="hadiah-section"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          >
            <div className="poem-card">
              <span className="poem-menu-tag">Kartu Menu Spesial</span>
              <h3 className="poem-title">Untuk Lia</h3>
              <div className="poem-divider" aria-hidden="true">
                <span />
                <PixelSprite rows={HEART} scale={1.7} />
                <span />
              </div>
              <div className="poem-content">
                {content.poem.map((stanza, i) => (
                  <p key={i} className="poem-stanza">
                    {stanza}
                  </p>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Section 3: Struk Kasir (teks PERSIS sesuai PRD 4.6.3) */}
          <motion.section
            className="hadiah-section"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...SPRING_BOUNCY }}
          >
            <div className="struk-wrapper">
              <ReceiptEdge />
              <div className="struk-card">
                <pre className="struk-content">{content.text.struk_content}</pre>
              </div>
              <ReceiptEdge flip />
            </div>
          </motion.section>

          <Button onClick={onComplete} className="hadiah-button">
            Lanjut
          </Button>
        </div>
      </div>
    </div>
  );
}
