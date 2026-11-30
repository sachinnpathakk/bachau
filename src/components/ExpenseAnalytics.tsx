import React from 'react';
import { AppData, ExpenseItem } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { BarChart3, PieChart } from 'lucide-react';

interface ExpenseAnalyticsProps {
  data: AppData;
}

export const ExpenseAnalytics: React.FC<ExpenseAnalyticsProps> = ({ data }) => {
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  // Past 7 days calculation
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    const daySpend = data.expenses
      .filter(e => e.dateStr === dateStr)
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      dateStr,
      dayLabel,
      daySpend
    };
  });

  const maxSpend = Math.max(data.dailyLimitNPR, ...last7Days.map(d => d.daySpend));

  // Category breakdown calculation
  const categoryTotals: Record<string, number> = {};
  data.expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  const totalAllExpenses = Object.values(categoryTotals).reduce((a, b) => a + b, 0) || 1;

  const categoryColors: Record<string, string> = {
    'Food': 'bg-amber-400 text-black',
    'Travel': 'bg-blue-400 text-black',
    'College/Books': 'bg-emerald-400 text-black',
    'Tech/Sub': 'bg-purple-400 text-black',
    'Health': 'bg-rose-400 text-black',
    'Misc': 'bg-neutral-400 text-black'
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      <div className={`flex items-center justify-between mb-4 pb-2 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
        <div className="flex items-center gap-2">
          <BarChart3 className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
            7-Day Expense Analytics & Category Mix
          </h2>
        </div>
        <span className={`text-xs font-mono ${theme.secondaryText}`}>
          Total Tracked: <span className={`${theme.primaryText} font-bold`}>Rs. {totalAllExpenses.toLocaleString()}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* 7-Day Bar Chart */}
        <div className="lg:col-span-2">
          <div className="flex items-end justify-between gap-2 h-44 pt-6 pb-2 px-2">
            {last7Days.map((day, idx) => {
              const heightPercent = Math.min(100, Math.round((day.daySpend / maxSpend) * 100));
              const isOver = day.daySpend > data.dailyLimitNPR;

              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 border border-neutral-700 text-white font-mono text-[10px] px-2 py-1 rounded shadow-xl pointer-events-none whitespace-nowrap z-20">
                    Rs. {day.daySpend.toLocaleString()}
                  </div>

                  {/* Amount label */}
                  <span className={`text-[10px] font-mono ${theme.secondaryText} mb-1 font-semibold group-hover:${theme.primaryText} transition-colors`}>
                    {day.daySpend > 0 ? `${day.daySpend}` : '0'}
                  </span>

                  {/* Bar */}
                  <div className={`w-full max-w-[36px] ${isLight ? 'bg-neutral-100 border border-neutral-200' : 'bg-black/40'} rounded-t-lg h-28 flex items-end p-0.5`}>
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        isOver ? 'bg-rose-500' : day.daySpend > 0 ? theme.accentBg : (isLight ? 'bg-neutral-200' : 'bg-white/5')
                      } group-hover:brightness-110`}
                      style={{ height: `${Math.max(4, heightPercent)}%` }}
                    />
                  </div>

                  {/* Day label */}
                  <span className={`text-xs font-mono ${theme.secondaryText} mt-2 font-medium`}>
                    {day.dayLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <div className={`flex items-center justify-between text-[11px] font-mono ${theme.secondaryText} pt-2 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} px-2`}>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Over Rs 1,000 Cap
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${theme.accentBg}`} /> Within Daily Limit
            </span>
          </div>
        </div>

        {/* Category Breakdown list */}
        <div className={`space-y-2.5 ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/20 border-white/5'} p-4 rounded-xl border`}>
          <div className={`flex items-center gap-1.5 text-xs font-mono ${theme.secondaryText} font-semibold mb-2`}>
            <PieChart className="w-3.5 h-3.5" />
            <span>Category Spending Share</span>
          </div>

          {Object.entries(categoryTotals).map(([cat, total]) => {
            const pct = Math.round((total / totalAllExpenses) * 100);
            return (
              <div key={cat} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={`${theme.primaryText} flex items-center gap-1.5 font-medium`}>
                    <span className={`w-2 h-2 rounded-full ${categoryColors[cat] || 'bg-neutral-400'}`} />
                    {cat}
                  </span>
                  <span className={`${theme.secondaryText} font-semibold`}>
                    Rs. {total.toLocaleString()} <span className="text-[10px] opacity-75">({pct}%)</span>
                  </span>
                </div>
                <div className={`w-full ${isLight ? 'bg-neutral-200' : 'bg-white/5'} h-1.5 rounded-full overflow-hidden`}>
                  <div
                    className={`h-full rounded-full ${categoryColors[cat]?.split(' ')[0] || 'bg-neutral-400'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
