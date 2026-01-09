
import React, { useState } from 'react';
import { AppStep, AppMode, UserProfile, GeneratedResume, ResumeGrade } from './types';
import { generateResume, gradeResume } from './services/geminiService';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import GraderDashboard from './components/GraderDashboard';
import LoadingScreen from './components/LoadingScreen';
import { Github, FileCheck, FileEdit, BarChart3, Sparkles, Home, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.HOME);
  const [mode, setMode] = useState<AppMode | null>(null);
  const [resume, setResume] = useState<GeneratedResume | null>(null);
  const [grade, setGrade] = useState<ResumeGrade | null>(null);

  const startFlow = (selectedMode: AppMode) => {
    setMode(selectedMode);
    setStep(AppStep.FORM);
  };

  const handleProcess = async (profile: UserProfile) => {
    setStep(AppStep.PROCESSING);
    try {
      if (mode === 'BUILD') {
        const result = await generateResume(profile);
        setResume(result);
      } else {
        const result = await gradeResume(profile);
        setGrade(result);
      }
      setStep(AppStep.RESULTS);
    } catch (error) {
      console.error("Error:", error);
      alert("AI Service encountered an error. Please try again.");
      setStep(AppStep.HOME);
    }
  };

  const reset = () => {
    setStep(AppStep.HOME);
    setMode(null);
    setResume(null);
    setGrade(null);
    // Ensure scroll is back to top
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] font-sans text-slate-900">
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={reset}>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-110">
              <FileCheck className="w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tighter">QA<span className="text-blue-600">Resume</span>Pro</span>
          </div>
          <div className="flex items-center gap-4">
             {step !== AppStep.HOME && (
               <button 
                 onClick={reset} 
                 className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 transition font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-lg hover:bg-blue-50"
               >
                 <Home className="w-3.5 h-3.5" />
                 Home
               </button>
             )}
             <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {step === AppStep.HOME && (
          <div className="space-y-16 animate-in fade-in duration-700">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                The Ultimate QA Career Platform
              </div>
              <h1 className="text-5xl sm:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Accelerate your <span className="text-blue-600">QA Journey</span> with Gemini AI
              </h1>
              <p className="text-xl text-slate-500 font-medium">
                Choose your path: Generate a world-class resume or get an expert audit of your existing profile with industry-trend suggestions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Build Option */}
              <div 
                onClick={() => startFlow('BUILD')}
                className="group relative bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-200/40 transition-all cursor-pointer overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full opacity-50 group-hover:scale-110 transition-transform" />
                <div className="relative space-y-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                    <FileEdit className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-900">Build Your Resume</h2>
                    <p className="text-slate-500 font-medium">Use AI to architect a professional, high-conversion resume from scratch or your old profile.</p>
                  </div>
                  <ul className="space-y-3">
                    {['ATS-Optimized Formatting', 'Context-Aware Summaries', 'Impactful Bullet Points'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 flex items-center gap-2 text-blue-600 font-black uppercase tracking-tighter group-hover:gap-4 transition-all">
                    Start Building Now →
                  </div>
                </div>
              </div>

              {/* Grade Option */}
              <div 
                onClick={() => startFlow('GRADE')}
                className="group relative bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-200/40 transition-all cursor-pointer overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full opacity-50 group-hover:scale-110 transition-transform" />
                <div className="relative space-y-6">
                  <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                    <BarChart3 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-900">Grade Your Resume</h2>
                    <p className="text-slate-500 font-medium">Upload your current profile to get an expert score and professional growth roadmap.</p>
                  </div>
                  <ul className="space-y-3">
                    {['Skill Gap Analysis', 'Market Trend Insights', 'Category-wise Scoring'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 flex items-center gap-2 text-emerald-600 font-black uppercase tracking-tighter group-hover:gap-4 transition-all">
                    Get Audited Now →
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === AppStep.FORM && mode && (
          <ResumeForm mode={mode} onSubmit={handleProcess} onBack={reset} />
        )}

        {step === AppStep.PROCESSING && <LoadingScreen />}

        {step === AppStep.RESULTS && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center no-print">
              <button 
                onClick={reset}
                className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-black uppercase tracking-widest text-xs group"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to Options
              </button>
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                {mode === 'BUILD' ? <Sparkles className="text-blue-600 w-5 h-5" /> : <BarChart3 className="text-emerald-600 w-5 h-5" />}
                {mode === 'BUILD' ? 'Resume Results' : 'Audit Results'}
              </h2>
              <div className="w-24"></div> {/* Spacer for symmetry */}
            </div>

            {mode === 'BUILD' && resume && <ResumePreview resume={resume} />}
            {mode === 'GRADE' && grade && <GraderDashboard grade={grade} />}
            
            <div className="no-print pt-12 text-center">
               <button 
                 onClick={reset} 
                 className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition shadow-xl"
               >
                 <Home className="w-5 h-5" />
                 Back to Home
               </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;