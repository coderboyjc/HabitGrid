import { ThemeColor } from './types';
import { 
  Activity, Book, Droplets, Dumbbell, Flame, 
  Heart, Moon, Sun, Zap, Coffee, Briefcase, 
  Music, Smile, Star, Target 
} from 'lucide-react';

export const COLORS: Record<ThemeColor, { base: string; bg: string; text: string; hover: string; ring: string; fill: string; empty: string }> = {
  emerald: {
    base: 'bg-emerald-500',
    bg: 'bg-emerald-100 dark:bg-emerald-900/20',
    text: 'text-emerald-600 dark:text-emerald-400',
    hover: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/30',
    ring: 'ring-emerald-500',
    fill: 'bg-emerald-500',
    empty: 'bg-emerald-100/50 dark:bg-emerald-900/20',
  },
  blue: {
    base: 'bg-blue-500',
    bg: 'bg-blue-100 dark:bg-blue-900/20',
    text: 'text-blue-600 dark:text-blue-400',
    hover: 'hover:bg-blue-50 dark:hover:bg-blue-900/30',
    ring: 'ring-blue-500',
    fill: 'bg-blue-500',
    empty: 'bg-blue-100/50 dark:bg-blue-900/20',
  },
  rose: {
    base: 'bg-rose-500',
    bg: 'bg-rose-100 dark:bg-rose-900/20',
    text: 'text-rose-600 dark:text-rose-400',
    hover: 'hover:bg-rose-50 dark:hover:bg-rose-900/30',
    ring: 'ring-rose-500',
    fill: 'bg-rose-500',
    empty: 'bg-rose-100/50 dark:bg-rose-900/20',
  },
  amber: {
    base: 'bg-amber-500',
    bg: 'bg-amber-100 dark:bg-amber-900/20',
    text: 'text-amber-600 dark:text-amber-400',
    hover: 'hover:bg-amber-50 dark:hover:bg-amber-900/30',
    ring: 'ring-amber-500',
    fill: 'bg-amber-500',
    empty: 'bg-amber-100/50 dark:bg-amber-900/20',
  },
  violet: {
    base: 'bg-violet-500',
    bg: 'bg-violet-100 dark:bg-violet-900/20',
    text: 'text-violet-600 dark:text-violet-400',
    hover: 'hover:bg-violet-50 dark:hover:bg-violet-900/30',
    ring: 'ring-violet-500',
    fill: 'bg-violet-500',
    empty: 'bg-violet-100/50 dark:bg-violet-900/20',
  },
  slate: {
    base: 'bg-slate-500',
    bg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-600 dark:text-slate-400',
    hover: 'hover:bg-slate-50 dark:hover:bg-slate-800/50',
    ring: 'ring-slate-500',
    fill: 'bg-slate-500',
    empty: 'bg-slate-200 dark:bg-slate-800',
  },
};

export const ICONS = {
  activity: Activity,
  book: Book,
  droplets: Droplets,
  dumbbell: Dumbbell,
  flame: Flame,
  heart: Heart,
  moon: Moon,
  sun: Sun,
  zap: Zap,
  coffee: Coffee,
  briefcase: Briefcase,
  music: Music,
  smile: Smile,
  star: Star,
  target: Target,
};
