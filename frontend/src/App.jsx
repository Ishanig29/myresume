import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import AnalysisReport from './components/AnalysisReport';
import { AlertCircle, X } from 'lucide-react';

const API_BASE = '/api';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'report'
  const [history, setHistory] = useState([]);
  const [activeReport, setActiveReport] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiHealth, setApiHealth] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');

  // 1. Check API Health and load initial history
  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      // Try fetching health endpoint with a short timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      
      const res = await fetch(`${API_BASE}/health`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        setApiHealth(true);
        loadHistory(true);
      } else {
        throw new Error("API not okay");
      }
    } catch (e) {
      console.log("Backend offline or unreachable. Entering local fallback mode.");
      setApiHealth(false);
      loadHistory(false);
    }
  };

  // 2. Load scan history
  const loadHistory = async (useApi) => {
    if (useApi) {
      try {
        const res = await fetch(`${API_BASE}/history`);
        if (res.ok) {
          const data = await res.json();
          setHistory(data);
          return;
        }
      } catch (e) {
        console.error("Failed to load history from API:", e);
      }
    }
    
    // Fallback: LocalStorage
    const localData = localStorage.getItem('resumeai_history');
    if (localData) {
      try {
        setHistory(JSON.parse(localData));
      } catch (err) {
        setHistory([]);
      }
    }
  };

  // 3. Trigger Resume Analysis
  const handleAnalyze = async (file, jobDescription) => {
    setIsAnalyzing(true);
    setErrorBanner('');

    if (apiHealth) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('job_description', jobDescription);

        const res = await fetch(`${API_BASE}/analyze`, {
          method: 'POST',
          body: formData
        });

        if (res.ok) {
          const report = await res.json();
          setActiveReport(report);
          setCurrentView('report');
          loadHistory(true);
        } else {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to analyze resume.');
        }
      } catch (e) {
        console.error("API Analyze failed, retrying in client-side fallback mode:", e);
        setErrorBanner(`Backend processing failed (${e.message}). Simulating analysis locally for demo purposes...`);
        // Fallback to simulate locally
        setTimeout(() => {
          simulateLocalAnalysis(file.name, jobDescription);
        }, 1500);
      } finally {
        setIsAnalyzing(false);
      }
    } else {
      // Simulate client-side analysis
      setTimeout(() => {
        simulateLocalAnalysis(file.name, jobDescription);
        setIsAnalyzing(false);
      }, 2500);
    }
  };

  // 4. Client-side Simulated Analysis Fallback
  const simulateLocalAnalysis = (fileName, jobDescription) => {
    const isJd = jobDescription.trim().length > 0;
    const ats_score = Math.floor(Math.random() * 25) + 65; // 65-90
    const jd_match_score = isJd ? Math.floor(Math.random() * 30) + 55 : 0; // 55-85
    
    // Extract hypothetical candidates from filename
    let candidateName = "Alex Mercer";
    if (fileName.toLowerCase().includes("resume") || fileName.toLowerCase().includes("cv")) {
      const cleanName = fileName.replace(/[-_]/g, ' ').replace(/\.[^/.]+$/, "");
      if (cleanName.length > 5) {
        candidateName = cleanName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      }
    }

    const mockReport = {
      id: Date.now(),
      candidate_name: candidateName,
      email: "alex.mercer@devmail.net",
      phone: "+1 (415) 555-8912",
      ats_score: ats_score,
      jd_match_score: jd_match_score,
      job_title: isJd ? "React Developer / Software Engineer" : "Full Stack Software Engineer",
      file_name: fileName,
      created_at: new Date().toISOString(),
      missing_keywords: isJd 
        ? ["TypeScript", "CI/CD Pipelines", "Docker", "GraphQL", "Tailwind CSS"]
        : ["Docker Containerization", "Unit Testing (Jest)", "AWS Cloudfront"],
      skill_gap: {
        missing_skills: isJd 
          ? ["TypeScript", "Docker", "CI/CD Setup"]
          : ["AWS Services", "Docker", "Jest/RTL Testing"],
        retained_skills: ["React", "JavaScript", "HTML5/CSS3", "Git Version Control", "Node.js", "REST APIs"],
        recommendations: [
          "Rewrite your frontend project details to specify the use of React Hooks, context API, and State Management.",
          "Learn Docker basics and dockerize a simple React/Node application to fill the DevOps skill gap.",
          "Set up a simple testing pipeline with Vitest or Jest and write tests for core components."
        ]
      },
      suggestions: {
        overall: "Overall, your resume demonstrates a strong command of React and modern frontend standards. However, it lacks details regarding testing frameworks, code shipping automation (CI/CD), and infrastructure deployment. Furthermore, to raise your ATS score above 85, you should rewrite work accomplishments using active verbs and specify measurable impact (e.g., performance increases or user engagement statistics).",
        sections: {
          summary: [
            "Start your summary by explicitly stating your experience level: 'Frontend Developer with 3+ years of experience...'",
            "Include your core framework stack (React, Node, Tailwind) in the summary for high-level keyword matching."
          ],
          experience: [
            "Use stronger action verbs: 'Developed' to 'Architected', 'helped in' to ' Spearheaded'.",
            "Quantify results: E.g., 'Optimized bundle size, leading to a 32% faster initial load time.'"
          ],
          projects: [
            "Provide links to live deployments (Netlify/Vercel) and GitHub code repositories.",
            "Explain the technical challenges you solved in each project (e.g., implementing custom search filter debounce)."
          ],
          skills: [
            "List your programming languages first, followed by frameworks, libraries, and tools.",
            "Remove generic entries like 'Excellent communication' or 'Team player' and focus solely on technical skills."
          ]
        }
      }
    };

    // Save report to state
    setActiveReport(mockReport);
    setCurrentView('report');

    // Save to local storage history
    const currentLocalHistory = JSON.parse(localStorage.getItem('resumeai_history') || '[]');
    const updatedHistory = [
      {
        id: mockReport.id,
        candidate_name: mockReport.candidate_name,
        file_name: mockReport.file_name,
        job_title: mockReport.job_title,
        ats_score: mockReport.ats_score,
        jd_match_score: mockReport.jd_match_score,
        created_at: mockReport.created_at
      },
      ...currentLocalHistory
    ];
    localStorage.setItem('resumeai_history', JSON.stringify(updatedHistory));
    setHistory(updatedHistory);
  };

  // 5. Select Analysis Report from list
  const handleViewReport = async (id) => {
    setErrorBanner('');
    if (apiHealth) {
      try {
        const res = await fetch(`${API_BASE}/analysis/${id}`);
        if (res.ok) {
          const report = await res.json();
          setActiveReport(report);
          setCurrentView('report');
          return;
        }
      } catch (e) {
        console.error("API get analysis failed, trying local storage:", e);
      }
    }
    
    // Local fallback
    const localHistory = JSON.parse(localStorage.getItem('resumeai_history') || '[]');
    const found = localHistory.find(item => item.id === id);
    
    if (found) {
      // Simulate retrieving detail
      // Let's create a report from history item
      const fullReport = {
        ...found,
        email: "alex.mercer@devmail.net",
        phone: "+1 (415) 555-8912",
        missing_keywords: found.jd_match_score > 0 
          ? ["TypeScript", "CI/CD Pipelines", "Docker", "GraphQL", "Tailwind CSS"]
          : ["Docker Containerization", "Unit Testing (Jest)", "AWS Cloudfront"],
        skill_gap: {
          missing_skills: found.jd_match_score > 0 
            ? ["TypeScript", "Docker", "CI/CD Setup"]
            : ["AWS Services", "Docker", "Jest/RTL Testing"],
          retained_skills: ["React", "JavaScript", "HTML5/CSS3", "Git Version Control", "Node.js", "REST APIs"],
          recommendations: [
            "Rewrite your frontend project details to specify the use of React Hooks, context API, and State Management.",
            "Learn Docker basics and dockerize a simple React/Node application to fill the DevOps skill gap.",
            "Set up a simple testing pipeline with Vitest or Jest and write tests for core components."
          ]
        },
        suggestions: {
          overall: "This is a detailed analysis generated in offline fallback mode. The resume shows a great command of design principles, but lacks deployment and cloud infrastructure exposure. Adding projects that use Docker, AWS, or GitHub Actions will make the resume substantially more appealing.",
          sections: {
            summary: ["Include your top 3 programming languages in your summary.", "Highlight your key technical specialization."],
            experience: ["Use the X-Y-Z formula for bullet points.", "Add specific metrics detailing application speed improvements."],
            projects: ["Deploy the code and add links to the active website.", "Briefly describe the stack choice rationale."],
            skills: ["Group technologies into clear subcategories.", "Remove MS Office or other basic office tools."]
          }
        }
      };
      setActiveReport(fullReport);
      setCurrentView('report');
    } else {
      setErrorBanner('Analysis report not found.');
    }
  };

  // 6. Delete Analysis Report
  const handleDeleteReport = async (id) => {
    setErrorBanner('');
    let success = false;
    
    if (apiHealth) {
      try {
        const res = await fetch(`${API_BASE}/analysis/${id}`, { method: 'DELETE' });
        if (res.ok) {
          success = true;
        }
      } catch (e) {
        console.error("API delete failed, trying local storage:", e);
      }
    }
    
    // Always clean up local state and local storage as backup
    const localHistory = JSON.parse(localStorage.getItem('resumeai_history') || '[]');
    const filtered = localHistory.filter(item => item.id !== id);
    localStorage.setItem('resumeai_history', JSON.stringify(filtered));
    
    if (!apiHealth) {
      success = true; // In local fallback mode, local deletion is a success
    }
    
    if (success || apiHealth) {
      loadHistory(apiHealth);
      if (activeReport && activeReport.id === id) {
        setActiveReport(null);
        setCurrentView('dashboard');
      }
    } else {
      setErrorBanner('Failed to delete report.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        apiHealth={apiHealth} 
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6">
        
        {/* Error Banner */}
        {errorBanner && (
          <div className="mb-6 flex items-center justify-between bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-800 text-xs font-semibold shadow-sm no-print">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorBanner}</span>
            </div>
            <button 
              onClick={() => setErrorBanner('')} 
              className="text-amber-500 hover:text-amber-700 transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* View Router */}
        {currentView === 'dashboard' ? (
          <Dashboard 
            history={history}
            onViewReport={handleViewReport}
            onDeleteReport={handleDeleteReport}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
        ) : (
          activeReport && (
            <AnalysisReport 
              report={activeReport} 
              onBack={() => setCurrentView('dashboard')} 
            />
          )
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
