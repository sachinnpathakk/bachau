import { ThemeType } from '../types';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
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

export const THEMES: Record<string, ThemeConfig> = {
  'bachau-forest': {
    id: 'bachau-forest',
    name: 'Bachau Forest (Default)',
    bgClass: 'bg-[#101b16]',
    cardBgClass: 'bg-[#182821]',
    borderClass: 'border-[#243c31]',
    accentText: 'text-[#ff6b35]',
    accentBg: 'bg-[#ff6b35]',
    accentBorder: 'border-[#ff6b35]',
    primaryText: 'text-[#f2f4f2]',
    secondaryText: 'text-[#859b91]'
  },
  'bachau-paper': {
    id: 'bachau-paper',
    name: 'Bachau Editorial Paper',
    bgClass: 'bg-[#f7f7f5]',
    cardBgClass: 'bg-[#ffffff]',
    borderClass: 'border-[#e8e8e5]',
    accentText: 'text-[#e75b25]',
    accentBg: 'bg-[#ff6b35]',
    accentBorder: 'border-[#ff6b35]',
    primaryText: 'text-[#171717]',
    secondaryText: 'text-[#737373]',
    isLight: true
  },
  'monkey-cream': {
    id: 'monkey-cream',
    name: 'Monkeytype Paper',
    bgClass: 'bg-[#d1cebf]',
    cardBgClass: 'bg-[#dedbd0]',
    borderClass: 'border-[#bcb9ab]',
    accentText: 'text-[#2b2b2b]',
    accentBg: 'bg-[#2b2b2b]',
    accentBorder: 'border-[#2b2b2b]',
    primaryText: 'text-[#232323]',
    secondaryText: 'text-[#6e6b61]',
    isLight: true
  },
  'monkey-serika': {
    id: 'monkey-serika',
    name: 'Monkeytype Serika Dark',
    bgClass: 'bg-[#323437]',
    cardBgClass: 'bg-[#2c2e31]',
    borderClass: 'border-[#434549]',
    accentText: 'text-[#e2b714]',
    accentBg: 'bg-[#e2b714]',
    accentBorder: 'border-[#e2b714]',
    primaryText: 'text-[#d1d0c5]',
    secondaryText: 'text-[#646669]'
  },
  'carbon': {
    id: 'carbon',
    name: 'Carbon Minimal',
    bgClass: 'bg-[#141414]',
    cardBgClass: 'bg-[#1f1f1f]',
    borderClass: 'border-[#2f2f2f]',
    accentText: 'text-[#f66e0d]',
    accentBg: 'bg-[#f66e0d]',
    accentBorder: 'border-[#f66e0d]',
    primaryText: 'text-[#f4f4f4]',
    secondaryText: 'text-[#757575]'
  },
  'dracula': {
    id: 'dracula',
    name: 'Dracula Midnight',
    bgClass: 'bg-[#1e1f29]',
    cardBgClass: 'bg-[#282a36]',
    borderClass: 'border-[#44475a]',
    accentText: 'text-[#bd93f9]',
    accentBg: 'bg-[#bd93f9]',
    accentBorder: 'border-[#bd93f9]',
    primaryText: 'text-[#f8f8f2]',
    secondaryText: 'text-[#6272a4]'
  }
};

// Aliases for backwards compatibility
THEMES['kharcha-forest'] = THEMES['bachau-forest'];
THEMES['kharcha-paper'] = THEMES['bachau-paper'];
THEMES['serika'] = THEMES['monkey-serika'];

export const getSafeTheme = (themeId?: string): ThemeConfig => {
  if (!themeId) return THEMES['bachau-forest'];
  if (themeId === 'kharcha-forest') return THEMES['bachau-forest'];
  if (themeId === 'kharcha-paper') return THEMES['bachau-paper'];
  if (themeId === 'serika') return THEMES['monkey-serika'];
  return THEMES[themeId] || THEMES['bachau-forest'];
};
