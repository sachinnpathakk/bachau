import React, { useState } from 'react';
import { AppData, Milestone } from '../types';
import { THEMES } from '../utils/themes';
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
  const theme = THEMES[data.theme];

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
        <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
          <div className="flex items-center gap-2">
            <Target className={`w-4 h-4 ${theme.accentText}`} />
            <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              Weekly & Monthly Goals
            </h2>
          </div>

          {/* Tab Switcher */}
          <div className="flex rounded-lg bg-black/40 p-1 border border-white/5 text-[11px] font-mono">
            <button
              onClick={() => {
                setTab('week');
                if (data.soundEnabled) sounds.playKeyClick();
              }}
              className={`px-2.5 py-1 rounded-md transition-all ${
                tab === 'week' ? `${theme.accentBg} text-black font-bold` : 'text-neutral-400 hover:text-white'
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
                tab === 'month' ? `${theme.accentBg} text-black font-bold` : 'text-neutral-400 hover:text-white'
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
            className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 font-mono text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
          />
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="Deadline"
            className="w-24 bg-black/30 border border-white/10 rounded-lg px-2.5 py-2 font-mono text-xs text-white placeholder-neutral-500 focus:outline-none"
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
            <p className="text-center py-6 text-neutral-500 font-mono text-xs">
              No milestones set for this {tab}. Set 2-3 essential targets!
            </p>
          ) : (
            currentList.map((m) => (
              <div
                key={m.id}
                onClick={() => handleToggle(m.id)}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer group ${
                  m.completed ? 'bg-black/10 border-white/5 opacity-60' : 'bg-black/30 border-white/10 hover:border-amber-400/40'
                }`}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0 mr-2">
                  <button type="button" className="flex-shrink-0 text-neutral-400">
                    {m.completed ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4" />}
                  </button>
                  <span className={`text-xs font-mono truncate ${m.completed ? 'line-through text-neutral-500' : 'text-neutral-200'}`}>
                    {m.text}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {m.deadline && (
                    <span className="text-[10px] font-mono text-neutral-400 bg-white/5 px-2 py-0.5 rounded">
                      {m.deadline}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(m.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-neutral-500 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-white/5 mt-3 flex items-center justify-between text-[11px] font-mono text-neutral-400">
        <span>Completion: {completedCount}/{currentList.length}</span>
        <span className="text-emerald-400 font-bold">
          {currentList.length > 0 ? Math.round((completedCount / currentList.length) * 100) : 0}%
        </span>
      </div>
    </div>
  );
};
