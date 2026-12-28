import { useState } from 'react';

export function useGameState() {
  const [tasksCompleted, setTasksCompleted] = useState({
    latte: false,
    rush: false,
    kartu: false,
    tuang: false,
  });

  const completeTask = (taskName) => {
    setTasksCompleted((prev) => ({
      ...prev,
      [taskName]: true,
    }));
  };

  const allTasksDone = Object.values(tasksCompleted).every(Boolean);

  const hearts = [
    tasksCompleted.latte,
    tasksCompleted.rush,
    tasksCompleted.kartu,
    tasksCompleted.tuang,
  ];

  return {
    tasksCompleted,
    completeTask,
    allTasksDone,
    hearts,
  };
}
