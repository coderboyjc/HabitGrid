import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { HabitProvider } from './context/HabitContext';
import Dashboard from './pages/Dashboard';
import HabitDetail from './pages/HabitDetail';

const App: React.FC = () => {
  return (
    <HabitProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 selection:bg-emerald-200 dark:selection:bg-emerald-900">
        <HashRouter>
          <div className="container mx-auto px-4 py-8">
            <nav className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
              <a href="#/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <div className="w-4 h-4 bg-white rounded-sm opacity-90" />
                </div>
                <span className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">HabitGrid</span>
              </a>
              {/* Theme toggle could go here, relying on system preference for now to keep it clean */}
            </nav>
            
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/habit/:id" element={<HabitDetail />} />
            </Routes>
          </div>
        </HashRouter>
      </div>
    </HabitProvider>
  );
};

export default App;
