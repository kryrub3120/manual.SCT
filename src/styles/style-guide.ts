// Style Guide - Soccer Talent Predictor Manual
// Reusable constants and utility classes for consistent styling

export const COLORS = {
  // Accent colors
  accent: '#f97316',
  accentDark: '#ea580c',
  accentLight: '#fed7aa',

  // Dark theme colors
  darkPrimary: '#0f0f0f',
  darkSecondary: '#1a1a1a',
  darkTertiary: '#262626',

  // Text colors
  textPrimary: '#ffffff',
  textSecondary: '#d4d4d8',
  textTertiary: '#a1a1aa',
} as const;

export const SHADOWS = {
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  card: 'shadow-lg shadow-black/20',
} as const;

export const SPACING = {
  xs: 'space-x-2',
  sm: 'space-x-3',
  md: 'space-x-4',
  lg: 'space-x-6',
  xl: 'space-x-8',
} as const;

export const TEXT_SIZES = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
} as const;

export const CARD_STYLES = {
  base: 'bg-dark-secondary/50 backdrop-blur-sm rounded-xl border border-white/10',
  hover: 'hover:bg-dark-tertiary/50 transition-colors duration-200',
  padding: 'p-6',
  header: 'border-b border-dark-tertiary pb-4 mb-4',
} as const;

export const LAYOUT_STYLES = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  sidebar: 'w-64 bg-dark-secondary border-r border-gray-600',
  navbar: 'h-16 bg-dark-primary border-b border-gray-600',
  content: 'flex-1 overflow-auto',
} as const;

export const NAVIGATION_STYLES = {
  link: 'flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200',
  linkActive: 'bg-accent text-white',
  linkInactive: 'text-dark-secondary hover:text-dark-primary hover:bg-dark-tertiary',
  linkIcon: 'h-5 w-5 mr-3',
} as const;

// Utility functions for combining styles
export const combineStyles = (...styles: string[]): string => {
  return styles.join(' ');
};

export const createCardClass = (variant: 'base' | 'hover' = 'base'): string => {
  return combineStyles(CARD_STYLES.base, CARD_STYLES.padding, variant === 'hover' ? CARD_STYLES.hover : '');
};

export const createNavLinkClass = (isActive: boolean): string => {
  return combineStyles(
    NAVIGATION_STYLES.link,
    isActive ? NAVIGATION_STYLES.linkActive : NAVIGATION_STYLES.linkInactive
  );
};
