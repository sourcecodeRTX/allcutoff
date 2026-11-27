export type CardTone = 'blue' | 'violet' | 'green' | 'amber' | 'pink';

export interface CardTheme {
  topAccent: string;
  iconBg: string;
  iconText: string;
  badgeBg: string;
  badgeText: string;
  titleHover: string;
  footerBg: string;
  footerText: string;
  scaleBadge: string;
  ctaBg: string;
  hoverBorder: string;
}

export const CARD_THEMES: Record<CardTone, CardTheme> = {
  blue: {
    topAccent: 'bg-blue-600',
    iconBg: 'bg-blue-100/90 border-blue-200',
    iconText: 'text-blue-700',
    badgeBg: 'bg-blue-50 border-blue-200',
    badgeText: 'text-blue-800',
    titleHover: 'group-hover:text-blue-700',
    footerBg: 'bg-blue-50/80 border-blue-200/75',
    footerText: 'text-slate-800',
    scaleBadge: 'border-blue-200 bg-white text-blue-800',
    ctaBg: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm',
    hoverBorder: 'hover:border-blue-500',
  },
  violet: {
    topAccent: 'bg-violet-600',
    iconBg: 'bg-violet-100/90 border-violet-200',
    iconText: 'text-violet-700',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-800',
    titleHover: 'group-hover:text-violet-700',
    footerBg: 'bg-violet-50/80 border-violet-200/75',
    footerText: 'text-slate-800',
    scaleBadge: 'border-violet-200 bg-white text-violet-800',
    ctaBg: 'bg-violet-600 hover:bg-violet-700 text-white shadow-sm',
    hoverBorder: 'hover:border-violet-500',
  },
  green: {
    topAccent: 'bg-emerald-600',
    iconBg: 'bg-emerald-100/90 border-emerald-200',
    iconText: 'text-emerald-700',
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-800',
    titleHover: 'group-hover:text-emerald-700',
    footerBg: 'bg-emerald-50/80 border-emerald-200/75',
    footerText: 'text-slate-800',
    scaleBadge: 'border-emerald-200 bg-white text-emerald-800',
    ctaBg: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm',
    hoverBorder: 'hover:border-emerald-500',
  },
  amber: {
    topAccent: 'bg-amber-600',
    iconBg: 'bg-amber-100/90 border-amber-300',
    iconText: 'text-amber-800',
    badgeBg: 'bg-amber-50 border-amber-300',
    badgeText: 'text-amber-900',
    titleHover: 'group-hover:text-amber-800',
    footerBg: 'bg-amber-50/85 border-amber-200/85',
    footerText: 'text-slate-800',
    scaleBadge: 'border-amber-300 bg-white text-amber-900',
    ctaBg: 'bg-amber-700 hover:bg-amber-800 text-white shadow-sm',
    hoverBorder: 'hover:border-amber-500',
  },
  pink: {
    topAccent: 'bg-rose-600',
    iconBg: 'bg-rose-100/90 border-rose-200',
    iconText: 'text-rose-700',
    badgeBg: 'bg-rose-50 border-rose-200',
    badgeText: 'text-rose-800',
    titleHover: 'group-hover:text-rose-700',
    footerBg: 'bg-rose-50/80 border-rose-200/75',
    footerText: 'text-slate-800',
    scaleBadge: 'border-rose-200 bg-white text-rose-800',
    ctaBg: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm',
    hoverBorder: 'hover:border-rose-500',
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

/**
 * Semantic classes for input scale pills ("out of 100", "out of 600", "Max 200", etc.):
 * - Standard 100-point / percentage inputs stay calm Brand Blue.
 * - Non-100 / multi-subject entrance scales (out of 600, 360, 300, 200, 180, 160, etc.)
 *   use Violet so students immediately notice a non-100 denominator.
 */
export function getInputScalePillClasses(max: number, unit?: string): string {
  const isHundredScale = max === 100 || (typeof unit === 'string' && unit.trim() === '%');
  return isHundredScale
    ? 'border border-blue-200 bg-blue-50 text-blue-800 font-semibold'
    : 'border border-violet-200 bg-violet-50 text-violet-800 font-semibold';
}

export function getRangeMaxPillClasses(max: number): string {
  return max === 100
    ? 'rounded border border-blue-200/80 bg-blue-50/90 px-1.5 py-0.5 font-semibold text-blue-800'
    : 'rounded border border-violet-200/80 bg-violet-50/90 px-1.5 py-0.5 font-semibold text-violet-800';
}
