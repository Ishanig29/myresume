import React from 'react';
import { Sparkles, BarChart2, History, ShieldAlert } from 'lucide-react';

export default function Navbar({ currentView, onViewChange, apiHealth }) {
  return (
    <header className="sticky top-0 z-50 w-full px-4 md:px-8 py-4 no-print">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-4 flex items-center justify-between shadow-glass">
        
        {/* Logo */}
        <button 
          onClick={() => onViewChange('dashboard')} 
          className="flex items-center gap-2.5 group hover:opacity-90 transition-opacity"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-400 to-primary-600 flex items-center justify-center shadow-md shadow-primary-200 group-hover:rotate-6 transition-transform">
            <Sparkles className="w-5.5 h-5.5 text-white" />
          </div>
          <div className="text-left">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              ResumeAI
            </span>
            <span className="block text-[10px] text-primary-500 font-semibold tracking-wider uppercase -mt-1">
              ATS Analyzer
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => onViewChange('dashboard')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              currentView === 'dashboard'
                ? 'bg-primary-500 text-white shadow-sm shadow-primary-200'
                : 'text-slate-600 hover:bg-white/50 hover:text-primary-600'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            Dashboard
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('history-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else {
                onViewChange('dashboard');
                setTimeout(() => {
                  document.getElementById('history-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-white/50 hover:text-primary-600 transition-all duration-200 flex items-center gap-2"
          >
            <History className="w-4 h-4" />
            History
          </button>
        </nav>

        {/* API Connection Indicator */}
        <div className="flex items-center gap-2 bg-white/60 border border-white/40 px-3.5 py-1.5 rounded-full shadow-inner">
          <div className={`w-2.5 h-2.5 rounded-full ${apiHealth ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
          <span className="text-[11px] font-bold text-slate-600 tracking-wide uppercase">
            {apiHealth ? 'API Connected' : 'API Fallback Mode'}
          </span>
        </div>

      </div>
    </header>
  );
}
