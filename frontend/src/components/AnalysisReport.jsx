import React, { useState } from 'react';
import { 
  ArrowLeft, Download, Award, Target, Mail, Phone, Briefcase, 
  AlertTriangle, CheckCircle, ShieldAlert, Sparkles, BookOpen, 
  Bookmark, CheckSquare, Plus 
} from 'lucide-react';

export default function AnalysisReport({ report, onBack }) {
  const [activeTab, setActiveTab] = useState('summary');

  const {
    candidate_name,
    email,
    phone,
    ats_score,
    jd_match_score,
    job_title,
    missing_keywords,
    skill_gap,
    suggestions,
    file_name
  } = report;

  // Helpers to color-code scores
  const getScoreColorClass = (score) => {
    if (score >= 80) return 'text-emerald-500 border-emerald-200 bg-emerald-50/30';
    if (score >= 60) return 'text-amber-500 border-amber-200 bg-amber-50/30';
    return 'text-primary-500 border-primary-200 bg-primary-50/30';
  };

  const getScoreStroke = (score) => {
    if (score >= 80) return 'stroke-emerald-500';
    if (score >= 60) return 'stroke-amber-500';
    return 'stroke-primary-500';
  };

  const handlePrint = () => {
    window.print();
  };

  const suggestionTabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'experience', label: 'Work Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' }
  ];

  return (
    <div className="w-full flex flex-col gap-8">
      
      {/* Top Controls (Back and Download) */}
      <div className="flex items-center justify-between no-print">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors bg-white/50 border border-white/30 px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="w-4.5 h-4.5" />
          Back to Dashboard
        </button>
        
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 text-sm font-bold bg-primary-500 hover:bg-primary-600 text-white shadow-md shadow-primary-200 px-5 py-2.5 rounded-xl transition-all hover:-translate-y-0.5"
        >
          <Download className="w-4.5 h-4.5" />
          Download PDF Report
        </button>
      </div>

      {/* Main Print Container */}
      <div className="flex flex-col gap-8 print-card">
        
        {/* Candidate Information Header */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-glass">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl -z-10 animate-pulse-slow" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100/50 text-primary-600 text-xs font-bold uppercase tracking-wider mb-3">
                <Award className="w-3.5 h-3.5" />
                Analysis Complete
              </span>
              <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">{candidate_name || 'Resume Candidate'}</h1>
              
              <div className="flex items-center gap-1.5 text-slate-600 font-semibold mt-1">
                <Briefcase className="w-4 h-4 text-primary-500" />
                <span>{job_title || 'General Technical Applicant'}</span>
              </div>
              
              {/* Contact Grid */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs font-medium text-slate-500">
                {email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-slate-400" />
                    {email}
                  </span>
                )}
                {phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-slate-400" />
                    {phone}
                  </span>
                )}
                <span className="text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-semibold border border-slate-200">
                  File: {file_name}
                </span>
              </div>
            </div>

            {/* Print Friendly Scores */}
            <div className="flex items-center gap-4">
              {/* ATS Score Ring */}
              <div className="flex flex-col items-center gap-1 text-center">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="40" 
                      className="stroke-slate-100 fill-transparent" 
                      strokeWidth="8" 
                    />
                    <circle 
                      cx="50" cy="50" r="40" 
                      className={`fill-transparent transition-all duration-1000 ${getScoreStroke(ats_score)}`}
                      strokeWidth="8" 
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * ats_score) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-xl font-black text-slate-800">{ats_score}</span>
                </div>
                <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">ATS Score</span>
              </div>

              {/* JD Match Score Ring (Only render if JD provided) */}
              {jd_match_score > 0 && (
                <div className="flex flex-col items-center gap-1 text-center">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle 
                        cx="50" cy="50" r="40" 
                        className="stroke-slate-100 fill-transparent" 
                        strokeWidth="8" 
                      />
                      <circle 
                        cx="50" cy="50" r="40" 
                        className={`fill-transparent transition-all duration-1000 ${getScoreStroke(jd_match_score)}`}
                        strokeWidth="8" 
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 - (251.2 * jd_match_score) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xl font-black text-slate-800">{jd_match_score}%</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">JD Match</span>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Missing Keywords Section */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary-500" />
            Missing Target Keywords
          </h2>
          {missing_keywords && missing_keywords.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {missing_keywords.map((kw, i) => (
                <span 
                  key={i} 
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-emerald-700 text-sm">
              <CheckCircle className="w-5 h-5" />
              <span>Excellent work! No missing critical keywords were detected in your resume.</span>
            </div>
          )}
        </div>

        {/* Skill Gap Analysis (Side by side comparison) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Skills Comparison */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass flex flex-col gap-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary-500" />
              Skills Assessment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Retained Skills */}
              <div className="bg-emerald-50/20 border border-emerald-100/50 p-5 rounded-2xl">
                <h3 className="text-xs font-bold text-emerald-600 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  Identified Strengths
                </h3>
                {skill_gap?.retained_skills && skill_gap.retained_skills.length > 0 ? (
                  <ul className="flex flex-col gap-2">
                    {skill_gap.retained_skills.map((skill, idx) => (
                      <li key={idx} className="text-sm text-slate-700 font-medium flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-xs text-slate-400">No core strengths extracted.</span>
                )}
              </div>

              {/* Missing Skills */}
              <div className="bg-primary-50/20 border border-primary-100/50 p-5 rounded-2xl">
                <h3 className="text-xs font-bold text-primary-600 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  Missing Skills
                </h3>
                {skill_gap?.missing_skills && skill_gap.missing_skills.length > 0 ? (
                  <ul className="flex flex-col gap-2">
                    {skill_gap.missing_skills.map((skill, idx) => (
                      <li key={idx} className="text-sm text-slate-700 font-medium flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-xs text-slate-400">No missing skills detected.</span>
                )}
              </div>
            </div>
          </div>

          {/* Recommendations to Bridge Gap */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-primary-500" />
              How to Bridge the Gap
            </h2>
            {skill_gap?.recommendations && skill_gap.recommendations.length > 0 ? (
              <ul className="flex flex-col gap-3.5">
                {skill_gap.recommendations.map((rec, idx) => (
                  <li key={idx} className="text-sm text-slate-700 bg-white/40 border border-white/20 p-3.5 rounded-xl flex items-start gap-3 shadow-sm">
                    <span className="text-xs font-bold bg-primary-100 text-primary-600 w-5.5 h-5.5 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed font-medium">{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-sm text-slate-400">Your profile matches perfectly! No additional recommendation actions required.</span>
            )}
          </div>
        </div>

        {/* AI Suggestions Accordion Section */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-500" />
              AI-Powered Section suggestions
            </h2>
            
            {/* Suggestion Navigation Tabs */}
            <div className="flex flex-wrap gap-1 bg-white/60 p-1 rounded-xl border border-white/40 no-print">
              {suggestionTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary-500 text-white'
                      : 'text-slate-500 hover:text-primary-500'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overall Summary Feedback */}
          {suggestions?.overall && (
            <div className="bg-primary-50/10 border border-primary-100/50 p-5 rounded-2xl mb-6">
              <h3 className="text-xs font-bold text-primary-700 uppercase tracking-wider mb-2">Overall Strategic Review</h3>
              <p className="text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">{suggestions.overall}</p>
            </div>
          )}

          {/* Section Bullet Points */}
          <div>
            {suggestionTabs.map((tab) => {
              if (activeTab !== tab.id) return null;
              const bullets = suggestions?.sections?.[tab.id] || [];
              
              return (
                <div key={tab.id} className="flex flex-col gap-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Specific Updates for: {tab.label}
                  </h3>
                  
                  {bullets.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2.5">
                      {bullets.map((bullet, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 rounded-xl bg-white/50 border border-white/30 text-sm text-slate-700 flex items-start gap-3 shadow-sm hover:border-primary-100/60 hover:bg-white/80 transition-all"
                        >
                          <CheckSquare className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                          <p className="leading-relaxed font-medium">{bullet}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">No suggestions needed for this section!</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Print View Fallback for suggestions (prints all sections instead of active tab) */}
          <div className="hidden print:block mt-6 space-y-6">
            {suggestionTabs.map((tab) => {
              const bullets = suggestions?.sections?.[tab.id] || [];
              if (bullets.length === 0) return null;
              return (
                <div key={tab.id} className="space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-600 uppercase tracking-wide border-b border-slate-100 pb-1">
                    {tab.label} Recommendations
                  </h4>
                  <ul className="space-y-1.5">
                    {bullets.map((bullet, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                        <span>•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>

      </div>
      
    </div>
  );
}
