import { AppData, ExpenseItem, TaskItem, Milestone, GeniusIdea, BlockItem, ProudMoment, TimeBlock } from '../types';
import { getDualDate } from './nepaliDate';

const STORAGE_KEY = 'ebu_bachau_data_v1';
const LEGACY_STORAGE_KEY = 'ebu_kharchapani_data_v1';

export const getInitialData = (): AppData => {
  const today = getDualDate();
  
  const sampleExpenses: ExpenseItem[] = [
    {
      id: 'exp-1',
      name: 'Buff Steamed Momo & Hot Chia',
      amount: 180,
      category: 'Food',
      timestamp: Date.now() - 3600000 * 3,
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr
    },
    {
      id: 'exp-2',
      name: 'Public Bus Fare (Campus Commute)',
      amount: 45,
      category: 'Travel',
      timestamp: Date.now() - 3600000 * 5,
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr
    },
    {
      id: 'exp-3',
      name: 'TU CSIT Lab Notes & Printouts',
      amount: 120,
      category: 'College/Books',
      timestamp: Date.now() - 3600000 * 7,
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr
    }
  ];

  const sampleTasks: TaskItem[] = [
    {
      id: 'task-1',
      text: 'Review CSIT Physics & Digital Logic past papers',
      completed: true,
      priority: 'p1',
      createdAt: Date.now() - 7200000,
      completedAt: Date.now() - 3600000
    },
    {
      id: 'task-2',
      text: 'Polish Tailwind responsive layout for client landing page',
      completed: false,
      priority: 'p1',
      createdAt: Date.now() - 3600000
    },
    {
      id: 'task-3',
      text: 'Write high-converting headline variants with direct response CRO hooks',
      completed: false,
      priority: 'p2',
      createdAt: Date.now() - 1800000
    }
  ];

  const sampleMilestones: Milestone[] = [
    {
      id: 'mile-1',
      text: 'Finish B.Sc. CSIT internal exam prep with zero backlog',
      period: 'month',
      completed: false,
      deadline: 'End of Month'
    },
    {
      id: 'mile-2',
      text: 'Ship and launch bachau live on production',
      period: 'week',
      completed: true,
      deadline: 'This Sunday'
    },
    {
      id: 'mile-3',
      text: 'Average daily expense under Rs 750 NPR this week',
      period: 'week',
      completed: false,
      deadline: 'Weekly Review'
    }
  ];

  const sampleIdeas: GeniusIdea[] = [
    {
      id: 'idea-1',
      title: 'Monkeytype for Personal Wealth & Time',
      body: 'Gamify daily budget habits with keyboard combos, typing speed aesthetics, and visual reward streaks.',
      period: 'week',
      createdAt: Date.now() - 86400000,
      tags: ['SaaS', 'UI/UX', 'Product']
    },
    {
      id: 'idea-2',
      title: 'Micro-Interactions Sound Kit for Web Apps',
      body: 'Web Audio API synthesizer packaged as a drop-in Tailwind sound system without external audio file bloat.',
      period: 'month',
      createdAt: Date.now() - 172800000,
      tags: ['Frontend', 'Audio']
    }
  ];

  const sampleBlocklist: BlockItem[] = [
    {
      id: 'block-1',
      badHabit: 'Endless Instagram/YouTube scrolling before noon',
      trigger: 'Morning bed phone checking',
      replacementAction: 'Splash cold water, open VS Code & review 1 CSIT topic',
      isActive: true
    },
    {
      id: 'block-2',
      badHabit: 'Impulsive junk snacks over Rs 300 per sitting',
      trigger: 'Late afternoon boredom',
      replacementAction: 'Drink black tea / plain water, check Daily Burn Meter',
      isActive: true
    }
  ];

  const sampleProudMoments: ProudMoment[] = [
    {
      id: 'proud-1',
      dateStr: today.adDateStr,
      nepaliDateStr: today.bsDateStr,
      text: 'Stayed under Rs 500 total spend today and clocked 3 hours of deep coding.',
      createdAt: Date.now() - 1800000
    }
  ];

  const sampleTimeBlocks: TimeBlock[] = [
    {
      id: 'time-1',
      activity: 'Frontend Engineering & Polish',
      durationMinutes: 90,
      category: 'Frontend Dev',
      timestamp: Date.now() - 7200000
    },
    {
      id: 'time-2',
      activity: 'CSIT Coursework & Problem Sets',
      durationMinutes: 60,
      category: 'CSIT Study',
      timestamp: Date.now() - 3600000
    }
  ];

  return {
    dailyLimitNPR: 1000,
    monthlySavingsGoalNPR: 45000,
    expenses: sampleExpenses,
    tasks: sampleTasks,
    milestones: sampleMilestones,
    ideas: sampleIdeas,
    blocklist: sampleBlocklist,
    proudMoments: sampleProudMoments,
    timeBlocks: sampleTimeBlocks,
    scratchpad: `# bachau / eBU Notes\n\n- Daily budget strictly locked at Rs 1,000 NPR.\n- Track every cup of tea and bus ticket.\n- Build like an elite designer, ship like a pro.`,
    theme: 'bachau-forest',
    soundEnabled: true
  };
};

export const loadData = (): AppData => {
  const initial = getInitialData();
  if (typeof window === 'undefined') return initial;

  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(raw);

    // Safely merge with initial so no field is ever undefined or crashes React
    let theme = parsed.theme;
    if (theme === 'serika') theme = 'monkey-serika';
    if (theme === 'kharcha-forest') theme = 'bachau-forest';
    if (theme === 'kharcha-paper') theme = 'bachau-paper';
    if (!['bachau-forest', 'bachau-paper', 'kharcha-forest', 'kharcha-paper', 'monkey-cream', 'monkey-serika', 'carbon', 'dracula'].includes(theme)) {
      theme = 'bachau-forest';
    }

    const merged: AppData = {
      dailyLimitNPR: typeof parsed.dailyLimitNPR === 'number' ? parsed.dailyLimitNPR : initial.dailyLimitNPR,
      monthlySavingsGoalNPR: typeof parsed.monthlySavingsGoalNPR === 'number' ? parsed.monthlySavingsGoalNPR : 45000,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : initial.expenses,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : initial.tasks,
      milestones: Array.isArray(parsed.milestones) ? parsed.milestones : initial.milestones,
      ideas: Array.isArray(parsed.ideas) ? parsed.ideas : initial.ideas,
      blocklist: Array.isArray(parsed.blocklist) ? parsed.blocklist : initial.blocklist,
      proudMoments: Array.isArray(parsed.proudMoments) ? parsed.proudMoments : initial.proudMoments,
      timeBlocks: Array.isArray(parsed.timeBlocks) ? parsed.timeBlocks : initial.timeBlocks,
      scratchpad: typeof parsed.scratchpad === 'string' ? parsed.scratchpad : initial.scratchpad,
      theme: theme || 'bachau-forest',
      soundEnabled: parsed.soundEnabled ?? true
    };

    return merged;
  } catch (err) {
    console.error('Failed to load storage data, using defaults:', err);
    return initial;
  }
};

export const saveData = (data: AppData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save data:', err);
  }
};

export const exportDataJSON = (data: AppData) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bachau-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportExpensesCSV = (expenses: ExpenseItem[]) => {
  const header = 'ID,Name,Amount (NPR),Category,Date (AD),Date (BS),Timestamp\n';
  const rows = expenses.map(e => 
    `"${e.id}","${e.name.replace(/"/g, '""')}",${e.amount},"${e.category}","${e.dateStr}","${e.nepaliDateStr}",${e.timestamp}`
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bachau-expenses-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};
