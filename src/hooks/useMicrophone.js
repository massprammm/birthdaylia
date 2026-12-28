import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Deteksi tiupan mikrofon sesuai aturan iPhone Safari (AGENTS.md #20 & design.md 6.2):
 * - Permission diminta HANYA setelah tombol diketuk
 * - Pause musik saat deteksi, resume setelah selesai
 * - echoCancellation, noiseSuppression, autoGainControl = false
 * - Matikan semua track setelah selesai / unmount
 * - Izin ditolak atau timeout 8 detik -> highlight tombol fallback
 */
export function useMicrophone({ onBlowDetected, pauseMusic, resumeMusic }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'detected' | 'denied' | 'timeout'
  const [blowPower, setBlowPower] = useState(0); // 0..1 untuk animasi api condong
  const [highlightFallback, setHighlightFallback] = useState(false);

  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(null);
  const timeoutRef = useRef(null);
  const activeRef = useRef(false);

  const cleanup = useCallback((shouldResumeMusic = true) => {
    const wasActive = activeRef.current;
    activeRef.current = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setBlowPower(0);
    if (shouldResumeMusic && wasActive) {
      resumeMusic?.();
    }
  }, [resumeMusic]);

  useEffect(() => () => cleanup(false), [cleanup]);

  const startListening = useCallback(async () => {
    if (activeRef.current) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('denied');
      setHighlightFallback(true);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      streamRef.current = stream;
      activeRef.current = true;
      setStatus('listening');
      pauseMusic?.();

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.3;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let streak = 0;
      const THRESHOLD = 85;
      const REQUIRED_FRAMES = 6;

      const tick = () => {
        if (!activeRef.current) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) sum += data[i];
        const avg = sum / data.length;

        setBlowPower(Math.min(1, avg / THRESHOLD));

        if (avg > THRESHOLD) {
          streak += 1;
          if (streak >= REQUIRED_FRAMES) {
            setStatus('detected');
            cleanup(true);
            onBlowDetected?.();
            return;
          }
        } else {
          streak = Math.max(0, streak - 1);
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);

      // Timeout 8 detik -> highlight tombol fallback
      timeoutRef.current = setTimeout(() => {
        if (!activeRef.current) return;
        setStatus('timeout');
        setHighlightFallback(true);
        cleanup(true);
      }, 8000);
    } catch {
      setStatus('denied');
      setHighlightFallback(true);
    }
  }, [cleanup, onBlowDetected, pauseMusic]);

  return {
    status,
    blowPower,
    highlightFallback,
    startListening,
    stopListening: () => cleanup(true),
  };
}
