import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, Briefcase, AlertCircle, Sparkles } from 'lucide-react';

export default function UploadZone({ onAnalyze, isAnalyzing }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    const fileExtension = selectedFile.name.split('.').pop().toLowerCase();
    const allowedExtensions = ['pdf', 'docx', 'doc'];
    
    if (!allowedExtensions.includes(fileExtension)) {
      setError('Invalid file type. Please upload a PDF or Word Document (.docx, .doc).');
      return;
    }

    // Max 10MB
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size too large. Maximum size allowed is 10MB.');
      return;
    }

    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select or drag a resume file first.');
      return;
    }
    onAnalyze(file, jobDescription);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Drag & Drop Area */}
        <div className="flex flex-col">
          <label className="block text-slate-700 font-bold mb-2 flex items-center gap-1.5">
            <FileText className="w-4.5 h-4.5 text-primary-500" />
            Upload Resume
          </label>
          
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={!file ? triggerFileInput : undefined}
            className={`flex-1 min-h-[220px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 relative ${
              dragActive 
                ? 'border-primary-500 bg-primary-50/50 scale-[1.01]' 
                : file 
                  ? 'border-emerald-200 bg-emerald-50/20 cursor-default' 
                  : 'border-primary-200 hover:border-primary-400 bg-white/45 hover:bg-white/70 hover:shadow-glass-hover'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.docx,.doc"
              onChange={handleChange}
              disabled={isAnalyzing}
            />

            {file ? (
              <div className="flex flex-col items-center gap-3 w-full">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shadow-inner">
                  <FileText className="w-8 h-8" />
                </div>
                <div className="max-w-[80%]">
                  <p className="font-bold text-slate-800 truncate">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  disabled={isAnalyzing}
                  className="mt-2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-colors disabled:opacity-50"
                >
                  <X className="w-3.5 h-3.5" />
                  Remove File
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 animate-float" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">
                    Drag & Drop your Resume here, or <span className="text-primary-500 hover:underline">browse</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX (Max 10MB)</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Job Description (Optional) */}
        <div className="flex flex-col">
          <label className="block text-slate-700 font-bold mb-2 flex items-center gap-1.5">
            <Briefcase className="w-4.5 h-4.5 text-primary-500" />
            Job Description <span className="text-xs text-slate-400 font-normal">(Optional, but recommended)</span>
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={isAnalyzing}
            placeholder="Paste target job description or requirements here to enable keyword scanning, gap analysis, and tailored AI recommendations..."
            className="flex-1 w-full p-4 rounded-2xl glass-input placeholder-slate-400 text-sm resize-none focus:ring-0 focus:outline-none min-h-[220px]"
          />
        </div>

      </div>

      {error && (
        <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 p-4 rounded-xl text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Action Button & Loading States */}
      <div className="flex flex-col items-center gap-4 mt-2">
        {isAnalyzing ? (
          <div className="w-full flex flex-col items-center gap-2">
            <button
              disabled
              className="w-full md:w-auto md:px-12 py-4 rounded-2xl bg-gradient-to-r from-primary-400 to-primary-500 text-white font-bold shadow-lg shadow-primary-200 cursor-not-allowed flex items-center justify-center gap-2.5"
            >
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing Resume...
            </button>
            <div className="w-full max-w-md h-1.5 bg-slate-200/50 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full animate-[loading-bar_3s_infinite_linear]" style={{ width: '60%' }} />
            </div>
            <p className="text-xs text-primary-600 font-semibold tracking-wide animate-pulse">
              Gemini AI is parsing details, extracting competencies, and evaluating ATS rules...
            </p>
          </div>
        ) : (
          <button
            type="submit"
            className="w-full md:w-auto md:px-16 py-4 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold shadow-lg hover:shadow-xl shadow-primary-200/50 hover:shadow-primary-300/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Analyze Resume Now
          </button>
        )}
      </div>

      {/* Style for loading animation bar */}
      <style>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

    </form>
  );
}
