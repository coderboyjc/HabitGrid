import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useHabits } from '../context/HabitContext';
import { COLORS, ICONS } from '../constants';
import { ArrowLeft, Trash2, Edit2, Flame, Trophy, Calendar, Grid, List } from 'lucide-react';
import { calculateStreak } from '../utils/dateUtils';
import Heatmap from '../components/visualizations/Heatmap';
import CalendarView from '../components/visualizations/CalendarView';
import WeeklyStrip from '../components/visualizations/WeeklyStrip';
import Modal from '../components/ui/Modal';
import HabitForm from '../components/HabitForm';

type ViewMode = 'year' | 'month' | 'week';

const HabitDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { habits, deleteHabit, updateHabit, toggleHabitDate } = useHabits();
  const [viewMode, setViewMode] = useState<ViewMode>('year');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const habit = habits.find(h => h.id === id);

  if (!habit) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Habit not found</h2>
        <button onClick={() => navigate('/')} className="text-emerald-600 hover:underline">
          Go back home
        </button>
      </div>
    );
  }

  const Icon = ICONS[habit.icon as keyof typeof ICONS] || ICONS.activity;
  const theme = COLORS[habit.color];
  const { current, longest } = calculateStreak(habit);
  
  // Calculate completion percentage (last 30 days)
  const calculateRecentRate = () => {
     const today = new Date();
     let completed = 0;
     for(let i=0; i<30; i++) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        if(habit.logs[d.toISOString().split('T')[0]]) completed++;
     }
     return Math.round((completed / 30) * 100);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this habit? All data will be lost.')) {
      deleteHabit(habit.id);
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-6"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Back to Dashboard</span>
      </button>

      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-zinc-200 dark:border-zinc-800 mb-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-6">
            <div className={`p-4 rounded-2xl ${theme.bg} ${theme.text} shadow-sm`}>
              <Icon size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{habit.name}</h1>
              {habit.description && (
                <p className="text-zinc-500 max-w-lg mb-4 leading-relaxed">{habit.description}</p>
              )}
              <div className="flex flex-wrap gap-4 mt-2">
                <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-700">
                  <Flame size={16} className="text-orange-500" fill="currentColor" />
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{current} Day Streak</span>
                </div>
                <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-700">
                  <Trophy size={16} className="text-yellow-500" />
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Best: {longest} Days</span>
                </div>
                 <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-100 dark:border-zinc-700">
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{calculateRecentRate()}% (Last 30 Days)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 self-start">
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <Edit2 size={20} />
            </button>
            <button 
              onClick={handleDelete}
              className="p-2 text-zinc-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* View Switcher */}
      <div className="mb-8">
        <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl inline-flex">
          <button
            onClick={() => setViewMode('year')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'year' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            <Grid size={16} />
            Yearly
          </button>
          <button
            onClick={() => setViewMode('month')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'month' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            <Calendar size={16} />
            Monthly
          </button>
          <button
            onClick={() => setViewMode('week')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'week' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
          >
            <List size={16} />
            Weekly
          </button>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-zinc-200 dark:border-zinc-800 min-h-[300px]">
        {viewMode === 'year' && (
           <div className="overflow-hidden">
             <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-100">Yearly Overview</h3>
             <Heatmap habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} />
           </div>
        )}
        {viewMode === 'month' && (
           <div>
             <CalendarView habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} />
           </div>
        )}
        {viewMode === 'week' && (
           <div className="py-8">
             <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-100 text-center">This Week</h3>
             <WeeklyStrip habit={habit} onToggle={(d) => toggleHabitDate(habit.id, d)} />
           </div>
        )}
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Habit"
      >
        <HabitForm
          initialData={habit}
          onSubmit={(data) => {
            updateHabit(habit.id, data);
            setIsEditModalOpen(false);
          }}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default HabitDetail;
