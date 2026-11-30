import React from 'react';
import { AppData } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { Award, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

interface WeeklyScorecardProps {
  data: AppData;
}

export const WeeklyScorecard: React.FC<WeeklyScorecardProps> = ({ data }) => {
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  // Calculate past 7 days spending
  const now = new Date();
  const past7DaysSpend = data.expenses
    .filter(e => {
      const diffTime = Math.abs(now.getTime() - e.timestamp);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const weeklyBudget = data.dailyLimitNPR * 7;
  const budgetRatio = past7DaysSpend / weeklyBudget;
  const underBudget = past7DaysSpend <= weeklyBudget;

  // Tasks ratio
  const completedTasks = data.tasks.filter(t => t.completed).length;
  const totalTasks = data.tasks.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 100;

  // Hours
  const totalFocusHours = (data.timeBlocks.reduce((sum, b) => sum + b.durationMinutes, 0) / 60).toFixed(1);

  // Grade calculation
  let grade = 'A+';
  let badgeClass = isLight 
    ? 'text-emerald-700 bg-emerald-100 border-emerald-300' 
    : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  let message = 'Elite execution! Flawless financial discipline and high output.';

  if (budgetRatio > 1.2 || taskCompletionRate < 50) {
    grade = 'C';
    badgeClass = isLight 
      ? 'text-rose-700 bg-rose-100 border-rose-300' 
      : 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    message = 'Spending exceeded budget cap. Tighten discipline and eliminate leaks.';
  } else if (budgetRatio > 1.0 || taskCompletionRate < 70) {
    grade = 'B';
    badgeClass = isLight 
      ? 'text-amber-800 bg-amber-100 border-amber-300' 
      : 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    message = 'Solid progress, but watch daily leakages over Rs 1,000.';
  } else if (budgetRatio > 0.85) {
    grade = 'A';
    badgeClass = isLight 
      ? 'text-blue-700 bg-blue-100 border-blue-300' 
      : 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    message = 'Strong week. Maintained budget limits while shipping daily priorities.';
  }

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-4`}>
        <div className="flex items-center gap-2">
          <Award className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
            Weekly Discipline Scorecard & Audit
          </h2>
        </div>
        <span className={`text-xs font-mono ${theme.secondaryText}`}>7-Day Trailing Score</span>
      </div>

      <div className={`flex flex-col sm:flex-row items-center justify-between gap-6 ${isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-black/30 border-white/5'} p-4 rounded-xl border`}>
        {/* Grade Badge */}
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono font-black text-3xl shadow-xs ${badgeClass}`}>
            {grade}
          </div>
          <div>
            <h3 className={`font-mono text-xs font-bold ${theme.primaryText}`}>Discipline Grade</h3>
            <p className={`font-mono text-[11px] ${theme.secondaryText} mt-0.5 max-w-sm`}>
              {message}
            </p>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto font-mono text-xs">
          <div className={`${isLight ? 'bg-white border-neutral-200 shadow-xs' : 'bg-black/40 border-white/5'} p-2.5 rounded-lg border text-center`}>
            <span className={`text-[10px] ${theme.secondaryText} block mb-1`}>7D Spending</span>
            <span className={`font-bold ${underBudget ? (isLight ? 'text-emerald-700' : 'text-emerald-400') : (isLight ? 'text-rose-700' : 'text-rose-400')}`}>
              Rs. {past7DaysSpend.toLocaleString()}
            </span>
          </div>

          <div className={`${isLight ? 'bg-white border-neutral-200 shadow-xs' : 'bg-black/40 border-white/5'} p-2.5 rounded-lg border text-center`}>
            <span className={`text-[10px] ${theme.secondaryText} block mb-1`}>Tasks Done</span>
            <span className={`font-bold ${isLight ? 'text-amber-800' : 'text-amber-300'}`}>
              {taskCompletionRate}%
            </span>
          </div>

          <div className={`${isLight ? 'bg-white border-neutral-200 shadow-xs' : 'bg-black/40 border-white/5'} p-2.5 rounded-lg border text-center`}>
            <span className={`text-[10px] ${theme.secondaryText} block mb-1`}>Deep Work</span>
            <span className={`font-bold ${isLight ? 'text-blue-700' : 'text-blue-400'}`}>
              {totalFocusHours} hrs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
