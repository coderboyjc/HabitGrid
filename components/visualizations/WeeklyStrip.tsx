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
  
  return (
    <div className="flex justify-between gap-1 sm:gap-2">
      {days.map((date) => {
        const dateKey = formatDateKey(date);
        const isCompleted = habit.logs[dateKey];
        const theme = COLORS[habit.color];
        const isToday = formatDateKey(new Date()) === dateKey;
        const dayName = date.toLocaleString('default', { weekday: 'narrow' }); // 'M', 'T' etc for compact

        const sizeClasses = compact ? 'w-8 h-8 sm:w-10 sm:h-10 rounded-lg' : 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl';
        const iconSize = compact ? 16 : 20;

        return (
          <div key={dateKey} className="flex flex-col items-center gap-1 flex-1">
            <span className={`text-[10px] font-medium uppercase ${isToday ? theme.text : 'text-zinc-400'}`}>
              {dayName}
            </span>
            <button
              onClick={() => onToggle(date)}
              className={`
                ${sizeClasses} flex items-center justify-center transition-all duration-300
                ${isCompleted 
                  ? `${theme.fill} text-white shadow-sm scale-100` 
                  : `bg-zinc-100 dark:bg-zinc-800 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600`}
                ${isToday && !isCompleted ? 'ring-1 ring-zinc-400 ring-offset-1 dark:ring-offset-zinc-900' : ''}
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