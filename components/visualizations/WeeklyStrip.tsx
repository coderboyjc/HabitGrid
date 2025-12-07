import React from 'react';
import { Habit } from '../../types';
import { formatDateKey, getWeekDays } from '../../utils/dateUtils';
import { COLORS } from '../../constants';
import { Check } from 'lucide-react';

interface WeeklyStripProps {
  habit: Habit;
  onToggle: (date: Date) => void;
  compact?: boolean;
}

const WeeklyStrip: React.FC<WeeklyStripProps> = ({ habit, onToggle, compact = false }) => {
  const days = getWeekDays(new Date());
  const todayKey = formatDateKey(new Date());
  const today = new Date();
  const isFuture = (d: Date) => {
    const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const td = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return dd.getTime() > td.getTime();
  };

  return (
    <div className="w-full h-[105px] flex items-center">
      {days.map((date) => {
        const dateKey = formatDateKey(date);
        const isCompleted = habit.logs[dateKey];
        const theme = COLORS[habit.color];
        const isToday = todayKey === dateKey;
        const dayName = date.toLocaleString('default', { weekday: 'narrow' });

        const iconSize = compact ? 14 : 16;

        const future = isFuture(date);

        return (
          <div key={dateKey} className="flex flex-col items-center gap-2 flex-1">
            <span className={`text-[10px] font-medium uppercase ${isToday ? theme.text : 'text-zinc-400'}`}>
              {dayName}
            </span>
            <button
              onClick={() => { if (!future) onToggle(date); }}
              disabled={future}
              className={`
                w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-all duration-300 rounded-xl
                ${isCompleted 
                  ? `${theme.fill} text-white shadow-sm scale-100` 
                  : `bg-zinc-100 dark:bg-zinc-800 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600`}
                ${isToday && !isCompleted ? 'ring-1 ring-zinc-400 ring-offset-1 dark:ring-offset-zinc-900' : ''}
                ${future ? 'opacity-40 pointer-events-none' : ''}
              `}
            >
               {isCompleted && <Check size={iconSize} strokeWidth={3} />}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default WeeklyStrip;