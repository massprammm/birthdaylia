import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import HUD from '../components/HUD';
import Toast from '../components/Toast';
import Lia from '../art/Lia';
import PixelSprite from '../art/PixelSprite';
import { CARD_BACK, CUP, MILK, PAPER } from '../art/sprites';
import { CafeInteriorSvg, CheckBadgeSvg } from '../art/Vectors';
import { ConfettiBurst, SlideItem, SPRING_BOUNCY } from '../art/MotionPrimitives';
import './MapScreen.css';

const STATIONS = [
  {
    id: 'latte',
    name: 'Latte Art',
    sprite: CUP,
    scale: 3.1,
    posClass: 'st-tl',
    walkOffset: { x: -72, y: -44 },
    facing: -1,
  },
  {
    id: 'rush',
    name: 'Barista Rush',
    sprite: PAPER,
    scale: 2.9,
    posClass: 'st-tr',
    walkOffset: { x: 74, y: -44 },
    facing: 1,
  },
  {
    id: 'kartu',
    name: 'Kartu Kenangan',
    sprite: CARD_BACK,
    scale: 2.8,
    posClass: 'st-bl',
    walkOffset: { x: -72, y: 66 },
    facing: -1,
  },
  {
    id: 'tuang',
    name: 'Tuang Pas',
    sprite: MILK,
    scale: 3,
    posClass: 'st-br',
    walkOffset: { x: 74, y: 66 },
    facing: 1,
  },
];

export default function MapScreen({
  hearts,
  tasksCompleted,
  lastCompleted,
  onSelectTask,
  allTasksDone,
}) {
  const [walkingTo, setWalkingTo] = useState(null);
  const [liaOffset, setLiaOffset] = useState({ x: 0, y: 0 });
  const [facing, setFacing] = useState(1);
  const [pokeToast, setPokeToast] = useState('');
  const [celebrating, setCelebrating] = useState(Boolean(lastCompleted));

  const pokeTimesRef = useRef([]);
  const walkTimerRef = useRef(null);

  useEffect(() => {
    if (!lastCompleted) return undefined;
    setCelebrating(true);
    const t = setTimeout(() => setCelebrating(false), 1200);
    return () => clearTimeout(t);
  }, [lastCompleted]);

  useEffect(() => {
    if (!allTasksDone) return undefined;
    const timer = setTimeout(() => {
      onSelectTask('tiup-lilin');
    }, 1300);
    return () => clearTimeout(timer);
  }, [allTasksDone, onSelectTask]);

  useEffect(() => () => clearTimeout(walkTimerRef.current), []);

  const handleStationClick = (station) => {
    if (walkingTo || allTasksDone || tasksCompleted?.[station.id]) return;
    setWalkingTo(station.id);
    setFacing(station.facing);
    setLiaOffset(station.walkOffset);

    walkTimerRef.current = setTimeout(() => {
      onSelectTask(station.id);
    }, 460);
  };

  // Easter egg T24: tap Lia 3x cepat
  const handlePokeLia = () => {
    if (walkingTo) return;
    const now = Date.now();
    pokeTimesRef.current = [...pokeTimesRef.current.filter((t) => now - t < 1200), now];
    if (pokeTimesRef.current.length >= 3) {
      pokeTimesRef.current = [];
      setCelebrating(true);
      setPokeToast('Ehehe, ketauan deh suka poke-poke 😆');
      setTimeout(() => setCelebrating(false), 1100);
    }
  };

  const remaining = hearts.filter((h) => !h).length;
  const liaPose = walkingTo ? 'walk' : celebrating || allTasksDone ? 'cheer' : 'idle';

  return (
    <div className="map-screen screen">
      <SlideItem from="top" className="map-header">
        <div className="map-sign">Kedai Lia</div>
        <HUD hearts={hearts} />
      </SlideItem>

      <div className="map-stage">
        <CafeInteriorSvg className="map-backdrop" />

        {/* 4 Stasiun Tugas di dalam interior kedai */}
        {STATIONS.map((station, idx) => {
          const done = Boolean(tasksCompleted?.[station.id]);
          const isTarget = walkingTo === station.id;

          return (
            <motion.button
              key={station.id}
              type="button"
              className={`map-station ${station.posClass} ${done ? 'is-done' : ''} ${isTarget ? 'is-target' : ''}`}
              onClick={() => handleStationClick(station)}
              disabled={done || Boolean(walkingTo)}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...SPRING_BOUNCY, delay: 0.08 + idx * 0.07 }}
              whileTap={done ? undefined : { scale: 0.93 }}
              aria-label={`${station.name}${done ? ', selesai' : ''}`}
            >
              <span className="station-sprite">
                <PixelSprite rows={station.sprite} scale={station.scale} />
              </span>
              <span className="station-label">{station.name}</span>
              {done && (
                <motion.span
                  className="station-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={SPRING_BOUNCY}
                >
                  <CheckBadgeSvg size={22} />
                </motion.span>
              )}
            </motion.button>
          );
        })}

        {/* Karakter Lia di tengah kedai (bisa jalan ke stasiun) */}
        <motion.button
          type="button"
          className="map-lia-btn"
          onClick={handlePokeLia}
          animate={{ x: liaOffset.x, y: liaOffset.y }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Lia, barista Kedai Lia"
        >
          <Lia pose={liaPose} facing={facing} scale={3} />
          <span className="lia-nametag">Lia</span>
        </motion.button>

        <ConfettiBurst active={celebrating || allTasksDone} />
      </div>

      <SlideItem from="bottom" delay={0.18} className="map-status-bar">
        {allTasksDone
          ? 'Semua tugas beres! Waktunya tiup lilin...'
          : remaining === 4
            ? 'Ketuk stasiun di kedai untuk mulai bantu Lia.'
            : `Mantap! Sisa ${remaining} tugas lagi sebelum tiup lilin.`}
      </SlideItem>

      <Toast message={pokeToast} onClose={() => setPokeToast('')} duration={2600} />
    </div>
  );
}
