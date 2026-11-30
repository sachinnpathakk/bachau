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
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  LayoutDashboard,
  Receipt,
  Target,
  Lightbulb
} from 'lucide-react';

interface HeaderProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
  activeTab: 'dashboard' | 'ledger' | 'focus' | 'vault';
  setActiveTab: (tab: 'dashboard' | 'ledger' | 'focus' | 'vault') => void;
}

export const Header: React.FC<HeaderProps> = ({ data, setData, activeTab, setActiveTab }) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const theme = THEMES[data.theme];
  const dualDate = getDualDate();
  const isLight = !!theme.isLight;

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
          alert('Kharchapani data imported successfully!');
        }
      } catch {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <header className={`w-full border-b ${theme.borderClass} ${theme.cardBgClass} px-4 lg:px-8 py-3 transition-colors duration-200 sticky top-0 z-40 shadow-sm backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Project Identity (Kharcha Pani Authentic Style) */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            {/* Kharcha Pani signature terracotta badge */}
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#ff6b35] text-white font-mono font-black text-lg shadow-md shadow-[#ff6b35]/20">
              ₹
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className={`font-mono font-bold text-base tracking-tight ${theme.primaryText} flex items-center gap-1.5`}>
                  Kharcha Pani
                  <span className="text-[10px] uppercase font-mono font-extrabold px-1.5 py-0.5 rounded bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30">
                    eBU OS
                  </span>
                </h1>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 ${isLight ? 'bg-black/5 text-neutral-600' : 'bg-white/5 text-neutral-400'}`}>
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  Auto-Saved
                </span>
              </div>
              <p className={`text-[11px] ${theme.secondaryText} font-mono`}>
                Daily NPR 1,000 Cap • Monkeytype Speed
              </p>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-2 text-xs font-mono">
            <span className={theme.accentText}>{timeStr}</span>
          </div>
        </div>

        {/* Tab Navigation Segment (Keeps layout clean and organized) */}
        <div className={`flex items-center rounded-xl p-1 border font-mono text-xs ${isLight ? 'bg-black/5 border-black/5' : 'bg-black/30 border-white/5'}`}>
          <button
            onClick={() => { setActiveTab('dashboard'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-[#ff6b35] text-white font-bold shadow-sm' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => { setActiveTab('ledger'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'ledger' 
                ? 'bg-[#ff6b35] text-white font-bold shadow-sm' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Ledger</span>
          </button>

          <button
            onClick={() => { setActiveTab('focus'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'focus' 
                ? 'bg-[#ff6b35] text-white font-bold shadow-sm' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Focus & Goals</span>
          </button>

          <button
            onClick={() => { setActiveTab('vault'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'vault' 
                ? 'bg-[#ff6b35] text-white font-bold shadow-sm' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Vault & Wins</span>
          </button>
        </div>

        {/* Dual Date Engine (Nepali BS + English AD) */}
        <div className={`hidden lg:flex items-center gap-3 px-3 py-1.5 rounded-xl border font-mono text-xs ${isLight ? 'bg-black/5 border-black/10' : 'bg-black/25 border-white/5'}`}>
          <div className="flex items-center gap-1.5 text-[#ff6b35] font-semibold">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>{dualDate.bsFormatted}</span>
            <span className="text-[10px] opacity-80">({dualDate.nepaliDayName})</span>
          </div>
          <span className="text-neutral-400 opacity-40">|</span>
          <div className={`flex items-center gap-1.5 ${theme.secondaryText}`}>
            <span>{dualDate.adFormatted}</span>
          </div>
        </div>

        {/* Controls: Audio, Theme Palette, Backup */}
        <div className="flex items-center gap-1.5">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={data.soundEnabled ? 'Mechanical Sound On' : 'Sound Muted'}
            className={`p-2 rounded-lg border text-xs font-mono transition-all ${
              isLight ? 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10' : 'bg-black/20 border-white/5 text-neutral-300 hover:bg-black/40'
            }`}
          >
            {data.soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-500" /> : <VolumeX className="w-4 h-4 text-neutral-400" />}
          </button>

          {/* Theme Switcher */}
          <div className="relative">
            <button
              onClick={() => { setShowThemeMenu(!showThemeMenu); if (data.soundEnabled) sounds.playKeyClick(); }}
              className={`p-2 px-2.5 rounded-lg border text-xs flex items-center gap-1.5 font-mono transition-all ${
                isLight ? 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10' : 'bg-black/20 border-white/5 text-neutral-300 hover:bg-black/40'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span className="hidden sm:inline capitalize">{data.theme.replace('-', ' ')}</span>
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-neutral-900 border border-neutral-700 shadow-2xl p-2 z-50">
                <div className="text-[10px] font-mono text-neutral-400 px-2 py-1 uppercase tracking-wider font-semibold border-b border-neutral-800 mb-1">
                  Design Palettes
                </div>
                {Object.values(THEMES).map((th) => (
                  <button
                    key={th.id}
                    onClick={() => selectTheme(th.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors ${
                      data.theme === th.id ? 'bg-[#ff6b35] text-white font-bold' : 'text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    <span>{th.name}</span>
                    <span className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ 
                      backgroundColor: th.id.includes('forest') ? '#1f3e35' : th.id.includes('paper') ? '#ff6b35' : th.id === 'monkey-cream' ? '#d1cebf' : th.id === 'monkey-serika' ? '#e2b714' : th.id === 'carbon' ? '#f66e0d' : '#bd93f9' 
                    }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Backup & CSV */}
          <button
            onClick={() => { exportDataJSON(data); if (data.soundEnabled) sounds.playSuccessChime(); }}
            title="Download JSON Backup"
            className={`p-2 rounded-lg border text-xs font-mono transition-all ${
              isLight ? 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10' : 'bg-black/20 border-white/5 text-neutral-300 hover:bg-black/40'
            }`}
          >
            <Download className="w-3.5 h-3.5 text-blue-500" />
          </button>

          <label
            title="Upload JSON Backup"
            className={`p-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
              isLight ? 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10' : 'bg-black/20 border-white/5 text-neutral-300 hover:bg-black/40'
            }`}
          >
            <Upload className="w-3.5 h-3.5 text-[#ff6b35]" />
            <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
          </label>
        </div>
      </div>
    </header>
  );
};
