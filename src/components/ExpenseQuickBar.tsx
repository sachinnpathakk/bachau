import React, { useState, useEffect, useRef } from 'react';
import { ExpenseItem, AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { sounds } from '../utils/audio';
import { Plus, Tag, CornerDownLeft, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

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

    // Check if adding this exceeds daily limit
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
    <div className={`w-full rounded-2xl ${theme.cardBgClass} border ${isFocused ? theme.accentBorder : theme.borderClass} p-4 sm:p-5 transition-all duration-200 shadow-xl relative overflow-hidden group`}>
      {/* Background Zen Glow */}
      <div className="absolute top-0 right-0 w-64 h-32 bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold tracking-wider uppercase text-neutral-400 flex items-center gap-1.5">
            <Sparkles className={`w-3.5 h-3.5 ${theme.accentText}`} />
            Quick Expense Logger
          </span>
          <span className="text-[11px] font-mono text-neutral-500 bg-black/30 px-2 py-0.5 rounded border border-white/5">
            Press <kbd className="text-amber-400 font-bold">/</kbd> anywhere to focus
          </span>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-400">
          <span>Daily Cap:</span>
          <span className="font-bold text-emerald-400">Rs {data.dailyLimitNPR} NPR</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-stretch gap-2.5">
        {/* Expense Name */}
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
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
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
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-11 pr-3 py-3 font-mono text-sm font-semibold text-amber-300 placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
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
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-3 font-mono text-xs text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all cursor-pointer"
          >
            <option value="Food">🍜 Food</option>
            <option value="Travel">🚌 Travel</option>
            <option value="College/Books">📚 College/Books</option>
            <option value="Tech/Sub">💻 Tech/Sub</option>
            <option value="Health">💊 Health</option>
            <option value="Misc">📦 Misc</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`${theme.accentBg} text-black font-mono font-bold text-xs px-5 py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/10 cursor-pointer`}
        >
          <Plus className="w-4 h-4" />
          <span>Log</span>
          <CornerDownLeft className="w-3.5 h-3.5 opacity-70" />
        </button>
      </form>
    </div>
  );
};
