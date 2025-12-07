import React, { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import { Plus, ArrowRight, Grid, Calendar, List } from 'lucide-react';
import { ICONS, COLORS } from '../constants';
import Modal from '../components/ui/Modal';
import HabitForm from '../components/HabitForm';
import { calculateStreak } from '../utils/dateUtils';
import Heatmap from '../components/visualizations/Heatmap';
import CalendarView from '../components/visualizations/CalendarView';
import WeeklyStrip from '../components/visualizations/WeeklyStrip';
import { Link } from 'react-router-dom';

type ViewMode = 'year' | 'month' | 'week';

const Dashboard: React.FC = () => {
  const { habits, addHabit, toggleHabitDate } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('year');

  // Sort habits by creation date descending
  const sortedHabits = [...habits].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Habits</h1>
           <p className="text-zinc-500 mt-1">Consistency is key. Keep the streaks alive.</p>
        </div>
        
        <div className="flex flex-col-reverse sm:flex-row gap-4 items-end sm:items-center">
            {/* View Switcher */}
            <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
              <button
                onClick={() => setViewMode('year')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${viewMode === 'year' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <Grid size={14} />
                Year
              </button>
              <button
                onClick={() => setViewMode('month')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${viewMode === 'month' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <Calendar size={14} />
                Month
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${viewMode === 'week' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <List size={14} />
                Week
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-lg shadow-zinc-200 dark:shadow-zinc-900/50 text-sm"
            >
              <Plus size={18} />
              <span>New Habit</span>
            </button>
        </div>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
           <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400">
             <Plus size={32} />
           </div>
           <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">No habits tracked yet</h3>
           <p className="text-zinc-500 mb-6">Start building your routine today.</p>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="text-emerald-600 font-medium hover:text-emerald-700 hover:underline"
           >
             Create your first habit
           </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {sortedHabits.map((habit) => {
            const Icon = ICONS[habit.icon as keyof typeof ICONS] || ICONS.activity;
            const theme = COLORS[habit.color];
            const { current } = calculateStreak(habit);

            return (
              <div 
                key={habit.id} 
                className="group bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg ${theme.bg} ${theme.text}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <Link to={`/habit/${habit.id}`} className="block">
                         <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                           {habit.name}
                         </h3>
                      </Link>
                      <p className="text-xs text-zinc-500 capitalize">{habit.frequency} • {current} day streak</p>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/habit/${habit.id}`}
                    className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>

                <div className="min-h-[100px] flex items-center">
                    {viewMode === 'year' && (
                      <Heatmap habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} interactive={true} />
                    )}
                    {viewMode === 'month' && (
                      <div className="w-full">
                         <CalendarView habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} compact />
                      </div>
                    )}
                    {viewMode === 'week' && (
                      <div className="w-full">
                         <WeeklyStrip habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} compact />
                      </div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Habit"
      >
        <HabitForm 
          onSubmit={(data) => {
            addHabit(data);
            setIsModalOpen(false);
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;