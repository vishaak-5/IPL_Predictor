import { useState } from 'react';
import { ShieldCheck, Moon, Sun, Cpu, LayoutDashboard } from 'lucide-react';
import About from './About';
import Dashboard from './Dashboard';
import Admin from './Admin';

export default function App() {
  const [currentView, setCurrentView] = useState('about');
  const [darkMode, setDarkMode] = useState(true);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [passcode, setPasscode] = useState('');

  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (passcode === 'admin123') {
      setCurrentView('admin');
      setShowAdminModal(false);
      setPasscode('');
    } else {
      alert('ACCESS DENIED: INVALID FRANCHISE OVERRIDE CREDENTIALS');
    }
  };

  return (
    <div className={`min-h-screen grid-bg transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* SYSTEM HEADER CONTROL INTERFACE */}
      <nav className={`flex justify-between items-center p-4 border-b uppercase font-mono select-none ${
        darkMode ? 'border-slate-900 bg-slate-900/60 backdrop-blur-md' : 'border-slate-200 bg-white/60 backdrop-blur-md'
      }`}>
        <div className="flex items-center gap-2 font-black text-lg tracking-wider text-amber-500">
          <Cpu size={22} className="animate-spin-slow" />
          IPL // PREDICTOR
        </div>
        
        <div className="flex items-center gap-6 font-bold text-xs tracking-widest">
          <button 
            onClick={() => setCurrentView('about')} 
            className={`transition-colors hover:text-amber-500 ${currentView === 'about' ? 'text-amber-500' : ''}`}
          >
            System Info
          </button>
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={`transition-colors hover:text-amber-500 ${currentView === 'dashboard' ? 'text-amber-500' : ''}`}
          >
            Prediction Engine
          </button>
          
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-200'}`}
          >
            {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-amber-600" />}
          </button>
        </div>
      </nav>

      {/* RENDER DYNAMIC VIEWPORT */}
      <main className="p-6 max-w-7xl mx-auto w-full">
        {currentView === 'about' && <About startPredicting={() => setCurrentView('dashboard')} darkMode={darkMode} />}
        {currentView === 'dashboard' && <Dashboard darkMode={darkMode} />}
        {currentView === 'admin' && <Admin darkMode={darkMode} />}
      </main>

      {/* SECURE SUB-FOOTER GATEWAY */}
      <footer className="fixed bottom-3 left-3 z-40">
        <button 
          onClick={() => setShowAdminModal(true)} 
          className="opacity-10 hover:opacity-100 transition-opacity p-2 text-red-500 hover:scale-110 active:scale-95 duration-200"
          title="Franchise Operations Portal"
        >
          <ShieldCheck size={16} />
        </button>
      </footer>

      {/* SECURE ADMINISTRATIVE AUTHORIZATION TERMINAL */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form 
            onSubmit={handleAdminAuth}
            className={`p-6 rounded-xl border max-w-sm w-full font-mono shadow-2xl animate-slide-up ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <h2 className="text-sm font-black mb-4 text-red-500 flex items-center gap-2 tracking-widest">
              <LayoutDashboard size={16} /> SECURE OVERRIDE CORE
            </h2>
            <input 
              type="password" 
              placeholder="ENTER PASSCODE..." 
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full p-3 rounded text-xs tracking-widest mb-4 bg-slate-950 border border-slate-800 text-red-400 focus:outline-none focus:border-red-500 transition-colors"
              autoFocus
            />
            <div className="flex gap-3 text-xs font-bold uppercase">
              <button type="submit" className="flex-1 bg-red-600 hover:bg-red-500 text-white p-3 rounded transition-colors">
                Decrypt
              </button>
              <button 
                type="button" 
                onClick={() => { setShowAdminModal(false); setPasscode(''); }} 
                className="flex-1 border border-slate-700 p-3 rounded text-slate-400 hover:bg-slate-800 transition-colors"
              >
                Abort
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}