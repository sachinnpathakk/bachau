import React, { useState, useEffect } from 'react';
import { ThemeType, AppData } from '../types';
import { THEMES, THEMES_LIST, getSafeTheme } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { exportDataJSON } from '../utils/storage';
import { 
  Palette, 
  Volume2, 
  VolumeX, 
  Download, 
  Calendar,
  LayoutDashboard,
  Receipt,
  Target,
  Sparkles,
  ChevronDown,
  PiggyBank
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
  const theme = getSafeTheme(data.theme);
  const dualDate = getDualDate();
  const isLight = !!theme.isLight;

  // Real-time month savings
  const now = new Date();
  const currentMonthPrefix = dualDate.adDateStr.slice(0, 7);
  const currentDayNum = now.getDate();
  const monthExpenses = data.expenses.filter(e => e.dateStr.startsWith(currentMonthPrefix));
  const monthTotalSpend = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const monthSavings = Math.max(0, currentDayNum * data.dailyLimitNPR - monthTotalSpend);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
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

  return (
    <header className={`w-full border-b ${theme.borderClass} ${theme.cardBgClass} transition-colors duration-200 sticky top-0 z-40 backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-14 flex items-center justify-between gap-4">
        
        {/* Left: Clean Brand & Nepali Date */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#ff6b35] text-white font-mono font-bold text-sm shadow-sm">
              ₹
            </div>
            <span className={`font-mono font-bold text-sm tracking-tight ${theme.primaryText}`}>
              bachau
            </span>
          </div>

          <div className={`hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono border ${
            isLight ? 'bg-black/5 border-black/10 text-neutral-600' : 'bg-white/5 border-white/5 text-neutral-400'
          }`}>
            <Calendar className="w-3 h-3 text-[#ff6b35]" />
            <span>{dualDate.bsFormatted.split(',')[0]}</span>
          </div>

          {/* Quick Month Savings Pill */}
          <div className={`hidden md:flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono border ${
            isLight ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}>
            <PiggyBank className="w-3 h-3" />
            <span>Saved: Rs. {monthSavings.toLocaleString()}</span>
          </div>
        </div>

        {/* Center: Sleek Minimal Tab Navigation */}
        <nav className={`flex items-center p-1 rounded-lg border font-mono text-xs ${
          isLight ? 'bg-black/5 border-black/5' : 'bg-black/30 border-white/5'
        }`}>
          <button
            onClick={() => { setActiveTab('dashboard'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-[#ff6b35] text-white font-semibold shadow-xs' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">dashboard</span>
          </button>

          <button
            onClick={() => { setActiveTab('ledger'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              activeTab === 'ledger' 
                ? 'bg-[#ff6b35] text-white font-semibold shadow-xs' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ledger</span>
          </button>

          <button
            onClick={() => { setActiveTab('focus'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              activeTab === 'focus' 
                ? 'bg-[#ff6b35] text-white font-semibold shadow-xs' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">focus</span>
          </button>

          <button
            onClick={() => { setActiveTab('vault'); if (data.soundEnabled) sounds.playKeyClick(); }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              activeTab === 'vault' 
                ? 'bg-[#ff6b35] text-white font-semibold shadow-xs' 
                : `${theme.secondaryText} hover:${theme.primaryText}`
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">vault</span>
          </button>
        </nav>

        {/* Right: Sound, Theme, Backup */}
        <div className="flex items-center gap-1.5 font-mono text-xs">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={data.soundEnabled ? 'Sound On' : 'Sound Muted'}
            className={`p-1.5 rounded-md border transition-all ${
              isLight ? 'border-black/5 text-neutral-600 hover:bg-black/5' : 'border-white/5 text-neutral-400 hover:bg-white/5'
            }`}
          >
            {data.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-500" /> : <VolumeX className="w-3.5 h-3.5 opacity-50" />}
          </button>

          {/* Theme Palette Picker */}
          <div className="relative">
            <button
              onClick={() => { setShowThemeMenu(!showThemeMenu); if (data.soundEnabled) sounds.playKeyClick(); }}
              className={`flex items-center gap-1 px-2 py-1.5 rounded-md border transition-all ${
                isLight ? 'border-black/5 text-neutral-700 hover:bg-black/5' : 'border-white/5 text-neutral-300 hover:bg-white/5'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#ff6b35]" />
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-xl bg-neutral-900 border border-neutral-700 shadow-2xl p-1.5 z-50 max-h-80 overflow-y-auto">
                <div className="text-[10px] text-neutral-400 px-2 py-1 uppercase tracking-wider font-semibold border-b border-neutral-800 mb-1 flex items-center justify-between">
                  <span>Color Themes ({THEMES_LIST.length})</span>
                  <span className="text-[9px] text-neutral-500 font-mono">No Repeats</span>
                </div>
                {THEMES_LIST.map((th) => {
                  const isSelected = data.theme === th.id;
                  return (
                    <button
                      key={th.id}
                      onClick={() => selectTheme(th.id)}
                      className={`w-full text-left px-2 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors my-0.5 cursor-pointer ${
                        isSelected 
                          ? 'bg-[#1e293b] border border-amber-400/40 text-white font-semibold' 
                          : 'text-neutral-300 hover:bg-neutral-800 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="text-[10px] text-neutral-500 font-bold">{th.num}</span>
                        <span className="truncate">{th.name}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span 
                          className="w-2.5 h-2.5 rounded-full border border-white/20 shadow-xs" 
                          style={{ backgroundColor: th.colors.bg }} 
                          title={`Background: ${th.colors.bg}`}
                        />
                        <span 
                          className="w-2.5 h-2.5 rounded-full border border-white/20 shadow-xs" 
                          style={{ backgroundColor: th.colors.card }} 
                          title={`Card: ${th.colors.card}`}
                        />
                        <span 
                          className="w-2.5 h-2.5 rounded-full border border-white/20 shadow-xs" 
                          style={{ backgroundColor: th.colors.accent }} 
                          title={`Accent: ${th.colors.accent}`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Export Backup */}
          <button
            onClick={() => { exportDataJSON(data); if (data.soundEnabled) sounds.playSuccessChime(); }}
            title="Export JSON Backup"
            className={`p-1.5 rounded-md border transition-all ${
              isLight ? 'border-black/5 text-neutral-600 hover:bg-black/5' : 'border-white/5 text-neutral-400 hover:bg-white/5'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {/* Clock */}
          <span className={`hidden md:inline pl-2 border-l ${isLight ? 'border-black/10 text-neutral-500' : 'border-white/10 text-neutral-400'}`}>
            {timeStr}
          </span>
        </div>

      </div>
    </header>
  );
};
