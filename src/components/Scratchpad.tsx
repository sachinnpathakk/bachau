import React, { useState } from 'react';
import { AppData } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { FileText, Copy, Check } from 'lucide-react';

interface ScratchpadProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const Scratchpad: React.FC<ScratchpadProps> = ({ data, setData }) => {
  const [copied, setCopied] = useState(false);
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setData(prev => ({ ...prev, scratchpad: val }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(data.scratchpad);
    setCopied(true);
    if (data.soundEnabled) sounds.playKeyClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const wordCount = data.scratchpad.trim() ? data.scratchpad.trim().split(/\s+/).length : 0;
  const charCount = data.scratchpad.length;

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
          <div className="flex items-center gap-2">
            <FileText className={`w-4 h-4 ${theme.accentText}`} />
            <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
              Zen Scratchpad & Markdown Journal
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-[11px] font-mono ${theme.secondaryText}`}>
              {wordCount} words • {charCount} chars
            </span>
            <button
              onClick={handleCopy}
              className={`p-1 rounded ${isLight ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600' : 'bg-black/30 hover:bg-black/50 text-neutral-400 hover:text-white'} transition-colors cursor-pointer`}
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <textarea
          value={data.scratchpad}
          onChange={handleChange}
          rows={8}
          placeholder="Jot down quick thoughts, lecture notes, copy ideas, formulas, or reminders..."
          className={`w-full ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-neutral-200 border-white/10 placeholder-neutral-500'} border rounded-xl p-3 font-mono text-xs focus:outline-none focus:border-emerald-500 resize-none leading-relaxed`}
        />
      </div>

      <div className={`pt-2 text-[10px] font-mono ${theme.secondaryText} flex items-center justify-between`}>
        <span>Persistent client-side auto-save enabled</span>
        <span>Obsidian-compatible text</span>
      </div>
    </div>
  );
};
