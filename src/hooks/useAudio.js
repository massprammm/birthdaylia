import { useRef, useEffect, useState, useCallback } from 'react';

const MAX_VOLUME = 0.3; // 50% sesuai permintaan

function setSafeVolume(audio, value) {
  if (!audio) return;
  try {
    audio.volume = Math.max(0, Math.min(1, value));
  } catch {
    // iOS Safari kadang mengabaikan perubahan volume lewat JS: fallback aman
  }
}

/**
 * Pengelola 2 lagu latar yang looping terus antar layar:
 * - Track `intro`: Happy-Birthday-(8-Bit).mp3 (Splash -> Tiup Lilin), fade-in 0% -> 50%
 * - Track `main`: Main-Happy-Birthday.mp3 (Hadiah -> Ending), crossfade 0% -> 50%
 *
 * Memenuhi aturan iPhone Safari:
 * - play() dipanggil LANGSUNG di tap handler sebelum await/timeout
 * - Track kedua ikut di-unlock saat user tap agar transisi ke Hadiah tidak diblokir
 * - Fade volume aman dengan fallback bila iOS mengabaikan audio.volume
 */
export function useAudio(tracks) {
  const { intro: introSrc, main: mainSrc } = tracks;

  const introRef = useRef(null);
  const mainRef = useRef(null);
  const activeKeyRef = useRef('intro');
  const userPausedRef = useRef(false);
  const rafsRef = useRef({ intro: null, main: null });
  const mainUnlockedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);

  const cancelFade = useCallback((key) => {
    if (rafsRef.current[key]) {
      cancelAnimationFrame(rafsRef.current[key]);
      rafsRef.current[key] = null;
    }
  }, []);

  const fadeTo = useCallback(
    (key, audio, target, durationMs, onDone) => {
      cancelFade(key);
      if (!audio) {
        onDone?.();
        return;
      }
      if (durationMs <= 0) {
        setSafeVolume(audio, target);
        onDone?.();
        return;
      }

      const startVol = typeof audio.volume === 'number' ? audio.volume : target;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        // Kurva halus (ease-out)
        const eased = 1 - (1 - progress) ** 2;
        setSafeVolume(audio, startVol + (target - startVol) * eased);

        if (progress < 1) {
          rafsRef.current[key] = requestAnimationFrame(step);
        } else {
          rafsRef.current[key] = null;
          onDone?.();
        }
      };

      rafsRef.current[key] = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    const createTrack = (src) => {
      const a = new Audio(src);
      a.loop = true;
      a.preload = 'auto';
      setSafeVolume(a, 0);
      return a;
    };

    const intro = createTrack(introSrc);
    const main = createTrack(mainSrc);
    introRef.current = intro;
    mainRef.current = main;

    const getActive = () => (activeKeyRef.current === 'main' ? mainRef.current : introRef.current);

    const syncPlaying = () => {
      const active = getActive();
      setIsPlaying(Boolean(active && !active.paused && !active.muted));
    };

    const onStalled = (e) => e.currentTarget.load();
    const onError = (key) => () => {
      if (activeKeyRef.current === key) setAudioError(true);
    };
    const onCanPlay = (key) => () => {
      if (activeKeyRef.current === key) setAudioError(false);
    };

    const listeners = [
      [intro, 'stalled', onStalled],
      [intro, 'play', syncPlaying],
      [intro, 'pause', syncPlaying],
      [intro, 'error', onError('intro')],
      [intro, 'canplay', onCanPlay('intro')],
      [main, 'stalled', onStalled],
      [main, 'play', syncPlaying],
      [main, 'pause', syncPlaying],
      [main, 'error', onError('main')],
      [main, 'canplay', onCanPlay('main')],
    ];

    listeners.forEach(([el, ev, fn]) => el.addEventListener(ev, fn));

    return () => {
      cancelFade('intro');
      cancelFade('main');
      listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
      intro.pause();
      main.pause();
      introRef.current = null;
      mainRef.current = null;
    };
  }, [introSrc, mainSrc, cancelFade]);

  const getActivePair = () =>
    activeKeyRef.current === 'main'
      ? { key: 'main', audio: mainRef.current }
      : { key: 'intro', audio: introRef.current };

  // Unlock diam-diam track piano di dalam gesture tap user (untuk iPhone Safari)
  const unlockMain = useCallback(() => {
    const main = mainRef.current;
    if (!main || mainUnlockedRef.current || activeKeyRef.current === 'main') return;
    mainUnlockedRef.current = true;
    main.muted = true;
    setSafeVolume(main, 0);
    const p = main.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (activeKeyRef.current !== 'main') {
          main.pause();
          main.currentTime = 0;
        }
        main.muted = false;
      }).catch(() => {
        main.muted = false;
        mainUnlockedRef.current = false;
      });
    } else {
      main.pause();
      main.muted = false;
    }
  }, []);

  // Dipanggil LANGSUNG di event handler Splash Screen
  const play = useCallback(() => {
    const { key, audio } = getActivePair();
    if (!audio) return;

    userPausedRef.current = false;
    setNeedsTap(false);
    setAudioError(false);
    audio.muted = false;
    setSafeVolume(audio, 0);

    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        fadeTo(key, audio, MAX_VOLUME, 2000);
      }).catch(() => {
        setNeedsTap(true);
      });
    } else {
      fadeTo(key, audio, MAX_VOLUME, 2000);
    }

    // Ikut unlock track piano mumpung ada user gesture
    unlockMain();
  }, [fadeTo, unlockMain]);

  // Transisi mulus ke lagu piano (dipanggil saat masuk layar Hadiah)
  const switchToMain = useCallback(() => {
    const intro = introRef.current;
    const main = mainRef.current;
    activeKeyRef.current = 'main';
    setAudioError(false);

    // Fade out lagu 8-bit
    if (intro && !intro.paused) {
      fadeTo('intro', intro, 0, 900, () => {
        intro.pause();
      });
    } else {
      cancelFade('intro');
      intro?.pause();
    }

    if (!main || userPausedRef.current) return;

    main.muted = false;
    setSafeVolume(main, 0);
    const p = main.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setNeedsTap(false);
        fadeTo('main', main, MAX_VOLUME, 2000);
      }).catch(() => {
        setNeedsTap(true);
      });
    } else {
      fadeTo('main', main, MAX_VOLUME, 2000);
    }
  }, [cancelFade, fadeTo]);

  // Pause sementara untuk deteksi mikrofon (fade out singkat lalu pause)
  const pause = useCallback(() => {
    const { key, audio } = getActivePair();
    if (!audio || audio.paused) return;
    fadeTo(key, audio, 0, 450, () => {
      audio.pause();
    });
  }, [fadeTo]);

  // Resume setelah mikrofon selesai (jika tidak di-pause manual oleh Lia)
  const resume = useCallback(() => {
    if (userPausedRef.current) return;
    const { key, audio } = getActivePair();
    if (!audio) return;
    audio.muted = false;
    setSafeVolume(audio, 0);
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setNeedsTap(false);
        fadeTo(key, audio, MAX_VOLUME, 1000);
      }).catch(() => {
        setNeedsTap(true);
      });
    } else {
      fadeTo(key, audio, MAX_VOLUME, 1000);
    }
  }, [fadeTo]);

  // Toggle manual dari tombol MusicDock
  const toggle = useCallback(() => {
    const { key, audio } = getActivePair();
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      setNeedsTap(false);
      audio.muted = false;
      setSafeVolume(audio, 0);
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          fadeTo(key, audio, MAX_VOLUME, 800);
        }).catch(() => {
          setNeedsTap(true);
        });
      } else {
        fadeTo(key, audio, MAX_VOLUME, 800);
      }
    } else {
      userPausedRef.current = true;
      cancelFade(key);
      audio.pause();
    }
  }, [cancelFade, fadeTo]);

  return {
    play,
    pause,
    resume,
    toggle,
    unlockMain,
    switchToMain,
    isPlaying,
    audioError,
    needsTap,
  };
}
