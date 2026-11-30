import React, { useState, useEffect } from 'react';
import { AppData } from './types';
import { loadData, saveData } from './utils/storage';
import { THEMES } from './utils/themes';
import { Header } from './components/Header';
import { ExpenseQuickBar } from './components/ExpenseQuickBar';
import { BudgetBurnGauge } from './components/BudgetBurnGauge';
import { ExpenseAnalytics } from './components/ExpenseAnalytics';
import { ExpenseLedger } from './components/ExpenseLedger';
import { FocusTimeTracker } from './components/FocusTimeTracker';
import { TaskChecklist } from './components/TaskChecklist';
import { MilestonesSection } from './components/MilestonesSection';
import { GeniusVault } from './components/GeniusVault';
import { BlocklistSection } from './components/BlocklistSection';
import { ProudMomentsSection } from './components/ProudMomentsSection';
import { ActivityCalendar } from './components/ActivityCalendar';
import { Scratchpad } from './components/Scratchpad';
import { WeeklyScorecard } from './components/WeeklyScorecard';

export function App() {
  const [data, setData] = useState<AppData>(() => loadData());
  const theme = THEMES[data.theme] || THEMES.serika;

  // Real-time automatic persistence
  useEffect(() => {
    saveData(data);
  }, [data]);

  return (
    <div className={`min-h-screen ${theme.bgClass} text-neutral-100 font-sans transition-colors duration-200 selection:bg-amber-400/20 pb-16`}>
      {/* 1. Top Navigation & Dual Date Engine */}
      <Header data={data} setData={setData} />

      {/* Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 space-y-6">
        
        {/* 2. Zen Quick Expense Logger Bar (Monkeytype Hotkey '/') */}
        <ExpenseQuickBar data={data} setData={setData} />

        {/* 3. Daily Burn Gauge, Spending Velocity, & Savings Vault */}
        <BudgetBurnGauge data={data} setData={setData} />

        {/* 4. 7-Day Expense Analytics & Category Breakdown Chart */}
        <ExpenseAnalytics data={data} />

        {/* 5. Interactive Expense Ledger */}
        <ExpenseLedger data={data} setData={setData} />

        {/* 6. Execution Grid: To-Do Checklist + Focus Stopwatch */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TaskChecklist data={data} setData={setData} />
          <FocusTimeTracker data={data} setData={setData} />
        </div>

        {/* 7. Targets & Anti-Distraction Guardrails */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MilestonesSection data={data} setData={setData} />
          <BlocklistSection data={data} setData={setData} />
        </div>

        {/* 8. Genius Ideas Vault & Daily Victory Reflections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GeniusVault data={data} setData={setData} />
          <ProudMomentsSection data={data} setData={setData} />
        </div>

        {/* 9. Calendar Heatmap & Scratchpad Journal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivityCalendar data={data} />
          <Scratchpad data={data} setData={setData} />
        </div>

        {/* 10. Weekly Retrospective & Discipline Scorecard */}
        <WeeklyScorecard data={data} />
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 lg:px-8 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 gap-2">
        <div>
          <span>eBU • kharchapani</span> — Built for ruthless focus, financial clarity & daily momentum.
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span>Dual BS/AD Calendar</span>
          <span>•</span>
          <span>IndexedDB Local-First</span>
          <span>•</span>
          <span>Nepal Standard Rs 1,000 Cap</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
