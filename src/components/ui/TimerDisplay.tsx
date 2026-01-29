import React, { useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Play, Pause, RotateCcw } from 'lucide-react';

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const TimerDisplay = () => {
  const timeLeft = useStore((state) => state.timer.timeLeft);
  const isRunning = useStore((state) => state.timer.isRunning);
  const mode = useStore((state) => state.timer.mode);
  const duration = useStore((state) => state.timer.duration);
  
  const setTimerTimeLeft = useStore((state) => state.setTimerTimeLeft);
  const setIsRunning = useStore((state) => state.setIsRunning);
  const incrementCompletedSessions = useStore((state) => state.incrementCompletedSessions);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimerTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Logic for session completion could go here (e.g., play sound, notify)
      if (mode === 'focus') {
          incrementCompletedSessions();
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, setTimerTimeLeft, setIsRunning, mode, incrementCompletedSessions]);

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    setTimerTimeLeft(duration);
  };

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-10 text-white pointer-events-none">
      {/* Timer Text */}
      <div className="text-[120px] font-thin tabular-nums tracking-tighter drop-shadow-lg select-none">
        {formatTime(timeLeft)}
      </div>
      
      {/* Mode Badge */}
      <div className="mb-8 px-4 py-1 rounded-full bg-white/10 backdrop-blur-md text-sm font-medium uppercase tracking-widest">
        {mode.replace('-', ' ')}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 pointer-events-auto">
        <button 
          onClick={toggleTimer}
          className="p-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md transition-all active:scale-95"
        >
          {isRunning ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" />}
        </button>
        
        <button 
          onClick={resetTimer}
          className="p-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md transition-all active:scale-95"
        >
          <RotateCcw size={32} />
        </button>
      </div>
    </div>
  );
};
