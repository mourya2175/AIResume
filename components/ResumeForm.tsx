
import React, { useState } from 'react';
import { UserProfile, QADomain, AppMode } from '../types';
import { Briefcase, Link, Github, FileText, Youtube, BookOpen, PlusCircle, Clipboard, Upload, ArrowRight } from 'lucide-react';

interface Props {
  mode: AppMode;
  onSubmit: (profile: UserProfile) => void;
  onBack: () => void;
}

const ResumeForm: React.FC<Props> = ({ mode, onSubmit, onBack }) => {
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste'>('upload');
  const [profile, setProfile] = useState<UserProfile>({
    targetDomain: 'General',
    linkedIn: '',
    github: '',
    portfolio: '',
    youtube: '',
    blogs: '',
    additionalDetails: '',
    resumeFileContent: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setProfile(prev => ({ ...prev, resumeFileContent: content }));
      };
      reader.readAsText(file); 
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.resumeFileContent && !profile.additionalDetails) {
      alert("Please provide some resume content or context for the AI.");
      return;
    }
    onSubmit(profile);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <button onClick={onBack} className="text-slate-500 hover:text-blue-600 font-medium flex items-center gap-1 transition">
        ← Back to Options
      </button>

      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-black text-slate-900">
          {mode === 'BUILD' ? 'AI Resume Architect' : 'QA Talent Grader'}
        </h1>
        <p className="text-slate-600">
          {mode === 'BUILD' ? 'Just upload your profile or paste your details. AI will extract your info and build a professional resume.' : 'Analyze your profile for modern QA trends and get a score.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Domain Select - Critical Context */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Target QA Domain
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {(['Functional', 'Automation', 'Performance', 'Security', 'General'] as QADomain[]).map(domain => (
              <button key={domain} type="button" onClick={() => setProfile({...profile, targetDomain: domain})} className={`px-4 py-2 rounded-xl border text-sm font-bold transition ${profile.targetDomain === domain ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600'}`}>
                {domain}
              </button>
            ))}
          </div>
        </div>

        {/* Input Method - The Core of the Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Existing Profile Content
            </h2>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button type="button" onClick={() => setInputMethod('upload')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${inputMethod === 'upload' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}><Upload className="w-3.5 h-3.5" /> File</button>
              <button type="button" onClick={() => setInputMethod('paste')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition ${inputMethod === 'paste' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}><Clipboard className="w-3.5 h-3.5" /> Paste</button>
            </div>
          </div>

          <div className="space-y-6">
            {inputMethod === 'upload' ? (
              <div className={`flex justify-center px-6 py-10 border-2 border-dashed rounded-xl transition cursor-pointer relative ${profile.resumeFileContent ? 'border-green-500 bg-green-50/20' : 'border-slate-300 hover:border-blue-500'}`}>
                <div className="space-y-1 text-center">
                  <FileText className={`mx-auto h-12 w-12 ${profile.resumeFileContent ? 'text-green-500' : 'text-slate-400'}`} />
                  <p className="text-sm font-bold text-blue-600">{profile.resumeFileContent ? 'Content Captured' : 'Upload Current Resume / Profile'}</p>
                  <p className="text-xs text-slate-400">AI will extract your Name, Email and Exp details from the file.</p>
                </div>
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
              </div>
            ) : (
              <textarea rows={8} placeholder="Paste your resume or professional profile text here... AI will handle the formatting and extraction." className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none font-mono text-sm" value={profile.resumeFileContent} onChange={e => setProfile({...profile, resumeFileContent: e.target.value})} />
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                Additional Details (Projects, Key Tools, Achievements)
              </label>
              <textarea rows={4} placeholder="Mention specific tools like Playwright, k6, or Burp Suite. Describe key projects or any specific details you want included or analyzed." className="w-full px-4 py-3 rounded-xl border border-slate-300 outline-none" value={profile.additionalDetails} onChange={e => setProfile({...profile, additionalDetails: e.target.value})} />
            </div>
          </div>
        </div>

        {/* Presence (Optional) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Link className="w-5 h-5 text-blue-600" />
            Social & Portfolio Links (Optional)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative"><Github className="absolute left-3 top-10 w-5 h-5 text-slate-400" /><label className="block text-sm font-semibold text-slate-700 mb-2">GitHub</label><input type="url" placeholder="https://..." className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 outline-none" value={profile.github} onChange={e => setProfile({...profile, github: e.target.value})} /></div>
            <div className="relative"><Link className="absolute left-3 top-10 w-5 h-5 text-slate-400" /><label className="block text-sm font-semibold text-slate-700 mb-2">LinkedIn</label><input type="url" placeholder="https://..." className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 outline-none" value={profile.linkedIn} onChange={e => setProfile({...profile, linkedIn: e.target.value})} /></div>
            <div className="relative"><Youtube className="absolute left-3 top-10 w-5 h-5 text-slate-400" /><label className="block text-sm font-semibold text-slate-700 mb-2">YouTube</label><input type="url" placeholder="https://..." className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 outline-none" value={profile.youtube} onChange={e => setProfile({...profile, youtube: e.target.value})} /></div>
            <div className="relative"><BookOpen className="absolute left-3 top-10 w-5 h-5 text-slate-400" /><label className="block text-sm font-semibold text-slate-700 mb-2">Blogs/Medium</label><input type="url" placeholder="https://..." className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 outline-none" value={profile.blogs} onChange={e => setProfile({...profile, blogs: e.target.value})} /></div>
          </div>
        </div>

        <button type="submit" className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${mode === 'BUILD' ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'}`}>
          {mode === 'BUILD' ? 'Generate AI Resume' : 'Analyze & Grade Profile'}
          <ArrowRight className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default ResumeForm;
