import React from 'react';
import { AppData } from '../types';
import { THEMES } from '../utils/themes';
import { getDualDate } from '../utils/nepaliDate';
import { Flame, TrendingUp, TrendingDown, PiggyBank, ShieldAlert, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface BudgetBurnGaugeProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const BudgetBurnGauge: React.FC<BudgetBurnGaugeProps> = ({ data }) => {
  const theme = THEMES[data.theme];
  const today = getDualDate();

  // Today's total spend
  const todaySpend = data.expenses
    .filter(e => e.dateStr === today.adDateStr)
    .reduce((sum, e) => sum + e.amount, 0);

  // Yesterday's total spend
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

  // Monthly stats: current month total
  const currentMonthPrefix = today.adDateStr.slice(0, 7); // YYYY-MM
  const monthExpenses = data.expenses.filter(e => e.dateStr.startsWith(currentMonthPrefix));
  const monthTotalSpend = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  // Cumulative allowance up to today in the month
  const currentDayNum = new Date().getDate();
  const monthCumulativeAllowance = currentDayNum * data.dailyLimitNPR;
  const monthSavings = Math.max(0, monthCumulativeAllowance - monthTotalSpend);

  // Dynamic status color
  const statusColor = isOverBudget 
    ? 'text-rose-500' 
    : burnPercent > 80 
      ? 'text-amber-400' 
      : 'text-emerald-400';

  const progressBg = isOverBudget
    ? 'bg-rose-500'
    : burnPercent > 80
      ? 'bg-amber-400'
      : 'bg-emerald-400';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 1. Daily Burn Rate & Limit Meter */}
      <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 flex flex-col justify-between shadow-lg relative overflow-hidden`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-black/30 ${statusColor}`}>
              {isOverBudget ? <ShieldAlert className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">
                Daily Burn Rate
              </span>
              <span className="text-xs text-neutral-500 font-mono">Limit: Rs {data.dailyLimitNPR} / day</span>
            </div>
          </div>
          <span className={`font-mono text-xs font-black px-2 py-0.5 rounded-full ${isOverBudget ? 'bg-rose-500/20 text-rose-400' : 'bg-black/30 ' + statusColor}`}>
            {burnPercent}%
          </span>
        </div>

        {/* Big Numbers */}
        <div className="my-2 flex items-baseline justify-between">
          <div>
            <span className="text-3xl font-mono font-black tracking-tight text-white">
              Rs. {todaySpend.toLocaleString()}
            </span>
            <span className="text-xs font-mono text-neutral-500 ml-1.5">spent today</span>
          </div>
          <div className="text-right">
            <span className={`text-xs font-mono font-bold ${remainingToday > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {remainingToday > 0 ? `Rs. ${remainingToday} left` : `Rs. ${todaySpend - data.dailyLimitNPR} over!`}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/40 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/5 mt-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressBg}`}
            style={{ width: `${burnPercent}%` }}
          />
        </div>
      </div>

      {/* 2. Day-over-Day & Week Variance Delta */}
      <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 flex flex-col justify-between shadow-lg`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-black/30 text-amber-400">
              {dayVariance <= 0 ? <TrendingDown className="w-4 h-4 text-emerald-400" /> : <TrendingUp className="w-4 h-4 text-rose-400" />}
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">
                Spending Velocity
              </span>
              <span className="text-xs text-neutral-500 font-mono">Vs. Yesterday (Rs. {yesterdaySpend})</span>
            </div>
          </div>
        </div>

        <div className="my-2">
          <div className="flex items-center gap-2">
            <span className={`text-3xl font-mono font-black tracking-tight ${dayVariance <= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {dayVariance > 0 ? `+${dayVariance}%` : `${dayVariance}%`}
            </span>
            {dayVariance <= 0 ? (
              <span className="flex items-center text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" /> Frugal
              </span>
            ) : (
              <span className="flex items-center text-xs font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> Surge
              </span>
            )}
          </div>
          <p className="text-xs font-mono text-neutral-400 mt-1">
            {dayVariance <= 0 
              ? 'Great discipline! Spending less than yesterday.'
              : 'Alert: Spending spike observed compared to yesterday.'}
          </p>
        </div>

        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <span>7-Day Daily Avg:</span>
          <span className="text-neutral-300 font-bold">
            Rs. {Math.round(monthTotalSpend / Math.max(1, currentDayNum))} / day
          </span>
        </div>
      </div>

      {/* 3. Monthly Savings Vault & Surplus Projection */}
      <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 flex flex-col justify-between shadow-lg`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-black/30 text-emerald-400">
              <PiggyBank className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">
                Monthly Savings Vault
              </span>
              <span className="text-xs text-neutral-500 font-mono">Month Allowance: Rs {monthCumulativeAllowance.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="my-2">
          <span className="text-3xl font-mono font-black tracking-tight text-emerald-400">
            Rs. {monthSavings.toLocaleString()}
          </span>
          <p className="text-xs font-mono text-neutral-400 mt-1">
            Accumulated surplus saved by staying below the daily cap this month.
          </p>
        </div>

        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <span>Total Month Spend:</span>
          <span className="text-amber-300 font-bold">Rs. {monthTotalSpend.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
