import React, { useState, useEffect, useRef } from 'react';
import { ExpenseItem, AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { Plus, CornerDownLeft, Sparkles } from 'lucide-react';

interface ExpenseQuickBarProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const ExpenseQuickBar: React.FC<ExpenseQuickBarProps> = ({ data, setData }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseItem['category']>('Food');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const theme = THEMES[data.theme];
  const isLight = !!theme.isLight;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!name.trim() || isNaN(numAmount) || numAmount <= 0) return;

    const today = getDualDate();
    const newExpense: ExpenseItem = {
      id: 'exp-' + Date.now(),
      name: name.trim(),
      amount: Math.round(numAmount),
      category,
      timestamp: Date.now(),
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr
    };

    const todayTotal = data.expenses
      .filter(exp => exp.dateStr === today.adDateStr)
      .reduce((sum, exp) => sum + exp.amount, 0);

    if (todayTotal + numAmount > data.dailyLimitNPR) {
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

  return (
    <div className={`w-full rounded-2xl ${theme.cardBgClass} border ${isFocused ? 'border-[#ff6b35]' : theme.borderClass} p-4 sm:p-5 transition-all duration-200 shadow-md relative overflow-hidden group`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-mono font-bold tracking-wider uppercase ${theme.secondaryText} flex items-center gap-1.5`}>
            <Sparkles className="w-3.5 h-3.5 text-[#ff6b35]" />
            Quick Expense Logger
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${isLight ? 'bg-black/5 border-black/10 text-neutral-600' : 'bg-black/30 border-white/5 text-neutral-400'}`}>
            Press <kbd className="text-[#ff6b35] font-bold">/</kbd> to focus
          </span>
        </div>

        <div className={`flex items-center gap-1 text-[11px] font-mono ${theme.secondaryText}`}>
          <span>Daily Cap:</span>
          <span className="font-bold text-emerald-500">Rs {data.dailyLimitNPR} NPR</span>
        </div>
      </div>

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
            placeholder="Expense title (e.g. Buff Momo, Campus Bus, Photocopy)..."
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
