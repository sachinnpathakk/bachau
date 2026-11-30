import React, { useState, useMemo } from 'react';
import { AppData } from '../types';
import { THEMES } from '../utils/themes';
import { ChevronDown, CalendarPlus } from 'lucide-react';

interface ActivityCalendarProps {
  data: AppData;
  onSelectDate?: (dateStr: string) => void;
}

export const ActivityCalendar: React.FC<ActivityCalendarProps> = ({ data, onSelectDate }) => {
  const [range, setRange] = useState<'12m' | '6m' | '3m'>('12m');
  const [showRangeMenu, setShowRangeMenu] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<{ dateStr: string; count: number; spend: number } | null>(null);
  const theme = THEMES[data.theme] || THEMES['kharcha-forest'];
  const isLight = !!theme.isLight;

  // Build 52 weeks (364 days) leading up to today with ONLY REAL DATA
  const { weeks, monthLabels, totalExpensesCount } = useMemo(() => {
    const today = new Date();
    const endDayOfWeek = today.getDay(); // 0 is Sun
    const totalWeeks = range === '12m' ? 52 : range === '6m' ? 26 : 14;
    const totalDays = totalWeeks * 7;

    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (totalDays - 1 - (6 - endDayOfWeek)));

    // Map REAL expenses by date string (YYYY-MM-DD)
    const expenseMap: Record<string, { count: number; spend: number }> = {};
    data.expenses.forEach(e => {
      if (!expenseMap[e.dateStr]) {
        expenseMap[e.dateStr] = { count: 0, spend: 0 };
      }
      expenseMap[e.dateStr].count += 1;
      expenseMap[e.dateStr].spend += e.amount;
    });

    const generatedWeeks: Array<Array<{
      dateStr: string;
      level: number;
      count: number;
      spend: number;
      monthName: string;
      dayOfWeek: number;
      isToday: boolean;
    }>> = [];

    const monthPositions: Array<{ name: string; weekIndex: number }> = [];
    let lastMonth = -1;

    let currentDate = new Date(startDate);
    const todayStr = today.toISOString().split('T')[0];

    for (let w = 0; w < totalWeeks; w++) {
      const week: typeof generatedWeeks[0] = [];
      for (let d = 0; d < 7; d++) {
        const dateStr = currentDate.toISOString().split('T')[0];
        const month = currentDate.getMonth();
        const monthShort = currentDate.toLocaleDateString('en-US', { month: 'short' }).toLowerCase();

        if (d === 0 && month !== lastMonth) {
          monthPositions.push({ name: monthShort, weekIndex: w });
          lastMonth = month;
        }

        const expData = expenseMap[dateStr];
        const count = expData?.count || 0;
        const spend = expData?.spend || 0;

        let level = 0;
        if (spend > 0) {
          if (spend > data.dailyLimitNPR) {
            level = 4; // Over Rs 1,000 Cap: turns DARK
          } else if (spend > 700) {
            level = 3;
          } else if (spend > 350) {
            level = 2;
          } else {
            level = 1;
          }
        }

        week.push({
          dateStr,
          level,
          count,
          spend,
          monthName: monthShort,
          dayOfWeek: d,
          isToday: dateStr === todayStr
        });

        currentDate.setDate(currentDate.getDate() + 1);
      }
      generatedWeeks.push(week);
    }

    return {
      weeks: generatedWeeks,
      monthLabels: monthPositions,
      totalExpensesCount: data.expenses.length
    };
  }, [data.expenses, data.dailyLimitNPR, range]);

  // Exact color mapping
  const getCellBg = (level: number, isToday = false) => {
    const todayRing = isToday ? 'ring-1 ring-amber-400' : '';

    if (isLight) {
      switch (level) {
        case 0: return `bg-black/[0.04] border border-black/5 hover:border-black/30 hover:scale-110 ${todayRing}`;
        case 1: return `bg-[#ff6b35]/30 border border-[#ff6b35]/20 hover:scale-110 ${todayRing}`;
        case 2: return `bg-[#ff6b35]/60 border border-[#ff6b35]/30 hover:scale-110 ${todayRing}`;
        case 3: return `bg-[#ff6b35] border border-[#e75b25] hover:scale-110 ${todayRing}`;
        case 4: return `bg-[#3b0b08] border border-[#6b140e] hover:scale-110 ${todayRing}`;
        default: return `bg-black/[0.04] ${todayRing}`;
      }
    } else {
      switch (level) {
        case 0: return `bg-white/[0.04] border border-white/[0.03] hover:border-white/30 hover:scale-110 ${todayRing}`;
        case 1: return `bg-[#ff6b35]/25 border border-[#ff6b35]/20 hover:scale-110 ${todayRing}`;
        case 2: return `bg-[#ff6b35]/55 border border-[#ff6b35]/40 hover:scale-110 ${todayRing}`;
        case 3: return `bg-[#ff6b35] border border-[#ff6b35] shadow-xs shadow-[#ff6b35]/40 hover:scale-110 ${todayRing}`;
        case 4: return `bg-[#4d0c07] border border-rose-600/70 shadow-sm hover:scale-110 ${todayRing}`;
        default: return `bg-white/[0.04] ${todayRing}`;
      }
    }
  };

  return (
    <div className={`w-full rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 sm:p-6 shadow-md transition-all select-none`}>
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 font-mono text-xs">
        {/* Left: Dropdown + REAL logs count */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setShowRangeMenu(!showRangeMenu)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                isLight 
                  ? 'bg-black/5 border-black/10 text-neutral-800 hover:bg-black/10' 
                  : 'bg-black/30 border-white/10 text-neutral-300 hover:bg-black/50'
              }`}
            >
              <span>{range === '12m' ? 'last 12 months' : range === '6m' ? 'last 6 months' : 'last 3 months'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {showRangeMenu && (
              <div className="absolute left-0 mt-1.5 w-40 rounded-xl bg-neutral-900 border border-neutral-700 shadow-2xl p-1 z-50 font-mono text-xs">
                <button
                  onClick={() => { setRange('12m'); setShowRangeMenu(false); }}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-neutral-200 hover:bg-neutral-800"
                >
                  last 12 months
                </button>
                <button
                  onClick={() => { setRange('6m'); setShowRangeMenu(false); }}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-neutral-200 hover:bg-neutral-800"
                >
                  last 6 months
                </button>
                <button
                  onClick={() => { setRange('3m'); setShowRangeMenu(false); }}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-neutral-200 hover:bg-neutral-800"
                >
                  last 3 months
                </button>
              </div>
            )}
          </div>

          <span className={`${theme.secondaryText} text-xs font-mono`}>
            {totalExpensesCount} {totalExpensesCount === 1 ? 'expense recorded' : 'expenses recorded'}
          </span>
        </div>

        {/* Right: Legend showing Blank -> Levels -> Dark Over Cap */}
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className={`${theme.secondaryText} lowercase mr-1`}>less</span>
          <span title="Rs 0 (Blank)" className={`w-3 h-3 rounded-[3px] ${getCellBg(0)}`} />
          <span title="< Rs 350" className={`w-3 h-3 rounded-[3px] ${getCellBg(1)}`} />
          <span title="Rs 350 - 700" className={`w-3 h-3 rounded-[3px] ${getCellBg(2)}`} />
          <span title="Rs 701 - 1000 (Disciplined)" className={`w-3 h-3 rounded-[3px] ${getCellBg(3)}`} />
          <span title="> Rs 1000 (Over Cap Alert: Dark)" className={`w-3 h-3 rounded-[3px] ${getCellBg(4)}`} />
          <span className={`${theme.secondaryText} lowercase ml-1`}>more (&gt;1000 dark)</span>
        </div>
      </div>

      {/* Main Heatmap Grid with Mon/Wed/Fri Labels */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[680px] flex gap-2">
          {/* Day of Week Labels */}
          <div className="flex flex-col justify-between py-1 font-mono text-[11px] select-none pr-1" style={{ height: '110px' }}>
            <span className="opacity-0">sun</span>
            <span className={`${theme.secondaryText} lowercase text-[10px]`}>mon</span>
            <span className="opacity-0">tue</span>
            <span className={`${theme.secondaryText} lowercase text-[10px]`}>wed</span>
            <span className="opacity-0">thu</span>
            <span className={`${theme.secondaryText} lowercase text-[10px]`}>fri</span>
            <span className="opacity-0">sat</span>
          </div>

          {/* 52 Columns */}
          <div className="flex-1">
            <div className="flex gap-[3.5px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3.5px]">
                  {week.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      onMouseEnter={() => setHoveredCell(day)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => {
                        if (onSelectDate) onSelectDate(day.dateStr);
                      }}
                      title={`Click to log/edit expense for ${day.dateStr}`}
                      className={`w-[12px] h-[12px] rounded-[2.5px] transition-all cursor-pointer ${getCellBg(day.level, day.isToday)}`}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom Month Labels */}
            <div className="flex justify-between font-mono text-[11px] mt-3 select-none px-1">
              {['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov'].map((m, idx) => (
                <span key={idx} className={`${theme.secondaryText} lowercase`}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hover info tooltip bar & Click hint */}
      <div className="h-6 flex items-center justify-between mt-3 pt-3 border-t border-black/5 font-mono text-xs">
        {hoveredCell ? (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#ff6b35]">{hoveredCell.dateStr}</span>
              <span className={theme.secondaryText}>•</span>
              <span className={theme.primaryText}>
                {hoveredCell.spend > 0 
                  ? `Rs. ${hoveredCell.spend.toLocaleString()} spent (${hoveredCell.count} items) ${hoveredCell.spend > data.dailyLimitNPR ? '— ⚠️ OVER RS 1,000 CAP' : '— ✅ Within Limit'}` 
                  : 'No expenses recorded (Blank)'}
              </span>
            </div>
            <span className="text-[10px] text-[#ff6b35] font-semibold flex items-center gap-1">
              <CalendarPlus className="w-3 h-3" /> Click to log for this day
            </span>
          </div>
        ) : (
          <div className={`text-[10px] text-center w-full font-mono tracking-wide ${theme.secondaryText} opacity-70`}>
            Tip: Click any square on the heatmap to log or backfill an expense for that past day
          </div>
        )}
      </div>
    </div>
  );
};
