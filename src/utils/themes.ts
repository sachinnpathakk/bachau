import { ThemeType } from '../types';

export interface ThemeConfig {
  id: ThemeType;
  num: string;
  name: string;
  colors: {
    bg: string;
    card: string;
    accent: string;
  };
  bgClass: string;
  cardBgClass: string;
  borderClass: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  secondaryText: string;
  primaryText: string;
  isLight?: boolean;
}

// Exactly 12 clean, distinct themes matching the user's master design palette
export const THEMES_LIST: ThemeConfig[] = [
  {
    num: '01',
    id: 'dusk-sunset',
    name: 'Dusk Blue & Sunset Orange',
    colors: { bg: '#0c1222', card: '#16223d', accent: '#ff6b35' },
    bgClass: 'bg-[#0c1222]',
    cardBgClass: 'bg-[#16223d]',
    borderClass: 'border-[#22355c]',
    accentText: 'text-[#ff6b35]',
    accentBg: 'bg-[#ff6b35]',
    accentBorder: 'border-[#ff6b35]',
    primaryText: 'text-[#f1f5f9]',
    secondaryText: 'text-[#94a3b8]'
  },
  {
    num: '02',
    id: 'oxford-cyan',
    name: 'Oxford Red & Electric Cyan',
    colors: { bg: '#16080b', card: '#250e14', accent: '#00f2fe' },
    bgClass: 'bg-[#16080b]',
    cardBgClass: 'bg-[#250e14]',
    borderClass: 'border-[#3f1922]',
    accentText: 'text-[#00f2fe]',
    accentBg: 'bg-[#00f2fe]',
    accentBorder: 'border-[#00f2fe]',
    primaryText: 'text-[#ffd6ba]',
    secondaryText: 'text-[#b88c7b]'
  },
  {
    num: '03',
    id: 'chalk-acid',
    name: 'Chalk, Ink & Acid Green',
    colors: { bg: '#f4f4f0', card: '#ffffff', accent: '#ccff00' },
    bgClass: 'bg-[#f4f4f0]',
    cardBgClass: 'bg-[#ffffff]',
    borderClass: 'border-[#dcdcd4]',
    accentText: 'text-[#657d00]',
    accentBg: 'bg-[#ccff00]',
    accentBorder: 'border-[#ccff00]',
    primaryText: 'text-[#090a0c]',
    secondaryText: 'text-[#5f6368]',
    isLight: true
  },
  {
    num: '04',
    id: 'midnight-gold',
    name: 'Midnight & Golden Yellow',
    colors: { bg: '#08080a', card: '#141418', accent: '#facc15' },
    bgClass: 'bg-[#08080a]',
    cardBgClass: 'bg-[#141418]',
    borderClass: 'border-[#282830]',
    accentText: 'text-[#facc15]',
    accentBg: 'bg-[#facc15]',
    accentBorder: 'border-[#facc15]',
    primaryText: 'text-[#ffffff]',
    secondaryText: 'text-[#9ca3af]'
  },
  {
    num: '05',
    id: 'ivory-neon',
    name: 'Soft Ivory & Neon Green',
    colors: { bg: '#f7f5ed', card: '#ffffff', accent: '#00ff88' },
    bgClass: 'bg-[#f7f5ed]',
    cardBgClass: 'bg-[#ffffff]',
    borderClass: 'border-[#e4e0d4]',
    accentText: 'text-[#008f4c]',
    accentBg: 'bg-[#00ff88]',
    accentBorder: 'border-[#00ff88]',
    primaryText: 'text-[#090a0d]',
    secondaryText: 'text-[#64748b]',
    isLight: true
  },
  {
    num: '06',
    id: 'teal-coral',
    name: 'Deep Teal & Coral Orange',
    colors: { bg: '#051515', card: '#0c2222', accent: '#ff6f59' },
    bgClass: 'bg-[#051515]',
    cardBgClass: 'bg-[#0c2222]',
    borderClass: 'border-[#193a3a]',
    accentText: 'text-[#ff6f59]',
    accentBg: 'bg-[#ff6f59]',
    accentBorder: 'border-[#ff6f59]',
    primaryText: 'text-[#faf7f2]',
    secondaryText: 'text-[#7d9e9e]'
  },
  {
    num: '07',
    id: 'burgundy-amber',
    name: 'Burgundy & Amber Yellow',
    colors: { bg: '#14070e', card: '#240c19', accent: '#f59e0b' },
    bgClass: 'bg-[#14070e]',
    cardBgClass: 'bg-[#240c19]',
    borderClass: 'border-[#42172f]',
    accentText: 'text-[#f59e0b]',
    accentBg: 'bg-[#f59e0b]',
    accentBorder: 'border-[#f59e0b]',
    primaryText: 'text-[#fdfbf7]',
    secondaryText: 'text-[#b3859e]'
  },
  {
    num: '08',
    id: 'sapphire-pink',
    name: 'Sapphire & Lipstick Pink',
    colors: { bg: '#060b18', card: '#0f1730', accent: '#ff2a6d' },
    bgClass: 'bg-[#060b18]',
    cardBgClass: 'bg-[#0f1730]',
    borderClass: 'border-[#1c2a52]',
    accentText: 'text-[#ff2a6d]',
    accentBg: 'bg-[#ff2a6d]',
    accentBorder: 'border-[#ff2a6d]',
    primaryText: 'text-[#e8ecef]',
    secondaryText: 'text-[#8da0c4]'
  },
  {
    num: '09',
    id: 'indigo-moss-pink',
    name: 'Indigo, Moss & Ultra Pink',
    colors: { bg: '#0a0c20', card: '#141838', accent: '#ff1493' },
    bgClass: 'bg-[#0a0c20]',
    cardBgClass: 'bg-[#141838]',
    borderClass: 'border-[#262c5e]',
    accentText: 'text-[#ff1493]',
    accentBg: 'bg-[#ff1493]',
    accentBorder: 'border-[#ff1493]',
    primaryText: 'text-[#f1f3fa]',
    secondaryText: 'text-[#4ade80]'
  },
  {
    num: '10',
    id: 'bottle-vermilion',
    name: 'Bottle Green & Vermilion',
    colors: { bg: '#05140d', card: '#0c2419', accent: '#ff3e24' },
    bgClass: 'bg-[#05140d]',
    cardBgClass: 'bg-[#0c2419]',
    borderClass: 'border-[#17402d]',
    accentText: 'text-[#ff3e24]',
    accentBg: 'bg-[#ff3e24]',
    accentBorder: 'border-[#ff3e24]',
    primaryText: 'text-[#f4f1ea]',
    secondaryText: 'text-[#7da690]'
  },
  {
    num: '11',
    id: 'terracotta-cobalt',
    name: 'Terracotta & Cobalt',
    colors: { bg: '#160b08', card: '#29140f', accent: '#3b82f6' },
    bgClass: 'bg-[#160b08]',
    cardBgClass: 'bg-[#29140f]',
    borderClass: 'border-[#44231b]',
    accentText: 'text-[#3b82f6]',
    accentBg: 'bg-[#3b82f6]',
    accentBorder: 'border-[#3b82f6]',
    primaryText: 'text-[#e6dfd5]',
    secondaryText: 'text-[#b08b80]'
  },
  {
    num: '12',
    id: 'indigo-celadon-gold',
    name: 'Indigo, Celadon & Gold',
    colors: { bg: '#0a0c1e', card: '#141838', accent: '#fbbf24' },
    bgClass: 'bg-[#0a0c1e]',
    cardBgClass: 'bg-[#141838]',
    borderClass: 'border-[#272d5c]',
    accentText: 'text-[#fbbf24]',
    accentBg: 'bg-[#fbbf24]',
    accentBorder: 'border-[#fbbf24]',
    primaryText: 'text-[#f0f4f2]',
    secondaryText: 'text-[#88b39e]'
  }
];

// Map of 12 themes with Proxy fallback so THEMES[anyKey] is NEVER undefined
const rawThemesMap = THEMES_LIST.reduce((acc, t) => {
  acc[t.id] = t;
  return acc;
}, {} as Record<string, ThemeConfig>);

export const THEMES: Record<string, ThemeConfig> = new Proxy(rawThemesMap, {
  get(target, prop: string) {
    if (typeof prop === 'string' && prop in target) {
      return target[prop];
    }
    return getSafeTheme(typeof prop === 'string' ? prop : undefined);
  }
});

// Safe getter with fallback mapping for legacy names
export const getSafeTheme = (themeId?: string): ThemeConfig => {
  if (!themeId) return THEMES_LIST[0]; // 01 Dusk Blue & Sunset Orange (DEFAULT)
  
  // Legacy aliases mapped cleanly without repeating in dropdown
  if (themeId === 'bachau-forest' || themeId === 'kharcha-forest') return THEMES['dusk-sunset'] || THEMES_LIST[0];
  if (themeId === 'bachau-paper' || themeId === 'kharcha-paper') return THEMES['chalk-acid'] || THEMES_LIST[2];
  if (themeId === 'monkey-serika' || themeId === 'serika') return THEMES['midnight-gold'] || THEMES_LIST[3];
  if (themeId === 'monkey-cream') return THEMES['chalk-acid'] || THEMES_LIST[2];
  if (themeId === 'carbon') return THEMES['midnight-gold'] || THEMES_LIST[3];
  if (themeId === 'dracula') return THEMES['indigo-moss-pink'] || THEMES_LIST[8];
  
  return THEMES[themeId] || THEMES_LIST[0];
};
