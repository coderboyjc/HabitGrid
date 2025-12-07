export type Frequency = 'daily' | 'weekly' | 'weekdays';

export type ThemeColor =
  | 'emerald'
  | 'blue'
  | 'rose'
  | 'amber'
  | 'violet'
  | 'slate'
  | 'pink'
  | 'teal'
  | 'indigo'
  | 'yellow'
  | 'fuchsia'
  | 'cyan'
  | 'lime';

export interface Habit {
  id: string;
  name: string;
  description?: string;
  icon: string;
  color: ThemeColor;
  frequency: Frequency;
  createdAt: string; // ISO Date string
  logs: Record<string, boolean>; // Key is YYYY-MM-DD, value is completion status
}

export interface DateStat {
  date: Date;
  dateString: string; // YYYY-MM-DD
  completed: boolean;
}
