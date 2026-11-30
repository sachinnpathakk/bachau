import React, { useState } from 'react';
import { AppData, BlockItem } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { ShieldX, Plus, Trash2, ArrowRight } from 'lucide-react';

interface BlocklistSectionProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const BlocklistSection: React.FC<BlocklistSectionProps> = ({ data, setData }) => {
  const [badHabit, setBadHabit] = useState('');
  const [trigger, setTrigger] = useState('');
  const [replacement, setReplacement] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badHabit.trim()) return;

    const newBlock: BlockItem = {
      id: 'block-' + Date.now(),
      badHabit: badHabit.trim(),
      trigger: trigger.trim() || 'Unconscious impulse',
      replacementAction: replacement.trim() || 'Stop, breathe, return to task checklist',
      isActive: true
    };

    if (data.soundEnabled) sounds.playKeyClick();

    setData(prev => ({
      ...prev,
      blocklist: [newBlock, ...prev.blocklist]
    }));

    setBadHabit('');
    setTrigger('');
    setReplacement('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (data.soundEnabled) sounds.playKeyClick();
    setData(prev => ({
      ...prev,
      blocklist: prev.blocklist.filter(b => b.id !== id)
    }));
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
          <div className="flex items-center gap-2">
            <ShieldX className="w-4 h-4 text-rose-500" />
            <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
              Anti-Distraction Shield
            </h2>
          </div>
          <button
            onClick={() => {
              setIsAdding(!isAdding);
              if (data.soundEnabled) sounds.playKeyClick();
            }}
            className="text-[11px] font-mono text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer font-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Guardrail</span>
          </button>
        </div>

        {/* Add Block Form */}
        {isAdding && (
          <form onSubmit={handleAdd} className={`${isLight ? 'bg-neutral-100 border-neutral-300' : 'bg-black/30 border-white/10'} p-3 rounded-xl border mb-3 space-y-2`}>
            <input
              type="text"
              value={badHabit}
              onChange={(e) => setBadHabit(e.target.value)}
              placeholder="What must be blocked? (e.g. YouTube shorts, unnecessary snacks)..."
              className={`w-full ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-rose-400`}
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                placeholder="Trigger (e.g. Afternoon slump)"
                className={`flex-1 ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-2.5 py-1.5 font-mono text-xs focus:outline-none`}
              />
              <input
                type="text"
                value={replacement}
                onChange={(e) => setReplacement(e.target.value)}
                placeholder="Replacement action"
                className={`flex-1 ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-2.5 py-1.5 font-mono text-xs focus:outline-none`}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-rose-500 text-white font-mono font-bold text-xs py-1.5 rounded-lg hover:bg-rose-600 cursor-pointer shadow-xs"
            >
              Enforce Block
            </button>
          </form>
        )}

        {/* Blocklist cards */}
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
          {data.blocklist.length === 0 ? (
            <p className={`text-center py-6 ${theme.secondaryText} font-mono text-xs`}>
              No distractions currently blocked. Add what ruins your focus!
            </p>
          ) : (
            data.blocklist.map((item) => (
              <div
                key={item.id}
                className={`${isLight ? 'bg-neutral-50 border-rose-400/40 shadow-xs' : 'bg-black/30 border-rose-500/20'} border rounded-xl p-3 flex items-start justify-between gap-3 group`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    <span className={`font-mono text-xs font-bold ${isLight ? 'text-rose-700' : 'text-rose-200'}`}>
                      DO NOT: {item.badHabit}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono pl-3">
                    <span className={`${isLight ? 'text-neutral-500' : 'text-neutral-500'}`}>{item.trigger}</span>
                    <ArrowRight className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                    <span className={`${isLight ? 'text-emerald-700' : 'text-emerald-300'} font-medium`}>{item.replacementAction}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 text-neutral-400 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className={`pt-3 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} mt-3 text-[11px] font-mono ${theme.secondaryText}`}>
        Execution principle: "Elimination precedes acceleration."
      </div>
    </div>
  );
};
