import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Input from '../components/Input';
import Button from '../components/Button';
import Toast from '../components/Toast';
import Lia from '../art/Lia';
import { CafeAwningSvg } from '../art/Vectors';
import { SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import { login } from '../utils/api';
import './LoginScreen.css';

export default function LoginScreen({ onSuccess }) {
  const [nickname, setNickname] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [errorCount, setErrorCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const isLiaTyped = nickname.trim().toLowerCase() === 'lia';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);

    try {
      await login(nickname, date);
      onSuccess();
    } catch (err) {
      setError(err.message);
      setErrorCount((c) => c + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen screen">
      <div className="awning-strip">
        <CafeAwningSvg />
      </div>

      <div className="login-content">
        <SlideItem from="top" delay={0.06} className="login-avatar-wrap">
          <motion.div
            className={`login-avatar-badge ${isLiaTyped ? 'revealed' : ''}`}
            animate={isLiaTyped ? { scale: [0.92, 1.06, 1] } : { scale: 1 }}
            transition={SPRING_BOUNCY}
          >
            <Lia pose={isLiaTyped ? 'cheer' : 'idle'} silhouette={!isLiaTyped} scale={3} />
          </motion.div>
        </SlideItem>

        <SlideItem from="bottom" delay={0.12}>
          <h1 className="login-title">Siapa ya yang ultah?</h1>
          <p className="login-subtitle">Masukin nama sama tanggal spesial kita dulu.</p>
        </SlideItem>

        <SlideItem from="bottom" delay={0.18} className="login-card-wrap">
          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <Input
              label="Nama panggilanmu"
              type="text"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Lia"
              error={!!error}
              shakeKey={errorCount}
              autoComplete="off"
              required
            />

            <Input
              label="Tanggal jadian kita (DDMMYYYY)"
              hint={`${date.length}/8 digit`}
              type="tel"
              inputMode="numeric"
              value={date}
              onChange={(e) => {
                setDate(e.target.value.replace(/\D/g, '').slice(0, 8));
                if (error) setError('');
              }}
              placeholder="DDMMYYYY"
              maxLength={8}
              error={!!error}
              shakeKey={errorCount}
              required
            />

            {/* Indikator 8 kotak digit tanggal */}
            <div className="date-dots" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`date-dot ${i < date.length ? 'filled' : ''} ${i === 1 || i === 3 ? 'gap-after' : ''}`}
                />
              ))}
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  className="login-error-box"
                  role="alert"
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              disabled={loading || !nickname.trim() || date.length !== 8}
              className="login-submit"
            >
              {loading ? 'Mengecek...' : 'Masuk'}
            </Button>
          </form>
        </SlideItem>
      </div>

      <Toast message={error} type="error" onClose={() => setError('')} duration={2800} />
    </div>
  );
}
