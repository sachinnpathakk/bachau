import React, { useState, useEffect, useRef } from 'react';
import { ExpenseItem, AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate, convertBsToAd, NEPALI_MONTHS, NEPALI_YEARS } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { Plus, CornerDownLeft, Sparkles, Calendar, Globe } from 'lucide-react';

interface ExpenseQuickBarProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
  selectedPastDate?: string; // YYYY-MM-DD
}

export const ExpenseQuickBar: React.FC<ExpenseQuickBarProps> = ({ data, setData, selectedPastDate }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseItem['category']>('Food');
  const [isFocused, setIsFocused] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  // Date system: 'ad' (English) or 'bs' (Nepali)
  const [dateSystem, setDateSystem] = useState<'ad' | 'bs'>('ad');
  
  // AD date state (YYYY-MM-DD)
  const todayDual = getDualDate();
  const [adDateInput, setAdDateInput] = useState(todayDual.adDateStr);

  // BS date state
  const [bsYear, setBsYear] = useState(2083);
  const [bsMonthIndex, setBsMonthIndex] = useState(7); // Mangsir (0-indexed: 7)
  const [bsDay, setBsDay] = useState(15);

  const inputRef = useRef<HTMLInputElement>(null);
  const theme = THEMES[data.theme] || THEMES['kharcha-forest'];
  const isLight = !!theme.isLight;

  // Sync when prop changes
  useEffect(() => {
    if (selectedPastDate) {
      setAdDateInput(selectedPastDate);
      const d = new Date(selectedPastDate + 'T12:00:00');
      const dual = getDualDate(d);
      const parts = dual.bsDateStr.split('-');
      if (parts.length === 3) {
        setBsYear(parseInt(parts[0], 10));
        setBsMonthIndex(parseInt(parts[1], 10) - 1);
        setBsDay(parseInt(parts[2], 10));
      }
      setShowDatePicker(true);
      inputRef.current?.focus();
    }
  }, [selectedPastDate]);

  // Global keyboard shortcut '/' to jump to quick expense bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
        if (data.soundEnabled) sounds.playKeyClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data.soundEnabled]);

  // Derived current effective date
  const effectiveDateInfo = React.useMemo(() => {
    if (dateSystem === 'ad') {
      const d = new Date(adDateInput + 'T12:00:00');
      return getDualDate(isNaN(d.getTime()) ? new Date() : d);
    } else {
      const adConverted = convertBsToAd(bsYear, bsMonthIndex, bsDay);
      return getDualDate(adConverted);
    }
  }, [dateSystem, adDateInput, bsYear, bsMonthIndex, bsDay]);

  // When AD date input changes, update BS state
  const handleAdChange = (newAd: string) => {
    setAdDateInput(newAd);
    const d = new Date(newAd + 'T12:00:00');
    if (!isNaN(d.getTime())) {
      const dual = getDualDate(d);
      const parts = dual.bsDateStr.split('-');
      if (parts.length === 3) {
        setBsYear(parseInt(parts[0], 10));
        setBsMonthIndex(parseInt(parts[1], 10) - 1);
        setBsDay(parseInt(parts[2], 10));
      }
    }
  };

  // When BS date inputs change, update AD state
  const handleBsChange = (y: number, m: number, d: number) => {
    setBsYear(y);
    setBsMonthIndex(m);
    setBsDay(d);
    const converted = convertBsToAd(y, m, d);
    const yyyy = converted.getFullYear();
    const mm = (converted.getMonth() + 1).toString().padStart(2, '0');
    const dd = converted.getDate().toString().padStart(2, '0');
    setAdDateInput(`${yyyy}-${mm}-${dd}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!name.trim() || isNaN(numAmount) || numAmount <= 0) return;

    const targetDateInfo = effectiveDateInfo;
    const targetTimestamp = new Date(targetDateInfo.adDateStr + 'T12:00:00').getTime();

    const newExpense: ExpenseItem = {
      id: 'exp-' + Date.now(),
      name: name.trim(),
      amount: Math.round(numAmount),
      category,
      timestamp: targetTimestamp,
      dateStr: targetDateInfo.adDateStr,
      nepaliDateStr: targetDateInfo.bsDateStr
    };

    // Check if adding this exceeds daily limit for that target date
    const dayTotal = data.expenses
      .filter(exp => exp.dateStr === targetDateInfo.adDateStr)
      .reduce((sum, exp) => sum + exp.amount, 0);

    if (dayTotal + numAmount > data.dailyLimitNPR) {
      if (data.soundEnabled) sounds.playWarningBeep();
    } else {
      if (data.soundEnabled) sounds.playKeyClick();
    }

    setData(prev => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses]
    }));

    setName('');
    setAmount('');
    inputRef.current?.focus();
  };

  const isTargetToday = effectiveDateInfo.adDateStr === todayDual.adDateStr;

  return (
    <div className={`w-full rounded-2xl ${theme.cardBgClass} border ${isFocused ? 'border-[#ff6b35]' : theme.borderClass} p-4 sm:p-5 transition-all duration-200 shadow-md relative overflow-hidden group`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-mono font-bold tracking-wider uppercase ${theme.secondaryText} flex items-center gap-1.5`}>
            <Sparkles className="w-3.5 h-3.5 text-[#ff6b35]" />
            Expense Logger
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${isLight ? 'bg-black/5 border-black/10 text-neutral-600' : 'bg-black/30 border-white/5 text-neutral-400'}`}>
            Press <kbd className="text-[#ff6b35] font-bold">/</kbd> to focus
          </span>
        </div>

        {/* Date Selector Trigger Pill */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowDatePicker(!showDatePicker)}
            className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-all ${
              !isTargetToday 
                ? 'bg-[#ff6b35]/20 text-[#ff6b35] border-[#ff6b35]/50 font-bold' 
                : isLight ? 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10' : 'bg-black/30 border-white/5 text-neutral-300 hover:bg-black/50'
            }`}
          >
            <Calendar className="w-3 h-3 text-[#ff6b35]" />
            <span>{isTargetToday ? 'Today' : 'Past Date'}: {effectiveDateInfo.bsFormatted.split(',')[0]} ({effectiveDateInfo.adFormatted.split(',')[0]})</span>
          </button>
        </div>
      </div>

      {/* Date Converter Bar (Toggles English AD vs Nepali BS with instant auto-conversion) */}
      {showDatePicker && (
        <div className={`mb-3 p-3 rounded-xl border ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/30 border-white/10'} font-mono text-xs space-y-2 animate-in fade-in duration-150`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] uppercase font-bold ${theme.secondaryText}`}>
              Select Entry Date (Past / Custom)
            </span>
            
            {/* System Switcher */}
            <div className={`flex rounded-lg border p-0.5 ${isLight ? 'bg-neutral-200 border-neutral-300' : 'bg-black/40 border-white/10'}`}>
              <button
                type="button"
                onClick={() => setDateSystem('ad')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  dateSystem === 'ad' ? 'bg-[#ff6b35] text-white shadow-xs' : `${theme.secondaryText}`
                }`}
              >
                English (AD)
              </button>
              <button
                type="button"
                onClick={() => setDateSystem('bs')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  dateSystem === 'bs' ? 'bg-[#ff6b35] text-white shadow-xs' : `${theme.secondaryText}`
                }`}
              >
                Nepali (BS)
              </button>
            </div>
          </div>

          {/* If English AD Mode: Standard Picker with Live BS Preview */}
          {dateSystem === 'ad' ? (
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="date"
                value={adDateInput}
                onChange={(e) => handleAdChange(e.target.value)}
                className={`w-full sm:w-auto px-3 py-1.5 rounded-lg border font-mono text-xs ${
                  isLight ? 'bg-white border-neutral-300 text-neutral-900' : 'bg-black/50 border-white/15 text-white'
                }`}
              />
              <span className={`text-xs ${theme.secondaryText} flex items-center gap-1`}>
                <span>➔ Automatically converted to:</span>
                <span className="font-bold text-[#ff6b35]">{effectiveDateInfo.bsFormatted}</span>
              </span>
            </div>
          ) : (
            /* If Nepali BS Mode: Year / Month / Day with Live AD Preview */
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={bsYear}
                onChange={(e) => handleBsChange(parseInt(e.target.value, 10), bsMonthIndex, bsDay)}
                className={`px-2 py-1.5 rounded-lg border text-xs ${
                  isLight ? 'bg-white border-neutral-300 text-neutral-900' : 'bg-black/50 border-white/15 text-white'
                }`}
              >
                {NEPALI_YEARS.map(y => (
                  <option key={y} value={y}>{y} BS</option>
                ))}
              </select>

              <select
                value={bsMonthIndex}
                onChange={(e) => handleBsChange(bsYear, parseInt(e.target.value, 10), bsDay)}
                className={`px-2 py-1.5 rounded-lg border text-xs ${
                  isLight ? 'bg-white border-neutral-300 text-neutral-900' : 'bg-black/50 border-white/15 text-white'
                }`}
              >
                {NEPALI_MONTHS.map((m, idx) => (
                  <option key={m} value={idx}>{m}</option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                max="32"
                value={bsDay}
                onChange={(e) => handleBsChange(bsYear, bsMonthIndex, parseInt(e.target.value, 10) || 1)}
                className={`w-16 px-2 py-1.5 rounded-lg border text-xs text-center ${
                  isLight ? 'bg-white border-neutral-300 text-neutral-900' : 'bg-black/50 border-white/15 text-white'
                }`}
              />

              <span className={`text-xs ${theme.secondaryText} flex items-center gap-1`}>
                <span>➔ Auto converts to:</span>
                <span className="font-bold text-emerald-500">{effectiveDateInfo.adFormatted}</span>
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-1">
            <span>Expenses will be attributed to this exact past date on your 12-month heatmap</span>
            <button
              type="button"
              onClick={() => {
                setAdDateInput(todayDual.adDateStr);
                setShowDatePicker(false);
              }}
              className="text-[#ff6b35] hover:underline"
            >
              Reset to Today
            </button>
          </div>
        </div>
      )}

      {/* Main Expense Input Form */}
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-stretch gap-2.5">
        {/* Title */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (data.soundEnabled) sounds.playKeyClick();
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={`Expense title for ${isTargetToday ? 'today' : effectiveDateInfo.adFormatted} (e.g. Campus Lunch, Fuel)...`}
            className={`w-full border rounded-xl px-4 py-3 font-mono text-sm placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#ff6b35] transition-all ${
              isLight 
                ? 'bg-neutral-50 border-neutral-200 text-neutral-900' 
                : 'bg-black/40 border-white/10 text-white'
            }`}
          />
        </div>

        {/* Amount in NPR */}
        <div className="w-full sm:w-44 relative">
          <span className="absolute left-3.5 top-3.5 font-mono text-xs text-neutral-400 font-bold pointer-events-none">
            Rs.
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (data.soundEnabled) sounds.playKeyClick();
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="0"
            min="1"
            className={`w-full border rounded-xl pl-11 pr-3 py-3 font-mono text-sm font-semibold placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#ff6b35] transition-all ${
              isLight 
                ? 'bg-neutral-50 border-neutral-200 text-[#e75b25]' 
                : 'bg-black/40 border-white/10 text-[#ff9a6e]'
            }`}
          />
        </div>

        {/* Category Picker */}
        <div className="w-full sm:w-44 relative">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as ExpenseItem['category']);
              if (data.soundEnabled) sounds.playKeyClick();
            }}
            className={`w-full border rounded-xl px-3 py-3 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#ff6b35] transition-all cursor-pointer ${
              isLight 
                ? 'bg-neutral-50 border-neutral-200 text-neutral-800' 
                : 'bg-black/40 border-white/10 text-neutral-200'
            }`}
          >
            <option value="Food">🍜 Food</option>
            <option value="Travel">🚌 Travel</option>
            <option value="College/Books">📚 College/Books</option>
            <option value="Tech/Sub">💻 Tech/Sub</option>
            <option value="Health">💊 Health</option>
            <option value="Misc">📦 Misc</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-[#ff6b35] text-white font-mono font-bold text-xs px-6 py-3 rounded-xl hover:bg-[#e75b25] active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#ff6b35]/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Log</span>
          <CornerDownLeft className="w-3.5 h-3.5 opacity-80" />
        </button>
      </form>
    </div>
  );
};
