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
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ledger' | 'focus' | 'vault'>('dashboard');
  const theme = THEMES[data.theme] || THEMES['kharcha-forest'];
  const isLight = !!theme.isLight;

  // Real-time automatic persistence
  useEffect(() => {
    saveData(data);
  }, [data]);

  return (
    <div className={`min-h-screen ${theme.bgClass} ${theme.primaryText} font-sans transition-colors duration-200 selection:bg-[#ff6b35]/25 pb-16`}>
      {/* 1. Top Navigation & Dual Date Engine */}
      <Header 
        data={data} 
        setData={setData} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 space-y-6">

        {/* Tab 1: Primary Command Dashboard */}
        {activeTab === 'dashboard' && (
          <>
            {/* Quick Expense Bar */}
            <ExpenseQuickBar data={data} setData={setData} />

            {/* Daily Burn Gauge + Spending Velocity + Savings Vault */}
            <BudgetBurnGauge data={data} setData={setData} />

            {/* Exact Monkeytype 12-Month Heatmap Calendar (Matching uploaded image) */}
            <ActivityCalendar data={data} />

            {/* Recent Transactions & Weekly Scorecard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ExpenseLedger data={data} setData={setData} />
              </div>
              <div className="space-y-6">
                <WeeklyScorecard data={data} />
                <ProudMomentsSection data={data} setData={setData} />
              </div>
            </div>
          </>
        )}

        {/* Tab 2: Detailed Ledger & Analytics */}
        {activeTab === 'ledger' && (
          <>
            <ExpenseQuickBar data={data} setData={setData} />
            <ExpenseAnalytics data={data} />
            <ExpenseLedger data={data} setData={setData} />
          </>
        )}

        {/* Tab 3: Execution, Focus & Goals */}
        {activeTab === 'focus' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TaskChecklist data={data} setData={setData} />
              <FocusTimeTracker data={data} setData={setData} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MilestonesSection data={data} setData={setData} />
              <BlocklistSection data={data} setData={setData} />
            </div>
          </>
        )}

        {/* Tab 4: The Genius Vault & Reflections */}
        {activeTab === 'vault' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GeniusVault data={data} setData={setData} />
              <ProudMomentsSection data={data} setData={setData} />
            </div>
            <Scratchpad data={data} setData={setData} />
          </>
        )}

      </main>

      {/* Footer */}
      <footer className={`max-w-7xl mx-auto px-4 lg:px-8 mt-12 pt-6 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} flex flex-col sm:flex-row items-center justify-between text-xs font-mono ${theme.secondaryText} gap-2`}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff6b35]" />
          <span>Kharcha Pani eBU</span> — Built with official Kharchapani & Monkeytype aesthetics.
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span>Nepal Standard Time (BS/AD)</span>
          <span>•</span>
          <span>Rs. 1,000 Cap Meter</span>
          <span>•</span>
          <span>100% Local-First Data Sovereignty</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
