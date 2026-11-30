import React, { useState, useEffect } from 'react';
import { AppData, TimeBlock } from '../types';
import { THEMES } from '../utils/themes';
import { sounds } from '../utils/audio';
import { Timer, Play, Pause, RotateCcw, Plus, Clock } from 'lucide-react';

interface FocusTimeTrackerProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const FocusTimeTracker: React.FC<FocusTimeTrackerProps> = ({ data, setData }) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [activityName, setActivityName] = useState('');
  const [category, setCategory] = useState<TimeBlock['category']>('CSIT Study');
  const theme = THEMES[data.theme];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  const toggleTimer = () => {
    setIsActive(!isActive);
    if (data.soundEnabled) sounds.playKeyClick();
  };

  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
    if (data.soundEnabled) sounds.playKeyClick();
  };

  const handleLogSession = () => {
    if (seconds < 60) {
      alert('Track at least 1 minute before logging.');
      return;
    }
    const mins = Math.round(seconds / 60);
    const newBlock: TimeBlock = {
      id: 'time-' + Date.now(),
      activity: activityName.trim() || `${category} Session`,
      durationMinutes: mins,
      category,
      timestamp: Date.now()
    };

    setData(prev => ({
      ...prev,
      timeBlocks: [newBlock, ...prev.timeBlocks]
    }));

    if (data.soundEnabled) sounds.playSuccessChime();
    setSeconds(0);
    setIsActive(false);
    setActivityName('');
  };

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Total hours logged today
  const totalMinutes = data.timeBlocks.reduce((sum, b) => sum + b.durationMinutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
        <div className="flex items-center gap-2">
          <Timer className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
            Focus & Deep Work Stopwatch
          </h2>
        </div>
        <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
          {totalHours} hrs clocked
        </span>
      </div>

      {/* Big Digital Clock */}
      <div className="text-center my-4 py-3 bg-black/40 rounded-xl border border-white/5">
        <div className="text-4xl font-mono font-black tracking-widest text-white">
          {formatTime(seconds)}
        </div>
        <p className="text-[11px] font-mono text-neutral-400 mt-1">
          {isActive ? '⚡ Deep focus session in progress' : 'Ready to start timing'}
        </p>
      </div>

      {/* Activity Name & Category */}
      <div className="space-y-2 mb-3">
        <input
          type="text"
          value={activityName}
          onChange={(e) => setActivityName(e.target.value)}
          placeholder="Activity label (e.g. Physics past papers, Landing page build)..."
          className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 font-mono text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
        />
        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TimeBlock['category'])}
            className="flex-1 bg-black/30 border border-white/10 rounded-lg px-2.5 py-2 font-mono text-xs text-neutral-300 focus:outline-none focus:border-amber-400"
          >
            <option value="CSIT Study">📚 CSIT Study (TU)</option>
            <option value="Frontend Dev">💻 Frontend Dev</option>
            <option value="Direct Response">✍️ Direct Response Copy</option>
            <option value="Deep Work">🧠 Deep Work</option>
            <option value="Exercise">🏃 Exercise</option>
          </select>

          {/* Action buttons */}
          <button
            onClick={toggleTimer}
            className={`px-3 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-1.5 transition-all ${
              isActive ? 'bg-amber-500 text-black' : `${theme.accentBg} text-black`
            } cursor-pointer`}
          >
            {isActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isActive ? 'Pause' : 'Start'}</span>
          </button>

          <button
            onClick={resetTimer}
            title="Reset"
            className="p-2 rounded-lg bg-black/30 hover:bg-black/50 border border-white/10 text-neutral-400 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Log button */}
      <button
        onClick={handleLogSession}
        disabled={seconds < 60}
        className={`w-full py-2 rounded-lg font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
          seconds >= 60 ? 'bg-emerald-500 text-black hover:bg-emerald-400 cursor-pointer' : 'bg-white/5 text-neutral-500 cursor-not-allowed'
        }`}
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Save Time Entry</span>
      </button>

      {/* Recent sessions */}
      <div className="mt-3 pt-3 border-t border-white/5">
        <span className="text-[10px] font-mono uppercase text-neutral-500 font-bold block mb-1.5">
          Recent Focus Sessions
        </span>
        <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
          {data.timeBlocks.slice(0, 3).map((block) => (
            <div key={block.id} className="flex items-center justify-between text-xs font-mono text-neutral-300 bg-black/20 px-2 py-1.5 rounded">
              <span className="truncate max-w-[160px]">{block.activity}</span>
              <span className="text-amber-400 font-bold">{block.durationMinutes}m</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
