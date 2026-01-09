
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const MESSAGES = [
  "Initializing test environment...",
  "Running regression suite on your career data...",
  "Applying Page Object Model to your experience...",
  "Simulating load testing on your accomplishments...",
  "Pen-testing your profile for security vulnerabilities...",
  "Generating bug-free professional summary...",
  "Finalizing ATS compatibility check...",
  "Waiting for 200 OK from the AI engine...",
  "Asserting profile quality expectations...",
  "Optimizing for Selenium-based recruiters...",
];

const LoadingScreen: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex(prev => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
        <Loader2 className="w-24 h-24 text-blue-600 animate-spin absolute inset-0" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing your Profile</h2>
      <p className="text-slate-500 font-medium h-6">{MESSAGES[msgIndex]}</p>
      
      <div className="mt-12 max-w-sm w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
        <div className="h-full bg-blue-600 animate-[loading_10s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
      </div>
      <style>{`
        @keyframes loading {
          0% { width: 0% }
          50% { width: 80% }
          100% { width: 100% }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
