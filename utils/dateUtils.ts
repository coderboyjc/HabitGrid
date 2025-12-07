import { Habit } from '../types';

export const formatDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getLast365Days = (): Date[] => {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    dates.push(d);
  }
  return dates;
};

export const getMonthDays = (date: Date): Date[] => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const days: Date[] = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Fill previous month days to start on Sunday
  const startDayOfWeek = firstDay.getDay();
  for (let i = startDayOfWeek; i > 0; i--) {
    const d = new Date(year, month, 1 - i);
    days.push(d);
  }

  // Current month
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }
  
  return days;
};

export const getWeekDays = (date: Date): Date[] => {
  const days: Date[] = [];
  const current = new Date(date);
  const day = current.getDay();
  const diff = current.getDate() - day + (day === 0 ? -6 : 1); // Adjust when week starts
  
  // Starting from Sunday for display consistency with Heatmap
  const startOfWeek = new Date(current.setDate(current.getDate() - current.getDay()));

  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    days.push(d);
  }
  return days;
};

export const calculateStreak = (habit: Habit): { current: number; longest: number } => {
  const logs = Object.keys(habit.logs).filter(k => habit.logs[k]).sort();
  if (logs.length === 0) return { current: 0, longest: 0 };

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  // Check current streak (working backwards from today)
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  
  const todayKey = formatDateKey(today);
  const yesterdayKey = formatDateKey(yesterday);

  // If checked today, start streak at 1, else 0 (unless checked yesterday)
  if (habit.logs[todayKey]) {
    currentStreak = 1;
  } else if (habit.logs[yesterdayKey]) {
    // If not today but yesterday, streak is alive
    // We'll calculate it in the loop below
  } else {
    currentStreak = 0;
  }

  // Calculate generic streaks
  // Convert keys to timestamps for easy math
  const timestamps = logs.map(l => new Date(l).getTime());
  
  // Find longest
  let lastTime = timestamps[0];
  tempStreak = 1;
  let max = 1;

  for (let i = 1; i < timestamps.length; i++) {
    const time = timestamps[i];
    const diff = (time - lastTime) / (1000 * 3600 * 24);
    
    if (diff === 1) {
      tempStreak++;
    } else {
      tempStreak = 1;
    }
    if (tempStreak > max) max = tempStreak;
    lastTime = time;
  }
  longestStreak = max;

  // Recalculate current accurately from end
  let streak = 0;
  let checkDate = new Date();
  // Allow streak to persist if missed today but done yesterday
  if (!habit.logs[formatDateKey(checkDate)]) {
     checkDate.setDate(checkDate.getDate() - 1);
     if (!habit.logs[formatDateKey(checkDate)]) {
         return { current: 0, longest: longestStreak };
     }
  }

  while (true) {
    const key = formatDateKey(checkDate);
    if (habit.logs[key]) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return { current: streak, longest: longestStreak };
};
