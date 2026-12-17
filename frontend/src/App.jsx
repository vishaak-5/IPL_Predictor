import { useState } from 'react';
import { Moon, Sun, Cpu } from 'lucide-react';
import About from './About';
import Dashboard from './Dashboard';
import DraftSimulator from './DraftSimulator';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`min-h-screen grid-bg transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* SYSTEM HEADER CONTROL INTERFACE */}
      <nav className={`flex flex-wrap gap-3 justify-between items-center p-4 border-b uppercase font-mono select-none ${
        darkMode ? 'border-slate-900 bg-slate-900/60 backdrop-blur-md' : 'border-slate-200 bg-white/60 backdrop-blur-md'
      }`}>
        <div className="flex items-center gap-2 font-black text-lg tracking-wider text-amber-500">
          <Cpu size={22} className="animate-spin-slow" />
          IPL // PREDICTOR
        </div>
        
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-bold text-xs tracking-widest">
          <button 
            onClick={() => setCurrentView('about')} 
            className={`transition-colors hover:text-amber-500 ${currentView === 'about' ? 'text-amber-500' : ''}`}
          >
            About
          </button>
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={`transition-colors hover:text-amber-500 ${currentView === 'dashboard' ? 'text-amber-500' : ''}`}
          >
            Predictor
          </button>
          <button 
            onClick={() => setCurrentView('draft')} 
            className={`transition-colors hover:text-amber-500 ${currentView === 'draft' ? 'text-amber-500' : ''}`}
          >
            Draft Simulator
          </button>
          
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            aria-label="Switch between light and dark mode"
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-200'}`}
          >
            {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-amber-600" />}
          </button>
        </div>
      </nav>

      {/* RENDER DYNAMIC VIEWPORT */}
      <main className="w-full">
        {currentView === 'about' && <About startPredicting={() => setCurrentView('dashboard')} darkMode={darkMode} />}
        {currentView === 'dashboard' && <Dashboard darkMode={darkMode} />}
        {currentView === 'draft' && <DraftSimulator darkMode={darkMode} />}
      </main>

    </div>
  );
}