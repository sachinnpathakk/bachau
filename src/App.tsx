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
  const [selectedPastDate, setSelectedPastDate] = useState<string | undefined>(undefined);
  const theme = THEMES[data.theme] || THEMES['kharcha-forest'];
  const isLight = !!theme.isLight;

  useEffect(() => {
    saveData(data);
  }, [data]);

  return (
    <div className={`min-h-screen ${theme.bgClass} ${theme.primaryText} font-sans transition-colors duration-200 selection:bg-[#ff6b35]/25 pb-16`}>
      {/* Sleek, Single-Line Header Navbar */}
      <Header 
        data={data} 
        setData={setData} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Main Workspace */}
      <main className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 space-y-6">

        {/* 1. Dashboard Tab: Focus on Daily Budget, Burn Rate, and 12-Month Heatmap */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Quick Expense Bar with Past Days & Dual Nepali/English Date Converter */}
            <ExpenseQuickBar 
              data={data} 
              setData={setData} 
              selectedPastDate={selectedPastDate} 
            />

            {/* Daily Burn Gauge & Velocity Cards */}
            <BudgetBurnGauge data={data} setData={setData} />

            {/* Exact Monkeytype 12-Month Activity Heatmap (Clickable days to log past expenses) */}
            <ActivityCalendar 
              data={data} 
              onSelectDate={(dateStr) => {
                setSelectedPastDate(dateStr);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />

            {/* Recent Expenses List */}
            <ExpenseLedger data={data} setData={setData} />
          </div>
        )}

        {/* 2. Ledger Tab: Analytics & Complete Transaction Logs */}
        {activeTab === 'ledger' && (
          <div className="space-y-6">
            <ExpenseQuickBar 
              data={data} 
              setData={setData} 
              selectedPastDate={selectedPastDate} 
            />
            <ExpenseAnalytics data={data} />
            <ExpenseLedger data={data} setData={setData} />
          </div>
        )}

        {/* 3. Focus & Goals Tab: Study Stopwatch & Daily To-Do Checklist */}
        {activeTab === 'focus' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TaskChecklist data={data} setData={setData} />
              <FocusTimeTracker data={data} setData={setData} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MilestonesSection data={data} setData={setData} />
              <BlocklistSection data={data} setData={setData} />
            </div>
          </div>
        )}

        {/* 4. Vault Tab: Genius Ideas & Reflections */}
        {activeTab === 'vault' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GeniusVault data={data} setData={setData} />
              <ProudMomentsSection data={data} setData={setData} />
            </div>
            <WeeklyScorecard data={data} />
            <Scratchpad data={data} setData={setData} />
          </div>
        )}

      </main>

      {/* Subtle Footer */}
      <footer className={`max-w-6xl mx-auto px-4 lg:px-6 mt-12 pt-4 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} flex items-center justify-between text-xs font-mono ${theme.secondaryText}`}>
        <span>bachau (बचाउ) • eBU</span>
        <span>Rs. 1,000 Cap • Dual BS/AD Auto-Convert • Past Days Logging Enabled</span>
      </footer>
    </div>
  );
}

export default App;
