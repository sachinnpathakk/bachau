import React from 'react';
import { AppData } from '../types';
import { THEMES } from '../utils/themes';
import { Award, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

interface WeeklyScorecardProps {
  data: AppData;
}

export const WeeklyScorecard: React.FC<WeeklyScorecardProps> = ({ data }) => {
  const theme = THEMES[data.theme];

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
  let badgeClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  let message = 'Elite execution! Flawless financial discipline and high output.';

  if (budgetRatio > 1.2 || taskCompletionRate < 50) {
    grade = 'C';
    badgeClass = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    message = 'Spending exceeded budget cap. Tighten discipline and eliminate leaks.';
  } else if (budgetRatio > 1.0 || taskCompletionRate < 70) {
    grade = 'B';
    badgeClass = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    message = 'Solid progress, but watch daily leakages over Rs 1,000.';
  } else if (budgetRatio > 0.85) {
    grade = 'A';
    badgeClass = 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    message = 'Strong week. Maintained budget limits while shipping daily priorities.';
  }

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
        <div className="flex items-center gap-2">
          <Award className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
            Weekly Discipline Scorecard & Audit
          </h2>
        </div>
        <span className="text-xs font-mono text-neutral-400">7-Day Trailing Score</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-black/30 p-4 rounded-xl border border-white/5">
        {/* Grade Badge */}
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono font-black text-3xl shadow-inner ${badgeClass}`}>
            {grade}
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold text-white">Discipline Grade</h3>
            <p className="font-mono text-[11px] text-neutral-400 mt-0.5 max-w-sm">
              {message}
            </p>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto font-mono text-xs">
          <div className="bg-black/40 p-2.5 rounded-lg border border-white/5 text-center">
            <span className="text-[10px] text-neutral-500 block mb-1">7D Spending</span>
            <span className={`font-bold ${underBudget ? 'text-emerald-400' : 'text-rose-400'}`}>
              Rs. {past7DaysSpend.toLocaleString()}
            </span>
          </div>

          <div className="bg-black/40 p-2.5 rounded-lg border border-white/5 text-center">
            <span className="text-[10px] text-neutral-500 block mb-1">Tasks Done</span>
            <span className="font-bold text-amber-300">
              {taskCompletionRate}%
            </span>
          </div>

          <div className="bg-black/40 p-2.5 rounded-lg border border-white/5 text-center">
            <span className="text-[10px] text-neutral-500 block mb-1">Deep Work</span>
            <span className="font-bold text-blue-400">
              {totalFocusHours} hrs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
