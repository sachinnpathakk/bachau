import React, { useState, useEffect } from 'react';
import { AppData, TimeBlock } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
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
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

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
      <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
        <div className="flex items-center gap-2">
          <Timer className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
            Focus & Deep Work Stopwatch
          </h2>
        </div>
        <span className={`text-xs font-mono font-bold ${isLight ? 'text-emerald-700 bg-emerald-100 border border-emerald-300' : 'text-emerald-400 bg-emerald-500/10'} px-2 py-0.5 rounded-full`}>
          {totalHours} hrs clocked
        </span>
      </div>

      {/* Big Digital Clock */}
      <div className={`text-center my-4 py-3 ${isLight ? 'bg-neutral-100 border-neutral-300' : 'bg-black/40 border-white/5'} rounded-xl border shadow-inner`}>
        <div className={`text-4xl font-mono font-black tracking-widest ${theme.primaryText}`}>
          {formatTime(seconds)}
        </div>
        <p className={`text-[11px] font-mono ${theme.secondaryText} mt-1`}>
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
          className={`w-full ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-emerald-500`}
        />
        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TimeBlock['category'])}
            className={`flex-1 ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300' : 'bg-black/30 text-neutral-300 border-white/10'} border rounded-lg px-2.5 py-2 font-mono text-xs focus:outline-none cursor-pointer`}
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
            className={`px-3 py-2 rounded-lg font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              isActive ? 'bg-amber-500 text-black shadow-xs' : `${theme.accentBg} text-black shadow-xs`
            }`}
          >
            {isActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isActive ? 'Pause' : 'Start'}</span>
          </button>

          <button
            onClick={resetTimer}
            title="Reset"
            className={`p-2 rounded-lg ${isLight ? 'bg-neutral-200 hover:bg-neutral-300 text-neutral-700 border-neutral-300' : 'bg-black/30 hover:bg-black/50 border-white/10 text-neutral-400 hover:text-white'} border transition-colors cursor-pointer`}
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
          seconds >= 60 
            ? 'bg-emerald-500 text-black hover:bg-emerald-400 cursor-pointer shadow-xs' 
            : (isLight ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed' : 'bg-white/5 text-neutral-500 cursor-not-allowed')
        }`}
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Save Time Entry</span>
      </button>

      {/* Recent sessions */}
      <div className={`mt-3 pt-3 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
        <span className={`text-[10px] font-mono uppercase ${theme.secondaryText} font-bold block mb-1.5`}>
          Recent Focus Sessions
        </span>
        <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
          {data.timeBlocks.slice(0, 3).map((block) => (
            <div key={block.id} className={`flex items-center justify-between text-xs font-mono ${isLight ? 'text-neutral-800 bg-neutral-100 border border-neutral-200' : 'text-neutral-300 bg-black/20'} px-2.5 py-1.5 rounded-lg`}>
              <span className="truncate max-w-[160px] font-medium">{block.activity}</span>
              <span className={`${isLight ? 'text-emerald-700 font-bold' : 'text-amber-400 font-bold'}`}>{block.durationMinutes}m</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
