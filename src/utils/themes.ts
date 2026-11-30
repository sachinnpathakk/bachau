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
}

export const THEMES: Record<ThemeType, ThemeConfig> = {
  serika: {
    id: 'serika',
    name: 'Serika Dark (Monkeytype)',
    bgClass: 'bg-[#25272a]',
    cardBgClass: 'bg-[#2c2e31]',
    borderClass: 'border-[#3f4145]',
    accentText: 'text-[#e2b714]',
    accentBg: 'bg-[#e2b714]',
    accentBorder: 'border-[#e2b714]',
    primaryText: 'text-[#e6e5db]',
    secondaryText: 'text-[#7e8185]'
  },
  carbon: {
    id: 'carbon',
    name: 'Carbon Minimal',
    bgClass: 'bg-[#161616]',
    cardBgClass: 'bg-[#222222]',
    borderClass: 'border-[#333333]',
    accentText: 'text-[#f66e0d]',
    accentBg: 'bg-[#f66e0d]',
    accentBorder: 'border-[#f66e0d]',
    primaryText: 'text-[#f4f4f4]',
    secondaryText: 'text-[#707070]'
  },
  dracula: {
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
  },
  nord: {
    id: 'nord',
    name: 'Nordic Frost',
    bgClass: 'bg-[#242933]',
    cardBgClass: 'bg-[#2e3440]',
    borderClass: 'border-[#434c5e]',
    accentText: 'text-[#88c0d0]',
    accentBg: 'bg-[#88c0d0]',
    accentBorder: 'border-[#88c0d0]',
    primaryText: 'text-[#eceff4]',
    secondaryText: 'text-[#7b88a1]'
  },
  matrix: {
    id: 'matrix',
    name: 'Matrix Terminal',
    bgClass: 'bg-[#060a08]',
    cardBgClass: 'bg-[#0f1712]',
    borderClass: 'border-[#1b3824]',
    accentText: 'text-[#00ff66]',
    accentBg: 'bg-[#00ff66]',
    accentBorder: 'border-[#00ff66]',
    primaryText: 'text-[#85e89d]',
    secondaryText: 'text-[#2e6840]'
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    bgClass: 'bg-[#0d0918]',
    cardBgClass: 'bg-[#18112c]',
    borderClass: 'border-[#2d1f52]',
    accentText: 'text-[#00f0ff]',
    accentBg: 'bg-[#00f0ff]',
    accentBorder: 'border-[#00f0ff]',
    primaryText: 'text-[#ffe600]',
    secondaryText: 'text-[#8c74bd]'
  }
};
