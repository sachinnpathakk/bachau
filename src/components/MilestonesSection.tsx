import React, { useState } from 'react';
import { AppData, Milestone } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { Target, Flag, Plus, CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface MilestonesSectionProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({ data, setData }) => {
  const [tab, setTab] = useState<'week' | 'month'>('week');
  const [newText, setNewText] = useState('');
  const [deadline, setDeadline] = useState('');
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleToggle = (id: string) => {
    setData(prev => ({
      ...prev,
      milestones: prev.milestones.map(m => {
        if (m.id === id) {
          const nextState = !m.completed;
          if (prev.soundEnabled) {
            nextState ? sounds.playSuccessChime() : sounds.playKeyClick();
          }
          return { ...m, completed: nextState };
        }
        return m;
      })
    }));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newMilestone: Milestone = {
      id: 'mile-' + Date.now(),
      text: newText.trim(),
      period: tab,
      completed: false,
      deadline: deadline.trim() || (tab === 'week' ? 'End of Week' : 'End of Month')
    };

    if (data.soundEnabled) sounds.playKeyClick();

    setData(prev => ({
      ...prev,
      milestones: [newMilestone, ...prev.milestones]
    }));

    setNewText('');
    setDeadline('');
  };

  const handleDelete = (id: string) => {
    if (data.soundEnabled) sounds.playKeyClick();
    setData(prev => ({
      ...prev,
      milestones: prev.milestones.filter(m => m.id !== id)
    }));
  };

  const currentList = data.milestones.filter(m => m.period === tab);
  const completedCount = currentList.filter(m => m.completed).length;

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
          <div className="flex items-center gap-2">
            <Target className={`w-4 h-4 ${theme.accentText}`} />
            <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
              Weekly & Monthly Goals
            </h2>
          </div>

          {/* Tab Switcher */}
          <div className={`flex rounded-lg ${isLight ? 'bg-neutral-100 border-neutral-300' : 'bg-black/40 border-white/5'} p-1 border text-[11px] font-mono`}>
            <button
              onClick={() => {
                setTab('week');
                if (data.soundEnabled) sounds.playKeyClick();
              }}
              className={`px-2.5 py-1 rounded-md transition-all ${
                tab === 'week' 
                  ? `${theme.accentBg} text-black font-bold shadow-xs` 
                  : (isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white')
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => {
                setTab('month');
                if (data.soundEnabled) sounds.playKeyClick();
              }}
              className={`px-2.5 py-1 rounded-md transition-all ${
                tab === 'month' 
                  ? `${theme.accentBg} text-black font-bold shadow-xs` 
                  : (isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white')
              }`}
            >
              This Month
            </button>
          </div>
        </div>

        {/* Add Milestone Form */}
        <form onSubmit={handleAdd} className="flex gap-2 mb-3">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder={`Commitment for this ${tab}...`}
            className={`flex-1 ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-emerald-500`}
          />
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="Deadline"
            className={`w-24 ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-2.5 py-2 font-mono text-xs focus:outline-none`}
          />
          <button
            type="submit"
            className={`${theme.accentBg} text-black font-mono font-bold text-xs px-3 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center cursor-pointer`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Milestone List */}
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {currentList.length === 0 ? (
            <p className={`text-center py-6 ${theme.secondaryText} font-mono text-xs`}>
              No milestones set for this {tab}. Set 2-3 essential targets!
            </p>
          ) : (
            currentList.map((m) => (
              <div
                key={m.id}
                onClick={() => handleToggle(m.id)}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer group ${
                  m.completed 
                    ? (isLight ? 'bg-neutral-100/60 border-neutral-200 opacity-60' : 'bg-black/10 border-white/5 opacity-60')
                    : (isLight ? 'bg-neutral-50 border-neutral-200 hover:border-emerald-500/60 shadow-xs' : 'bg-black/30 border-white/10 hover:border-amber-400/40')
                }`}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0 mr-2">
                  <button type="button" className="flex-shrink-0 text-neutral-400">
                    {m.completed ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4" />}
                  </button>
                  <span className={`text-xs font-mono truncate ${m.completed ? 'line-through text-neutral-400' : (isLight ? 'text-neutral-900 font-medium' : 'text-neutral-200')}`}>
                    {m.text}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {m.deadline && (
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${isLight ? 'text-neutral-700 bg-neutral-200/80 border border-neutral-300' : 'text-neutral-400 bg-white/5'}`}>
                      {m.deadline}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(m.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 text-neutral-400 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className={`pt-3 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} mt-3 flex items-center justify-between text-[11px] font-mono ${theme.secondaryText}`}>
        <span>Completion: {completedCount}/{currentList.length}</span>
        <span className="text-emerald-500 font-bold">
          {currentList.length > 0 ? Math.round((completedCount / currentList.length) * 100) : 0}%
        </span>
      </div>
    </div>
  );
};
