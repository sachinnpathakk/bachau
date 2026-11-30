import React, { useState } from 'react';
import { AppData, ProudMoment } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { Trophy, Plus, Trash2, Heart } from 'lucide-react';

interface ProudMomentsSectionProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const ProudMomentsSection: React.FC<ProudMomentsSectionProps> = ({ data, setData }) => {
  const [text, setText] = useState('');
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;
  const today = getDualDate();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newMoment: ProudMoment = {
      id: 'proud-' + Date.now(),
      text: text.trim(),
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr,
      createdAt: Date.now()
    };

    if (data.soundEnabled) sounds.playSuccessChime();

    setData(prev => ({
      ...prev,
      proudMoments: [newMoment, ...prev.proudMoments]
    }));

    setText('');
  };

  const handleDelete = (id: string) => {
    if (data.soundEnabled) sounds.playKeyClick();
    setData(prev => ({
      ...prev,
      proudMoments: prev.proudMoments.filter(p => p.id !== id)
    }));
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
              Daily Victory Log (Proud Moments)
            </h2>
          </div>
          <span className={`text-xs font-mono ${isLight ? 'text-amber-700 font-bold' : 'text-amber-400 font-bold'} flex items-center gap-1`}>
            <Heart className="w-3.5 h-3.5 fill-amber-400/20" /> {data.proudMoments.length} logged
          </span>
        </div>

        {/* Input form */}
        <form onSubmit={handleAdd} className="flex gap-2 mb-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What made you proud today? (e.g. Under budget, coded 3hrs)..."
            className={`flex-1 ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-amber-400`}
          />
          <button
            type="submit"
            className="bg-amber-400 text-black font-mono font-bold text-xs px-3.5 py-2 rounded-lg hover:bg-amber-300 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* List of proud moments */}
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {data.proudMoments.length === 0 ? (
            <p className={`text-center py-6 ${theme.secondaryText} font-mono text-xs`}>
              No entries yet. Acknowledge at least one win every single day!
            </p>
          ) : (
            data.proudMoments.map((moment) => (
              <div
                key={moment.id}
                className={`${isLight ? 'bg-neutral-50 border-neutral-200 hover:border-amber-400/60 shadow-xs' : 'bg-black/25 border-white/5 hover:border-amber-400/30'} border rounded-xl p-3 flex items-start justify-between gap-3 group transition-all`}
              >
                <div>
                  <p className={`font-mono text-xs ${isLight ? 'text-neutral-900 font-medium' : 'text-neutral-200'} leading-relaxed`}>
                    "{moment.text}"
                  </p>
                  <div className={`flex items-center gap-2 mt-1.5 text-[10px] font-mono ${theme.secondaryText}`}>
                    <span>{moment.dateStr}</span>
                    <span>•</span>
                    <span className={`${isLight ? 'text-amber-700 font-semibold' : 'text-amber-400/80'}`}>{moment.nepaliDateStr}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(moment.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 text-neutral-400 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className={`pt-3 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} mt-3 text-[11px] font-mono ${theme.secondaryText}`}>
        "Confidence is the memory of prior wins."
      </div>
    </div>
  );
};
