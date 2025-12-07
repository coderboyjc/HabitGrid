import React, { useMemo } from 'react';
import { Habit } from '../../types';
import { formatDateKey, getLast365Days } from '../../utils/dateUtils';
import { COLORS } from '../../constants';

interface HeatmapProps {
  habit: Habit;
  onToggle: (date: Date) => void;
  interactive?: boolean;
}

const Heatmap: React.FC<HeatmapProps> = ({ habit, onToggle, interactive = true }) => {
  const days = useMemo(() => getLast365Days(), []);
  const daysAsc = [...days].reverse();
  
  // Calculate offset to start on the correct day of week for the first column
  const startOffset = daysAsc[0].getDay(); 
  
  const COLUMNS = 53;
  const ROWS = 7;

  // Generate Month Labels
  const monthLabels = useMemo(() => {
    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;

    for (let col = 0; col < COLUMNS; col++) {
      // Get the date of the first cell in this column (approximate)
      const index = (col * 7) - startOffset;
      const date = daysAsc[Math.max(0, index)];
      
      if (date) {
        const month = date.getMonth();
        if (month !== lastMonth) {
          // Only add if there's enough space from previous label (e.g. at least 2 columns)
          // Simple heuristic: just add it, css/visuals will handle
          labels.push({ col, label: date.toLocaleString('default', { month: 'short' }) });
          lastMonth = month;
        }
      }
    }
    return labels;
  }, [daysAsc, startOffset]);

  return (
    <div className="w-full overflow-x-auto flex justify-end">
      <div className="flex flex-col gap-1 min-w-[max-content]">
        {/* Month Labels */}
        <div className="flex h-5 relative mb-1">
           {monthLabels.map(({ col, label }, i) => (
             // Simple positioning based on column index approx width
             // Each col is 10px + 3px gap = 13px. 
             // This is a rough approximation for absolute positioning or we can use grid cells
             <div 
                key={i} 
                className="absolute text-[10px] font-medium text-zinc-400"
                style={{ left: `${col * 15}px` }} // 12px width + 3px gap
             >
               {label}
             </div>
           ))}
        </div>
        
        <div className="flex h-[105px] gap-[3px]">
          {/* We render columns. Total columns approx 53 */}
          {Array.from({ length: COLUMNS }).map((_, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-[3px]">
              {Array.from({ length: ROWS }).map((_, rowIndex) => {
                const index = (colIndex * 7) + rowIndex - startOffset;
                const date = daysAsc[index];
                
                if (!date || index < 0 || index >= daysAsc.length) {
                   return <div key={rowIndex} className="w-3 h-3" />;
                }

                const dateKey = formatDateKey(date);
                const isCompleted = habit.logs[dateKey];
                const theme = COLORS[habit.color];
                const title = `${date.toDateString()}: ${isCompleted ? 'Done' : 'Pending'}`;

                return (
                  <div
                    key={dateKey}
                    title={title}
                    onClick={() => interactive && onToggle(date)}
                    className={`
                      w-3 h-3 rounded-[2px] transition-colors duration-200 cursor-pointer
                      ${isCompleted ? theme.fill : theme.empty}
                      ${interactive ? 'hover:opacity-80' : ''}
                    `}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Heatmap;