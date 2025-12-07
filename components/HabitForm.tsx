import React, { useState } from 'react';
import { Habit, ThemeColor, Frequency } from '../types';
import { COLORS, ICONS } from '../constants';
import { Check } from 'lucide-react';

interface HabitFormProps {
  initialData?: Partial<Habit>;
  onSubmit: (data: Omit<Habit, 'id' | 'createdAt' | 'logs'>) => void;
  onCancel: () => void;
}

const HabitForm: React.FC<HabitFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [color, setColor] = useState<ThemeColor>(initialData?.color || 'emerald');
  const [icon, setIcon] = useState(initialData?.icon || 'activity');
  const [frequency, setFrequency] = useState<Frequency>(initialData?.frequency || 'daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description, color, icon, frequency });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
          Habit Name
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Read 10 pages"
          className="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 focus:outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
          Description (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Why are you building this habit?"
          rows={2}
          className="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 focus:outline-none transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
           <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Frequency
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as Frequency)}
            className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          >
            <option value="daily">Every Day</option>
            <option value="weekdays">Weekdays Only</option>
            <option value="weekly">Once a Week</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Theme Color
        </label>
        <div className="flex gap-3">
          {(Object.keys(COLORS) as ThemeColor[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full ${COLORS[c].base} flex items-center justify-center transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-zinc-900 focus:ring-${c}-500`}
            >
              {color === c && <Check size={14} className="text-white" />}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Icon
        </label>
        <div className="grid grid-cols-8 gap-2">
          {Object.entries(ICONS).map(([key, IconComponent]) => (
            <button
              key={key}
              type="button"
              onClick={() => setIcon(key)}
              className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                icon === key 
                  ? `${COLORS[color].bg} ${COLORS[color].text} ring-2 ring-inset ${COLORS[color].ring}` 
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500'
              }`}
            >
              <IconComponent size={20} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 text-white bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 rounded-lg font-medium transition-colors"
        >
          {initialData ? 'Save Changes' : 'Create Habit'}
        </button>
      </div>
    </form>
  );
};

export default HabitForm;
