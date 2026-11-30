export interface ExpenseItem {
  id: string;
  name: string;
  amount: number; // in Nepalese Rupees (NPR)
  category: 'Food' | 'Travel' | 'College/Books' | 'Tech/Sub' | 'Health' | 'Misc';
  timestamp: number;
  dateStr: string; // YYYY-MM-DD (AD)
  nepaliDateStr: string; // e.g. 2083-08-15
}

export interface TaskItem {
  id: string;
  text: string;
  completed: boolean;
  priority: 'p1' | 'p2' | 'p3';
  createdAt: number;
  completedAt?: number;
}

export interface Milestone {
  id: string;
  text: string;
  period: 'week' | 'month';
  completed: boolean;
  deadline?: string;
}

export interface GeniusIdea {
  id: string;
  title: string;
  body: string;
  period: 'week' | 'month';
  createdAt: number;
  tags: string[];
}

export interface BlockItem {
  id: string;
  badHabit: string;
  trigger: string;
  replacementAction: string;
  isActive: boolean;
}

export interface ProudMoment {
  id: string;
  dateStr: string;
  nepaliDateStr: string;
  text: string;
  createdAt: number;
}

export interface TimeBlock {
  id: string;
  activity: string;
  durationMinutes: number;
  category: 'CSIT Study' | 'Frontend Dev' | 'Direct Response' | 'Exercise' | 'Deep Work';
  timestamp: number;
}

export type ThemeType =
  | 'dusk-sunset'
  | 'oxford-cyan'
  | 'chalk-acid'
  | 'midnight-gold'
  | 'ivory-neon'
  | 'teal-coral'
  | 'burgundy-amber'
  | 'sapphire-pink'
  | 'indigo-moss-pink'
  | 'bottle-vermilion'
  | 'terracotta-cobalt'
  | 'indigo-celadon-gold'
  | 'bachau-forest'
  | 'bachau-paper'
  | 'monkey-serika'
  | 'carbon'
  | string;

export interface AppData {
  dailyLimitNPR: number; // default 1000
  monthlySavingsGoalNPR: number; // custom ultimate monthly savings goal, e.g. 45000
  expenses: ExpenseItem[];
  tasks: TaskItem[];
  milestones: Milestone[];
  ideas: GeniusIdea[];
  blocklist: BlockItem[];
  proudMoments: ProudMoment[];
  timeBlocks: TimeBlock[];
  scratchpad: string;
  theme: ThemeType;
  soundEnabled: boolean;
}
