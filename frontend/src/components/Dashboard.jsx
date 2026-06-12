import React from 'react';
import { 
  Sparkles, FileText, Trash2, Eye, TrendingUp, Award, 
  BarChart3, Calendar, Briefcase, ChevronRight 
} from 'lucide-react';
import UploadZone from './UploadZone';

export default function Dashboard({ 
  history, 
  onViewReport, 
  onDeleteReport, 
  onAnalyze, 
  isAnalyzing 
}) {
  
  // Calculate aggregate metrics
  const totalScans = history.length;
  const avgScore = totalScans > 0 
    ? Math.round(history.reduce((sum, item) => sum + item.ats_score, 0) / totalScans) 
    : 0;
  const highestScore = totalScans > 0 
    ? Math.max(...history.map(item => item.ats_score)) 
    : 0;

  // Format date helper
  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return isoStr;
    }
  };

  return (
    <div className="w-full flex flex-col gap-10">
      
      {/* Hero Header */}
      <section className="relative glass-panel rounded-3xl p-8 md:p-12 overflow-hidden shadow-glass flex flex-col gap-4 text-left">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary-200/20 rounded-full blur-3xl -z-10 animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-pink-300/10 rounded-full blur-2xl -z-10" />

        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100/60 text-primary-600 text-xs font-bold uppercase tracking-wider mb-2 animate-float">
            <Sparkles className="w-3.5 h-3.5" />
            Empowered by Gemini 1.5 Flash
          </span>
          
          <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight leading-tight">
            Optimize Your Resume for <span className="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">ATS Systems</span>
          </h1>
          
          <p className="text-slate-600 font-medium mt-3 leading-relaxed text-sm md:text-base">
            Upload your resume, paste your target job description, and get instant recruiter-level analysis on keyword matches, skill gaps, and AI-suggested content improvements.
          </p>
        </div>
      </section>

      {/* Metrics Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="glass-panel rounded-2xl p-6 flex items-center justify-between shadow-glass relative overflow-hidden group hover:shadow-glass-hover hover:-translate-y-0.5 transition-all duration-300">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Evaluated</span>
            <span className="text-3xl font-black text-slate-800">{totalScans}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel rounded-2xl p-6 flex items-center justify-between shadow-glass relative overflow-hidden group hover:shadow-glass-hover hover:-translate-y-0.5 transition-all duration-300">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Average ATS Score</span>
            <span className="text-3xl font-black text-slate-800">{avgScore} <span className="text-sm font-semibold text-slate-400">/ 100</span></span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel rounded-2xl p-6 flex items-center justify-between shadow-glass relative overflow-hidden group hover:shadow-glass-hover hover:-translate-y-0.5 transition-all duration-300">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Highest Score</span>
            <span className="text-3xl font-black text-slate-800">{highestScore} <span className="text-sm font-semibold text-slate-400">/ 100</span></span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Main Action Upload Section */}
      <section className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass border border-white/30">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Sparkles className="w-5.5 h-5.5 text-primary-500" />
          Start New Analysis
        </h2>
        <UploadZone onAnalyze={onAnalyze} isAnalyzing={isAnalyzing} />
      </section>

      {/* History Section */}
      <section id="history-section" className="glass-panel rounded-3xl p-6 md:p-8 shadow-glass">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <BarChart3 className="w-5.5 h-5.5 text-primary-500" />
          Recent Resume Scans
        </h2>

        {history.length > 0 ? (
          <div className="overflow-x-auto w-full rounded-2xl border border-white/40">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/60 border-b border-white/30 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4">Candidate</th>
                  <th className="p-4">File Name</th>
                  <th className="p-4">Job Title / Target</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-center">ATS Score</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20 text-sm font-medium text-slate-700">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-white/40 transition-colors">
                    <td className="p-4 font-bold text-slate-800">{item.candidate_name || 'Jane Doe'}</td>
                    <td className="p-4 text-slate-500 text-xs truncate max-w-[150px]">{item.file_name}</td>
                    <td className="p-4 text-xs">
                      <span className="flex items-center gap-1 text-slate-600">
                        <Briefcase className="w-3.5 h-3.5 text-primary-450" />
                        {item.job_title || 'General Scan'}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.created_at)}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-extrabold border ${
                        item.ats_score >= 80 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                          : item.ats_score >= 60 
                            ? 'bg-amber-50 border-amber-200 text-amber-600' 
                            : 'bg-primary-50 border-primary-200 text-primary-600'
                      }`}>
                        {item.ats_score}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onViewReport(item.id)}
                          className="p-2 rounded-lg bg-white hover:bg-primary-50 hover:text-primary-600 text-slate-500 border border-white/60 hover:border-primary-100 transition-all flex items-center justify-center"
                          title="View Detailed Report"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteReport(item.id)}
                          className="p-2 rounded-lg bg-white hover:bg-red-50 hover:text-red-600 text-slate-500 border border-white/60 hover:border-red-100 transition-all flex items-center justify-center"
                          title="Delete Analysis"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-10 bg-white/30 border border-dashed border-primary-200/50 rounded-2xl">
            <FileText className="w-12 h-12 text-primary-300 mb-3 animate-float" />
            <p className="font-bold text-slate-700 text-sm">No resume scans recorded yet</p>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">Upload your first resume file above to generate a professional evaluation report.</p>
          </div>
        )}
      </section>

    </div>
  );
}
