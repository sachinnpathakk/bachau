import React, { useState } from 'react';
import { AppData, GeniusIdea } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { Lightbulb, Plus, Trash2, Tag } from 'lucide-react';

interface GeniusVaultProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const GeniusVault: React.FC<GeniusVaultProps> = ({ data, setData }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const [isAdding, setIsAdding] = useState(false);
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const newIdea: GeniusIdea = {
      id: 'idea-' + Date.now(),
      title: title.trim(),
      body: body.trim(),
      period,
      createdAt: Date.now(),
      tags: tags.length > 0 ? tags : ['Genius']
    };

    if (data.soundEnabled) sounds.playKeyClick();

    setData(prev => ({
      ...prev,
      ideas: [newIdea, ...prev.ideas]
    }));

    setTitle('');
    setBody('');
    setTagInput('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (data.soundEnabled) sounds.playKeyClick();
    setData(prev => ({
      ...prev,
      ideas: prev.ideas.filter(i => i.id !== id)
    }));
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-4`}>
        <div className="flex items-center gap-2">
          <Lightbulb className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
            The Genius Vault (Ideas of the Week/Month)
          </h2>
        </div>
        <button
          onClick={() => {
            setIsAdding(!isAdding);
            if (data.soundEnabled) sounds.playKeyClick();
          }}
          className={`${theme.accentBg} text-black font-mono font-bold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 hover:opacity-90 cursor-pointer`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Idea</span>
        </button>
      </div>

      {/* Add Form */}
      {isAdding && (
        <form onSubmit={handleAdd} className={`${isLight ? 'bg-neutral-100 border-neutral-300' : 'bg-black/30 border-white/10'} p-3.5 rounded-xl border mb-4 space-y-2.5`}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Idea headline (e.g. Minimalist Keyboard Audio Extension)..."
            className={`w-full ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-emerald-500`}
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Key concept, angle, execution blueprint..."
            rows={2}
            className={`w-full ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-emerald-500`}
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Tags (comma separated, e.g. Frontend, SaaS)"
              className={`flex-1 ${isLight ? 'bg-white text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-1.5 font-mono text-xs focus:outline-none`}
            />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'week' | 'month')}
              className={`${isLight ? 'bg-white text-neutral-900 border-neutral-300' : 'bg-black/40 text-neutral-300 border-white/10'} border rounded-lg px-2.5 py-1.5 font-mono text-xs focus:outline-none cursor-pointer`}
            >
              <option value="week">Idea for Week</option>
              <option value="month">Idea for Month</option>
            </select>
            <button
              type="submit"
              className="bg-emerald-500 text-black font-mono font-bold text-xs px-4 py-1.5 rounded-lg hover:bg-emerald-400 cursor-pointer"
            >
              Save Idea
            </button>
          </div>
        </form>
      )}

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
        {data.ideas.length === 0 ? (
          <p className={`col-span-2 text-center py-8 ${theme.secondaryText} font-mono text-xs`}>
            No genius ideas captured yet. Hit "+ New Idea" to store your breakthrough thoughts!
          </p>
        ) : (
          data.ideas.map((idea) => (
            <div
              key={idea.id}
              className={`${isLight ? 'bg-neutral-50 border-neutral-200 hover:border-emerald-500/60 shadow-xs' : 'bg-black/25 border-white/10 hover:border-amber-400/30'} border rounded-xl p-3.5 flex flex-col justify-between transition-all group`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className={`font-mono text-xs font-bold ${isLight ? 'text-neutral-900 group-hover:text-emerald-600' : 'text-white group-hover:text-amber-300'} transition-colors`}>
                    {idea.title}
                  </h3>
                  <button
                    onClick={() => handleDelete(idea.id)}
                    className="opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-rose-500 p-0.5 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                {idea.body && (
                  <p className={`font-mono text-[11px] ${theme.secondaryText} leading-relaxed line-clamp-3`}>
                    {idea.body}
                  </p>
                )}
              </div>

              <div className={`flex items-center justify-between gap-2 mt-3 pt-2 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
                <div className="flex items-center gap-1 flex-wrap">
                  {idea.tags.map((t, idx) => (
                    <span key={idx} className={`text-[9px] font-mono ${isLight ? 'bg-neutral-200/80 text-neutral-800 border-neutral-300' : 'bg-white/5 text-neutral-300 border-white/5'} px-1.5 py-0.5 rounded border`}>
                      #{t}
                    </span>
                  ))}
                </div>
                <span className={`text-[9px] font-mono ${isLight ? 'text-emerald-700 font-bold' : 'text-amber-400/80'} uppercase`}>
                  {idea.period}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
