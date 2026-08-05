import { Zap, Target, Database, ChevronRight, ShieldAlert } from 'lucide-react';

export default function About({ startPredicting, darkMode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center max-w-5xl mx-auto animate-slide-up px-4">
      
      {/* SYSTEM STATUS BADGE */}
      <div className="mb-6 px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
        MODEL V3.0 ONLINE
      </div>
      
      {/* HERO TEXT */}
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight">
        DATA-DRIVEN <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600 drop-shadow-sm">
          AUCTION VALUATION.
        </span>
      </h1>
      
      <p className={`text-base md:text-lg max-w-2xl mb-12 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
        Eliminate intuitive overspending. This platform uses an advanced Random Forest Machine Learning pipeline trained on 2024 performance metrics to calculate mathematically perfect player market values in milliseconds.
      </p>

      {/* FEATURE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full">
        <div className={`p-6 rounded-xl border text-left transition-transform hover:-translate-y-1 duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}>
          <Database className="text-amber-500 w-8 h-8 mb-4" />
          <h3 className="font-black text-sm tracking-wider mb-2 uppercase">Algorithmic Baseline</h3>
          <p className="text-xs opacity-70 leading-relaxed font-medium">Processes 10+ distinct performance vectors against historical auction data to generate baseline valuations.</p>
        </div>
        <div className={`p-6 rounded-xl border text-left transition-transform hover:-translate-y-1 duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}>
          <ShieldAlert className="text-blue-500 w-8 h-8 mb-4" />
          <h3 className="font-black text-sm tracking-wider mb-2 uppercase">Purse Protection</h3>
          <p className="text-xs opacity-70 leading-relaxed font-medium">Dynamically monitors your ₹120 Cr franchise purse, preventing mathematically fatal bidding wars.</p>
        </div>
        <div className={`p-6 rounded-xl border text-left transition-transform hover:-translate-y-1 duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}>
          <Zap className="text-emerald-500 w-8 h-8 mb-4" />
          <h3 className="font-black text-sm tracking-wider mb-2 uppercase">Sub-Second Execution</h3>
          <p className="text-xs opacity-70 leading-relaxed font-medium">Flask microservice architecture delivers complex matrix tensor predictions almost instantaneously.</p>
        </div>
      </div>

      {/* CTA BUTTON */}
      <button 
        onClick={startPredicting}
        className="group relative px-8 py-4 bg-amber-500 text-slate-950 font-black text-lg uppercase tracking-widest rounded transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] hover:scale-105 active:scale-95"
      >
        <Target size={20} />
        Initialize War Room 
        <ChevronRight className="group-hover:translate-x-1.5 transition-transform" />
      </button>
    </div>
  );
}