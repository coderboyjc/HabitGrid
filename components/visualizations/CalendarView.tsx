import React, { useState } from 'react';
import { Habit } from '../../types';
import { formatDateKey, getMonthDays } from '../../utils/dateUtils';
import { COLORS } from '../../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarViewProps {
  habit: Habit;
  onToggle: (date: Date) => void;
  compact?: boolean;
}

const CalendarView: React.FC<CalendarViewProps> = ({ habit, onToggle, compact = false }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const days = getMonthDays(currentDate);
  
  const handlePrev = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const handleNext = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const today = new Date();
  const isFuture = (d: Date) => {
    const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const td = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return dd.getTime() > td.getTime();
  };

  return (
    <div className={`w-full mx-auto ${compact ? '' : ''}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className={`font-semibold text-zinc-800 dark:text-zinc-200 ${compact ? 'text-sm' : 'text-base'}`}>
          {currentDate.toLocaleString('default', { month: 'long' })} <span className="text-zinc-400">{currentDate.getFullYear()}</span>
        </h3>
        <div className="flex gap-1">
          <button onClick={handlePrev} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md">
            <ChevronLeft size={compact ? 16 : 20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
          <button onClick={handleNext} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md">
            <ChevronRight size={compact ? 16 : 20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {weekDays.map(d => (
          <div key={d} className="text-[10px] text-zinc-400 uppercase font-medium">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 h-[105px]">
        {days.map((date, idx) => {
          const dateKey = formatDateKey(date);
          const isCompleted = habit.logs[dateKey];
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const theme = COLORS[habit.color];
          const future = isFuture(date);

          return (
            <button
              key={`${dateKey}-${idx}`}
              onClick={() => { if (!future && isCurrentMonth) onToggle(date); }}
              disabled={!isCurrentMonth || future}
              className={`
                h-full flex items-center justify-center font-medium transition-all
                ${compact ? 'text-xs' : 'text-sm'}
                ${!isCurrentMonth ? 'opacity-0 pointer-events-none' : ''}
                ${future ? 'opacity-40 pointer-events-none' : ''}
                ${isCompleted 
                   ? `${theme.fill} text-white shadow-sm` 
                   : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'}
              `}
            >
              {isCurrentMonth ? date.getDate() : ''}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;