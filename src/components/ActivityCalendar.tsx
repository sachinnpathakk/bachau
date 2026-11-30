import React, { useState } from 'react';
import { AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

interface ActivityCalendarProps {
  data: AppData;
}

export const ActivityCalendar: React.FC<ActivityCalendarProps> = ({ data }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const theme = THEMES[data.theme];
  const today = getDualDate();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11

  // Days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Map expenses by day
  const monthPrefix = `${year}-${(month + 1).toString().padStart(2, '0')}`;
  const daySpendMap: Record<number, number> = {};

  data.expenses.forEach(e => {
    if (e.dateStr.startsWith(monthPrefix)) {
      const dayNum = parseInt(e.dateStr.split('-')[2], 10);
      daySpendMap[dayNum] = (daySpendMap[dayNum] || 0) + e.amount;
    }
  });

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanksArray = Array.from({ length: firstDayIndex }, (_, i) => i);

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
            Budget Heatmap & Calendar ({monthName})
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={prevMonth}
            className="p-1 rounded bg-black/30 hover:bg-black/50 text-neutral-400 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextMonth}
            className="p-1 rounded bg-black/30 hover:bg-black/50 text-neutral-400 hover:text-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-neutral-500 uppercase font-bold mb-2">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5 font-mono text-xs">
        {blanksArray.map(b => (
          <div key={`blank-${b}`} className="h-10 rounded-lg bg-transparent" />
        ))}

        {daysArray.map(day => {
          const spend = daySpendMap[day];
          const hasSpend = spend !== undefined && spend > 0;
          const isOver = hasSpend && spend > data.dailyLimitNPR;
          const isToday = today.adDateStr === `${monthPrefix}-${day.toString().padStart(2, '0')}`;

          let cellClass = 'bg-black/20 text-neutral-400 border-white/5';
          if (hasSpend) {
            cellClass = isOver 
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold';
          }

          return (
            <div
              key={day}
              className={`h-11 rounded-lg border p-1 flex flex-col justify-between transition-all group relative cursor-pointer hover:border-amber-400/50 ${cellClass} ${
                isToday ? 'ring-2 ring-amber-400 font-black' : ''
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className={isToday ? 'text-amber-300' : ''}>{day}</span>
                {isToday && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
              </div>

              {hasSpend ? (
                <div className="text-[9px] truncate text-right">
                  Rs.{spend > 999 ? `${Math.round(spend / 1000)}k` : spend}
                </div>
              ) : (
                <div className="text-[9px] text-neutral-600 text-right">-</div>
              )}

              {/* Hover tooltip */}
              {hasSpend && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-30 bg-neutral-900 border border-neutral-700 text-white font-mono text-[10px] px-2 py-1 rounded shadow-xl whitespace-nowrap">
                  Day {day}: Rs. {spend.toLocaleString()} {isOver ? '(OVER CAP)' : '(Disciplined)'}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pt-3 border-t border-white/5 mt-3">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/40" /> Within Limit (&lt;= Rs 1,000)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-rose-500/20 border border-rose-500/40" /> Over Budget
        </span>
      </div>
    </div>
  );
};
