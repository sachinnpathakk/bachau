import React, { useState } from 'react';
import { AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { 
  Flame, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  ShieldAlert, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  Sparkles,
  Calendar
} from 'lucide-react';

interface BudgetBurnGaugeProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const BudgetBurnGauge: React.FC<BudgetBurnGaugeProps> = ({ data }) => {
  const [showSavingsDetail, setShowSavingsDetail] = useState(false);
  const theme = THEMES[data.theme] || THEMES['kharcha-forest'];
  const isLight = !!theme.isLight;
  const today = getDualDate();

  // 1. Today's total spend
  const todaySpend = data.expenses
    .filter(e => e.dateStr === today.adDateStr)
    .reduce((sum, e) => sum + e.amount, 0);

  // 2. Yesterday's total spend
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  const yesterdaySpend = data.expenses
    .filter(e => e.dateStr === yesterdayStr)
    .reduce((sum, e) => sum + e.amount, 0);

  // Remaining budget today
  const remainingToday = Math.max(0, data.dailyLimitNPR - todaySpend);
  const burnPercent = Math.min(100, Math.round((todaySpend / data.dailyLimitNPR) * 100));
  const isOverBudget = todaySpend > data.dailyLimitNPR;

  // Day-over-day variance %
  let dayVariance = 0;
  if (yesterdaySpend > 0) {
    dayVariance = Math.round(((todaySpend - yesterdaySpend) / yesterdaySpend) * 100);
  }

  // 3. THIS PARTICULAR MONTH: Comprehensive Savings Analysis
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-11
  const daysInCurrentMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const currentDayNum = now.getDate(); // 1 to 31
  const daysRemainingInMonth = Math.max(0, daysInCurrentMonth - currentDayNum);

  const currentMonthPrefix = today.adDateStr.slice(0, 7); // "YYYY-MM"
  const monthName = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const nepaliMonthName = today.bsFormatted.split(' ')[0]; // e.g. "Mangsir"

  const monthExpenses = data.expenses.filter(e => e.dateStr.startsWith(currentMonthPrefix));
  const monthTotalSpend = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Cumulative allowance up to today (e.g. 30 days * 1000 = Rs 30,000)
  const monthCumulativeAllowance = currentDayNum * data.dailyLimitNPR;
  const fullMonthTotalBudget = daysInCurrentMonth * data.dailyLimitNPR;

  // Actual Net Savings Achieved this Month so far
  const monthSavings = Math.max(0, monthCumulativeAllowance - monthTotalSpend);
  const savingsRatePercent = monthCumulativeAllowance > 0 
    ? Math.round((monthSavings / monthCumulativeAllowance) * 100) 
    : 100;

  // Average daily spend this month
  const avgDailySpend = Math.round(monthTotalSpend / Math.max(1, currentDayNum));

  // Projected End-of-Month Total Savings
  const projectedMonthEndSpend = Math.round(monthTotalSpend + (avgDailySpend * daysRemainingInMonth));
  const projectedMonthEndSavings = Math.max(0, fullMonthTotalBudget - projectedMonthEndSpend);

  // Days count: under vs over cap this month
  const spendByDayMap: Record<string, number> = {};
  monthExpenses.forEach(e => {
    spendByDayMap[e.dateStr] = (spendByDayMap[e.dateStr] || 0) + e.amount;
  });
  const daysUnderCap = Object.values(spendByDayMap).filter(amt => amt <= data.dailyLimitNPR).length;
  const daysOverCap = Object.values(spendByDayMap).filter(amt => amt > data.dailyLimitNPR).length;

  // Status colors
  const statusColor = isOverBudget 
    ? 'text-rose-500' 
    : burnPercent > 80 
      ? 'text-[#ff6b35]' 
      : 'text-emerald-500';

  const progressBg = isOverBudget
    ? 'bg-rose-500'
    : burnPercent > 80
      ? 'bg-[#ff6b35]'
      : 'bg-emerald-500';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Daily Burn Rate & Limit Meter */}
        <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 flex flex-col justify-between shadow-md relative overflow-hidden`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl ${isLight ? 'bg-black/5' : 'bg-black/30'} ${statusColor}`}>
                {isOverBudget ? <ShieldAlert className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
              </div>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${theme.secondaryText} font-bold block`}>
                  Daily Burn Rate
                </span>
                <span className={`text-xs ${theme.secondaryText} font-mono`}>Limit: Rs {data.dailyLimitNPR} / day</span>
              </div>
            </div>
            <span className={`font-mono text-xs font-black px-2.5 py-0.5 rounded-full ${
              isOverBudget 
                ? 'bg-rose-500/15 text-rose-500 border border-rose-500/30' 
                : `${isLight ? 'bg-black/5' : 'bg-black/30'} ${statusColor}`
            }`}>
              {burnPercent}%
            </span>
          </div>

          <div className="my-2 flex items-baseline justify-between">
            <div>
              <span className={`text-3xl font-mono font-black tracking-tight ${theme.primaryText}`}>
                Rs. {todaySpend.toLocaleString()}
              </span>
              <span className={`text-xs font-mono ${theme.secondaryText} ml-1.5`}>spent today</span>
            </div>
            <div className="text-right">
              <span className={`text-xs font-mono font-bold ${remainingToday > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {remainingToday > 0 ? `Rs. ${remainingToday} left` : `Rs. ${todaySpend - data.dailyLimitNPR} over!`}
              </span>
            </div>
          </div>

          <div className={`w-full ${isLight ? 'bg-neutral-200' : 'bg-black/40'} h-2 rounded-full overflow-hidden p-0.5 mt-2`}>
            <div
              className={`h-full rounded-full transition-all duration-500 ${progressBg}`}
              style={{ width: `${burnPercent}%` }}
            />
          </div>
        </div>

        {/* 2. Day-over-Day Spending Velocity */}
        <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 flex flex-col justify-between shadow-md`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl ${isLight ? 'bg-black/5' : 'bg-black/30'} text-[#ff6b35]`}>
                {dayVariance <= 0 ? <TrendingDown className="w-4 h-4 text-emerald-500" /> : <TrendingUp className="w-4 h-4 text-rose-500" />}
              </div>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${theme.secondaryText} font-bold block`}>
                  Spending Velocity
                </span>
                <span className={`text-xs ${theme.secondaryText} font-mono`}>Vs. Yesterday (Rs. {yesterdaySpend})</span>
              </div>
            </div>
          </div>

          <div className="my-2">
            <div className="flex items-center gap-2">
              <span className={`text-3xl font-mono font-black tracking-tight ${dayVariance <= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {dayVariance > 0 ? `+${dayVariance}%` : `${dayVariance}%`}
              </span>
              {dayVariance <= 0 ? (
                <span className="flex items-center text-xs font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full font-semibold">
                  <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" /> Frugal
                </span>
              ) : (
                <span className="flex items-center text-xs font-mono text-rose-600 bg-rose-500/10 px-2 py-0.5 rounded-full font-semibold">
                  <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> Surge
                </span>
              )}
            </div>
            <p className={`text-xs font-mono ${theme.secondaryText} mt-1`}>
              {dayVariance <= 0 
                ? 'Disciplined pace: spending lower than yesterday.'
                : 'Alert: Spending spike observed compared to yesterday.'}
            </p>
          </div>

          <div className={`pt-2 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} flex items-center justify-between text-[11px] font-mono ${theme.secondaryText}`}>
            <span>Daily Avg (This Month):</span>
            <span className={`${theme.primaryText} font-bold`}>
              Rs. {avgDailySpend} / day
            </span>
          </div>
        </div>

        {/* 3. THIS PARTICULAR MONTH: Interactive Savings Vault Card */}
        <div 
          onClick={() => setShowSavingsDetail(!showSavingsDetail)}
          className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} hover:border-emerald-500/50 p-5 flex flex-col justify-between shadow-md transition-all cursor-pointer group`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl ${isLight ? 'bg-emerald-500/10 text-emerald-600' : 'bg-emerald-500/15 text-emerald-400'}`}>
                <PiggyBank className="w-4 h-4" />
              </div>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${theme.secondaryText} font-bold block`}>
                  {monthName} Savings
                </span>
                <span className={`text-xs ${theme.secondaryText} font-mono`}>
                  {nepaliMonthName} BS • Day {currentDayNum}/{daysInCurrentMonth}
                </span>
              </div>
            </div>

            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold">
              {savingsRatePercent}% Saved
            </span>
          </div>

          <div className="my-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-black tracking-tight text-emerald-500">
                Rs. {monthSavings.toLocaleString()}
              </span>
              <span className={`text-[11px] font-mono ${theme.secondaryText}`}>
                in your pocket
              </span>
            </div>
            <p className={`text-xs font-mono ${theme.secondaryText} mt-1 flex items-center justify-between`}>
              <span>Allowance: Rs. {monthCumulativeAllowance.toLocaleString()}</span>
              <span className="text-emerald-500 font-semibold group-hover:underline flex items-center gap-0.5">
                {showSavingsDetail ? 'Close audit' : 'View audit'} <ChevronRight className="w-3 h-3" />
              </span>
            </p>
          </div>

          <div className={`pt-2 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} flex items-center justify-between text-[11px] font-mono ${theme.secondaryText}`}>
            <span>Total Spent This Month:</span>
            <span className="text-[#ff6b35] font-bold">Rs. {monthTotalSpend.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Expandable Monthly Savings Audit Dashboard */}
      {showSavingsDetail && (
        <div className={`p-5 rounded-2xl border ${theme.borderClass} ${isLight ? 'bg-white' : 'bg-black/30'} shadow-lg space-y-4 font-mono animate-in fade-in duration-200`}>
          <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <h3 className={`text-sm font-bold ${theme.primaryText}`}>
                {monthName} ({nepaliMonthName} BS) — Savings & Discipline Audit
              </h3>
            </div>
            <span className={`text-xs ${theme.secondaryText}`}>
              Daily Limit: Rs. {data.dailyLimitNPR} NPR
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className={`p-3 rounded-xl border ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/40 border-white/5'}`}>
              <span className={`text-[10px] uppercase ${theme.secondaryText} block mb-1`}>Total Budget ({currentDayNum} Days)</span>
              <span className={`text-base font-bold ${theme.primaryText}`}>Rs. {monthCumulativeAllowance.toLocaleString()}</span>
            </div>

            <div className={`p-3 rounded-xl border ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/40 border-white/5'}`}>
              <span className={`text-[10px] uppercase ${theme.secondaryText} block mb-1`}>Actual Spent</span>
              <span className="text-base font-bold text-[#ff6b35]">Rs. {monthTotalSpend.toLocaleString()}</span>
            </div>

            <div className={`p-3 rounded-xl border ${isLight ? 'bg-emerald-50/50 border-emerald-200' : 'bg-emerald-500/10 border-emerald-500/20'}`}>
              <span className="text-[10px] uppercase text-emerald-600 dark:text-emerald-400 block mb-1">Net Savings Retained</span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">Rs. {monthSavings.toLocaleString()}</span>
            </div>

            <div className={`p-3 rounded-xl border ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/40 border-white/5'}`}>
              <span className={`text-[10px] uppercase ${theme.secondaryText} block mb-1`}>Projected Month End</span>
              <span className="text-base font-bold text-blue-500">Rs. {projectedMonthEndSavings.toLocaleString()}</span>
            </div>
          </div>

          <div className={`p-3 rounded-xl ${isLight ? 'bg-neutral-50' : 'bg-white/[0.02]'} border border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs gap-2`}>
            <div className="flex items-center gap-3">
              <span className="text-emerald-500 font-bold">✓ {daysUnderCap} Days Under Limit</span>
              <span className="text-neutral-400">•</span>
              <span className={daysOverCap > 0 ? 'text-rose-500 font-bold' : 'text-neutral-400'}>
                {daysOverCap} Days Over Limit
              </span>
            </div>
            <div className={theme.secondaryText}>
              Days Remaining in Month: <span className="font-bold text-white dark:text-white">{daysRemainingInMonth} days</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
