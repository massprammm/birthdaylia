import { useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { useAudio } from './hooks/useAudio';
import { useGameState } from './hooks/useGameState';
import { ScreenStage } from './art/MotionPrimitives';
import MusicDock from './components/MusicDock';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import MapScreen from './screens/MapScreen';
import TaskLatteScreen from './screens/TaskLatteScreen';
import TaskRushScreen from './screens/TaskRushScreen';
import TaskKartuScreen from './screens/TaskKartuScreen';
import TaskTuangScreen from './screens/TaskTuangScreen';
import TiupLilinScreen from './screens/TiupLilinScreen';
import HadiahScreen from './screens/HadiahScreen';
import EndingScreen from './screens/EndingScreen';

const SCREENS = {
  SPLASH: 'splash',
  LOGIN: 'login',
  MAP: 'map',
  TASK_LATTE: 'latte',
  TASK_RUSH: 'rush',
  TASK_KARTU: 'kartu',
  TASK_TUANG: 'tuang',
  TIUP_LILIN: 'tiup-lilin',
  HADIAH: 'hadiah',
  ENDING: 'ending',
};

const TASK_SCREENS = [
  { id: SCREENS.TASK_LATTE, Component: TaskLatteScreen },
  { id: SCREENS.TASK_RUSH, Component: TaskRushScreen },
  { id: SCREENS.TASK_KARTU, Component: TaskKartuScreen },
  { id: SCREENS.TASK_TUANG, Component: TaskTuangScreen },
];

const AUDIO_TRACKS = {
  intro: '/audio/Happy-Birthday-(8-Bit).mp3',
  main: '/audio/Main-Happy-Birthday.mp3',
};

function App() {
  const [nav, setNav] = useState({ screen: SCREENS.SPLASH, dir: 1 });
  const [lastCompleted, setLastCompleted] = useState(null);
  const { tasksCompleted, completeTask, allTasksDone, hearts } = useGameState();
  const {
    play,
    pause,
    resume,
    toggle,
    unlockMain,
    switchToMain,
    isPlaying,
    audioError,
    needsTap,
  } = useAudio(AUDIO_TRACKS);

  const goTo = useCallback((nextScreen, dir = 1) => {
    setNav({ screen: nextScreen, dir });
  }, []);

  const handleSplashStart = useCallback(() => {
    // WAJIB iPhone Safari: audio.play() dipanggil LANGSUNG di tap handler sebelum await/timeout
    play();
    goTo(SCREENS.LOGIN, 1);
  }, [play, goTo]);

  const handleLoginSuccess = useCallback(() => {
    goTo(SCREENS.MAP, 1);
  }, [goTo]);

  const handleSelectTask = useCallback(
    (taskId) => {
      setLastCompleted(null);
      if (taskId === 'tiup-lilin') {
        goTo(SCREENS.TIUP_LILIN, 1);
      } else if (TASK_SCREENS.some((t) => t.id === taskId)) {
        goTo(taskId, 1);
      }
    },
    [goTo]
  );

  const handleTaskComplete = useCallback(
    (taskName) => {
      completeTask(taskName);
      setLastCompleted(taskName);
      goTo(SCREENS.MAP, -1);
    },
    [completeTask, goTo]
  );

  const handleTaskBack = useCallback(() => {
    setLastCompleted(null);
    goTo(SCREENS.MAP, -1);
  }, [goTo]);

  const handleTiupLilinComplete = useCallback(() => {
    switchToMain();
    goTo(SCREENS.HADIAH, 1);
  }, [switchToMain, goTo]);

  const handleHadiahComplete = useCallback(() => {
    goTo(SCREENS.ENDING, 1);
  }, [goTo]);

  const handleBackToHadiah = useCallback(() => {
    goTo(SCREENS.HADIAH, -1);
  }, [goTo]);

  const activeTask = TASK_SCREENS.find((t) => t.id === nav.screen);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <AnimatePresence mode="wait" custom={nav.dir}>
          {nav.screen === SCREENS.SPLASH && (
            <ScreenStage key={SCREENS.SPLASH} direction={nav.dir}>
              <SplashScreen onStart={handleSplashStart} />
            </ScreenStage>
          )}

          {nav.screen === SCREENS.LOGIN && (
            <ScreenStage key={SCREENS.LOGIN} direction={nav.dir}>
              <LoginScreen onSuccess={handleLoginSuccess} />
            </ScreenStage>
          )}

          {nav.screen === SCREENS.MAP && (
            <ScreenStage key={SCREENS.MAP} direction={nav.dir}>
              <MapScreen
                hearts={hearts}
                tasksCompleted={tasksCompleted}
                lastCompleted={lastCompleted}
                onSelectTask={handleSelectTask}
                allTasksDone={allTasksDone}
              />
            </ScreenStage>
          )}

          {activeTask && (
            <ScreenStage key={activeTask.id} direction={nav.dir}>
              <activeTask.Component
                onComplete={() => handleTaskComplete(activeTask.id)}
                onBack={handleTaskBack}
              />
            </ScreenStage>
          )}

          {nav.screen === SCREENS.TIUP_LILIN && (
            <ScreenStage key={SCREENS.TIUP_LILIN} direction={nav.dir}>
              <TiupLilinScreen
                onComplete={handleTiupLilinComplete}
                pauseMusic={pause}
                resumeMusic={resume}
                onPrepareNextTrack={unlockMain}
              />
            </ScreenStage>
          )}

          {nav.screen === SCREENS.HADIAH && (
            <ScreenStage key={SCREENS.HADIAH} direction={nav.dir}>
              <HadiahScreen onComplete={handleHadiahComplete} />
            </ScreenStage>
          )}

          {nav.screen === SCREENS.ENDING && (
            <ScreenStage key={SCREENS.ENDING} direction={nav.dir}>
              <EndingScreen onBackToHadiah={handleBackToHadiah} />
            </ScreenStage>
          )}
        </AnimatePresence>

        {/* Logo musik: mengintip di tepi kanan, kontrol keluar saat diketuk */}
        {nav.screen !== SCREENS.SPLASH && (
          <MusicDock
            isPlaying={isPlaying}
            audioError={audioError}
            needsTap={needsTap}
            onToggle={toggle}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
