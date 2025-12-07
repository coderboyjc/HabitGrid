import React, { createContext, useContext, useEffect, useState } from 'react';
import { Habit } from '../types';
import { formatDateKey } from '../utils/dateUtils';

interface HabitContextType {
  habits: Habit[];
  addHabit: (data: Omit<Habit, 'id' | 'createdAt' | 'logs'>) => void;
  updateHabit: (id: string, data: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleHabitDate: (id: string, date: Date) => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const saved = localStorage.getItem('habitgrid_data');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('habitgrid_data', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (data: Omit<Habit, 'id' | 'createdAt' | 'logs'>) => {
    const newHabit: Habit = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      logs: {},
    };
    setHabits(prev => [newHabit, ...prev]);
  };

  const updateHabit = (id: string, data: Partial<Habit>) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...data } : h));
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const toggleHabitDate = (id: string, date: Date) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const key = formatDateKey(date);
      const newLogs = { ...h.logs };
      
      // Toggle
      if (newLogs[key]) {
        delete newLogs[key];
      } else {
        newLogs[key] = true;
      }
      
      return { ...h, logs: newLogs };
    }));
  };

  return (
    <HabitContext.Provider value={{ habits, addHabit, updateHabit, deleteHabit, toggleHabitDate }}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) throw new Error('useHabits must be used within a HabitProvider');
  return context;
};
