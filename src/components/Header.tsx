import React, { useState, useEffect } from 'react';
import { ThemeType, AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { exportDataJSON, exportExpensesCSV } from '../utils/storage';
import { 
  Palette, 
  Volume2, 
  VolumeX, 
  Download, 
  Upload, 
  CheckCircle2, 
  Flame, 
  Calendar as CalendarIcon,
  Clock
} from 'lucide-react';

interface HeaderProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const Header: React.FC<HeaderProps> = ({ data, setData }) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const theme = THEMES[data.theme];
  const dualDate = getDualDate();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    setData(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
    if (!data.soundEnabled) sounds.playKeyClick();
  };

  const selectTheme = (newTheme: ThemeType) => {
    setData(prev => ({ ...prev, theme: newTheme }));
    if (data.soundEnabled) sounds.playKeyClick();
    setShowThemeMenu(false);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported && imported.expenses) {
          setData(imported);
          if (data.soundEnabled) sounds.playSuccessChime();
          alert('Data imported successfully!');
        }
      } catch {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <header className={`w-full border-b ${theme.borderClass} ${theme.cardBgClass} px-4 lg:px-8 py-3.5 transition-colors duration-200 sticky top-0 z-30 shadow-md`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Project Identity */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${theme.accentBg} text-black font-mono font-black text-lg shadow-sm`}>
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-mono font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
                  kharchapani <span className={`text-xs px-1.5 py-0.5 rounded font-mono border ${theme.accentBorder} ${theme.accentText}`}>eBU</span>
                </h1>
                <span className="text-[11px] font-mono text-neutral-400 bg-neutral-800/80 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Auto-Saved
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono">Zen Finance & Personal Command Center</p>
            </div>
          </div>

          {/* Quick Stats on Mobile */}
          <div className="md:hidden flex items-center gap-2 text-xs font-mono">
            <span className={theme.accentText}>{timeStr}</span>
          </div>
        </div>

        {/* Dual Date Engine (Nepali BS + English AD) */}
        <div className="flex items-center gap-2 sm:gap-4 px-3 py-1.5 rounded-lg bg-black/25 border border-white/5 font-mono text-xs text-neutral-300">
          <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>{dualDate.bsFormatted}</span>
            <span className="text-[10px] text-amber-500/80">({dualDate.nepaliDayName})</span>
          </div>
          <span className="text-neutral-600 hidden sm:inline">|</span>
          <div className="hidden sm:flex items-center gap-1.5 text-neutral-400">
            <span>{dualDate.adFormatted}</span>
            <span className="text-[10px] text-neutral-500">({dualDate.dayName})</span>
          </div>
          <span className="text-neutral-600 hidden lg:inline">|</span>
          <div className="hidden lg:flex items-center gap-1.5 text-emerald-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{timeStr}</span>
          </div>
        </div>

        {/* Theme, Audio, Backup Controls */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={data.soundEnabled ? 'Mechanical Sound On' : 'Sound Muted'}
            className="p-2 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 text-neutral-300 hover:text-white transition-all text-xs flex items-center gap-1 font-mono"
          >
            {data.soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-neutral-500" />}
          </button>

          {/* Theme Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowThemeMenu(!showThemeMenu);
                if (data.soundEnabled) sounds.playKeyClick();
              }}
              className="p-2 px-2.5 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 text-neutral-300 hover:text-white transition-all text-xs flex items-center gap-1.5 font-mono"
            >
              <Palette className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <span className="hidden sm:inline capitalize">{data.theme}</span>
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl bg-neutral-900 border border-neutral-700 shadow-2xl p-2 z-50">
                <div className="text-[11px] font-mono text-neutral-400 px-2 py-1 font-semibold border-b border-neutral-800 mb-1">
                  Monkeytype Themes
                </div>
                {Object.values(THEMES).map((th) => (
                  <button
                    key={th.id}
                    onClick={() => selectTheme(th.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors ${
                      data.theme === th.id ? `${th.accentBg} text-black font-bold` : 'text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    <span>{th.name}</span>
                    <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: th.id === 'serika' ? '#e2b714' : th.id === 'carbon' ? '#f66e0d' : th.id === 'dracula' ? '#bd93f9' : th.id === 'nord' ? '#88c0d0' : th.id === 'matrix' ? '#00ff66' : '#00f0ff' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Backup & Export */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                exportDataJSON(data);
                if (data.soundEnabled) sounds.playSuccessChime();
              }}
              title="Backup JSON"
              className="p-2 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 text-neutral-300 hover:text-white transition-all text-xs flex items-center gap-1 font-mono"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden xl:inline">JSON</span>
            </button>

            <button
              onClick={() => {
                exportExpensesCSV(data.expenses);
                if (data.soundEnabled) sounds.playSuccessChime();
              }}
              title="Export CSV"
              className="p-2 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 text-neutral-300 hover:text-white transition-all text-xs flex items-center gap-1 font-mono"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline">CSV</span>
            </button>

            <label
              title="Import Backup JSON"
              className="p-2 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 text-neutral-300 hover:text-white transition-all text-xs flex items-center gap-1 font-mono cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" />
              <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </header>
  );
};
