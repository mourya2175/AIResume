
import React from 'react';
import { ResumeGrade } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { CheckCircle2, AlertCircle, TrendingUp, Search, Zap } from 'lucide-react';

interface Props {
  grade: ResumeGrade;
}

const GraderDashboard: React.FC<Props> = ({ grade }) => {
  const chartData = grade.categories.map(cat => ({
    subject: cat.name,
    score: cat.score,
    fullMark: 100,
  }));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
          <div className="relative w-48 h-48 flex items-center justify-center">
             <svg className="w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="80" fill="none" stroke="#f1f5f9" strokeWidth="12" />
              <circle cx="96" cy="96" r="80" fill="none" stroke={grade.overallScore > 80 ? '#10b981' : '#3b82f6'} strokeWidth="12" strokeDasharray={2 * Math.PI * 80} strokeDashoffset={2 * Math.PI * 80 * (1 - grade.overallScore / 100)} strokeLinecap="round" className="transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-slate-900">{grade.overallScore}</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center px-4">Score</span>
            </div>
          </div>
          <div className="mt-8 w-full">
             <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-600 uppercase tracking-wide">Rank Level</span>
                <span className="text-sm font-black text-emerald-600">{grade.overallScore > 85 ? 'ELITE' : grade.overallScore > 70 ? 'ADVANCED' : 'GROWING'}</span>
             </div>
             <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${grade.overallScore}%` }} />
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Skill Comparison Analysis
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="score" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Trending Skills to Learn
          </h3>
          <div className="flex flex-wrap gap-2">
            {grade.trendingSkills.map((skill, i) => (
              <span key={i} className="px-2.5 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-xs font-black border border-amber-100 uppercase tracking-tighter">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-500" />
            Keywords for ATS
          </h3>
          <div className="flex flex-wrap gap-2">
            {grade.suggestedKeywords.map((kw, i) => (
              <span key={i} className="px-2.5 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold border border-blue-100 uppercase tracking-tighter">
                {kw}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Improvement Roadmap
          </h3>
          <ul className="space-y-3">
            {grade.improvementChecklist.map((item, i) => (
              <li key={i} className="flex gap-2 text-xs font-semibold text-slate-600">
                <AlertCircle className="w-4 h-4 text-slate-300 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Detailed Suggestions & Evaluation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {grade.categories.map((cat, i) => (
            <div key={i} className="p-5 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-black text-slate-800 uppercase tracking-tight text-sm">{cat.name}</h4>
                <span className="text-xs font-black px-2 py-0.5 bg-white border border-slate-200 rounded text-emerald-600">{cat.score}%</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">{cat.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GraderDashboard;
