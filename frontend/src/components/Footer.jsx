import React from 'react';
import { Sparkles, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full px-4 md:px-8 py-10 mt-16 no-print border-t border-white/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 px-4">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-500" />
          <span className="font-extrabold text-slate-700">ResumeAI</span>
          <span className="text-sm text-slate-400">| Smart ATS Optimizer</span>
        </div>

        {/* Made with love */}
        <div className="text-sm text-slate-500 flex items-center gap-1.5">
          <span>Created with</span>
          <Heart className="w-4 h-4 text-primary-500 fill-primary-400 animate-pulse" />
          <span>for Job Seekers & Recruiters</span>
        </div>

        {/* External links */}
        <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
          <a 
            href="#license" 
            className="hover:text-primary-500 transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            MIT License
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-primary-500 transition-colors"
          >
            <Github className="w-4.5 h-4.5" />
            GitHub Project
          </a>
        </div>

      </div>
      <div className="text-center mt-6 text-xs text-slate-400">
        &copy; {new Date().getFullYear()} ResumeAI. Open-source, production-ready portfolio project.
      </div>
    </footer>
  );
}
