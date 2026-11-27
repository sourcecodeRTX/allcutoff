export type CardTone = 'blue' | 'violet' | 'green' | 'amber' | 'pink';

export interface CardTheme {
  iconBg: string;
  iconText: string;
  badgeBg: string;
  badgeText: string;
  footerBg: string;
  footerText: string;
  ctaBg: string;
  hoverBorder: string;
}

export const CARD_THEMES: Record<CardTone, CardTheme> = {
  blue: {
    iconBg: 'bg-blue-50 border-blue-100',
    iconText: 'text-blue-600',
    badgeBg: 'bg-blue-50/90 border-blue-200/70',
    badgeText: 'text-blue-700',
    footerBg: 'bg-blue-50/60 border-blue-100/80',
    footerText: 'text-slate-700',
    ctaBg: 'bg-blue-600 hover:bg-blue-700 text-white',
    hoverBorder: 'hover:border-blue-300',
  },
  violet: {
    iconBg: 'bg-violet-50 border-violet-100',
    iconText: 'text-violet-600',
    badgeBg: 'bg-violet-50/90 border-violet-200/70',
    badgeText: 'text-violet-700',
    footerBg: 'bg-violet-50/60 border-violet-100/80',
    footerText: 'text-slate-700',
    ctaBg: 'bg-violet-600 hover:bg-violet-700 text-white',
    hoverBorder: 'hover:border-violet-300',
  },
  green: {
    iconBg: 'bg-emerald-50 border-emerald-100',
    iconText: 'text-emerald-600',
    badgeBg: 'bg-emerald-50/90 border-emerald-200/70',
    badgeText: 'text-emerald-700',
    footerBg: 'bg-emerald-50/60 border-emerald-100/80',
    footerText: 'text-slate-700',
    ctaBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    hoverBorder: 'hover:border-emerald-300',
  },
  amber: {
    iconBg: 'bg-amber-50 border-amber-100',
    iconText: 'text-amber-600',
    badgeBg: 'bg-amber-50/90 border-amber-200/70',
    badgeText: 'text-amber-800',
    footerBg: 'bg-amber-50/70 border-amber-100/90',
    footerText: 'text-slate-700',
    ctaBg: 'bg-amber-200/85 hover:bg-amber-300/90 text-amber-950',
    hoverBorder: 'hover:border-amber-300',
  },
  pink: {
    iconBg: 'bg-pink-50 border-pink-100',
    iconText: 'text-pink-600',
    badgeBg: 'bg-pink-50/90 border-pink-200/70',
    badgeText: 'text-pink-700',
    footerBg: 'bg-pink-50/60 border-pink-100/80',
    footerText: 'text-slate-700',
    ctaBg: 'bg-pink-200/80 hover:bg-pink-300/85 text-pink-950',
    hoverBorder: 'hover:border-pink-300',
  },
};

const CUTOFF_CATEGORY_TONE: Record<string, CardTone> = {
  engineering: 'blue',
  'state-entrance': 'violet',
  agriculture: 'green',
  'university-admission': 'amber',
  medical: 'pink',
};

export function getCutoffCardTheme(categorySlug: string): CardTheme {
  return CARD_THEMES[CUTOFF_CATEGORY_TONE[categorySlug] ?? 'blue'];
}

export function getAcademicCardTheme(toolType: string, universityKey?: string): CardTheme {
  if (universityKey === 'vit') return CARD_THEMES.violet;
  if (universityKey === 'ktu') return CARD_THEMES.green;
  if (universityKey === 'vtu') return CARD_THEMES.amber;
  if (universityKey === 'anna-university') return CARD_THEMES.pink;

  const byTool: Record<string, CardTone> = {
    cgpa: 'blue',
    sgpa: 'blue',
    'sgpa-to-cgpa': 'violet',
    'cgpa-to-percentage': 'green',
    'marks-percentage': 'amber',
    attendance: 'green',
    percentile: 'violet',
    'negative-marking': 'pink',
  };

  return CARD_THEMES[byTool[toolType] ?? 'blue'];
}
