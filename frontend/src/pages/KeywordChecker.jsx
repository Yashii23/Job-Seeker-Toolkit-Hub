import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  FileText, 
  BarChart, 
  Check, 
  X, 
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { useJobToolkit, roleData } from '../context/JobToolkitContext';

export default function KeywordChecker() {
  const {
    resumeText,
    setResumeText,
    selectedRole,
    customKeywords,
    setCustomKeywords,
    matchScore,
    matchedKeywords,
    missingKeywords,
    analyzeResume,
    selectPredefinedRole
  } = useJobToolkit();

  const [localResumeText, setLocalResumeText] = useState(resumeText);
  const [localKeywords, setLocalKeywords] = useState(customKeywords);

  // Sync local text when state updates
  useEffect(() => {
    setLocalResumeText(resumeText);
  }, [resumeText]);

  useEffect(() => {
    setLocalKeywords(customKeywords);
  }, [customKeywords]);

  // Word count helper
  const getWordCount = (text) => {
    if (!text || text.trim() === '') return 0;
    return text.trim().split(/\s+/).length;
  };

  const handleRoleChange = (e) => {
    selectPredefinedRole(e.target.value);
  };

  const handleAnalyze = () => {
    setResumeText(localResumeText);
    setCustomKeywords(localKeywords);
    analyzeResume(localResumeText, selectedRole, localKeywords);
  };

  const totalKeywords = matchedKeywords.length + missingKeywords.length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* Left Columns (Form Inputs) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Target Position Card */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Target Position</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Target Role</label>
              <select 
                value={selectedRole}
                onChange={handleRoleChange}
                className="w-full px-4 py-3 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
              >
                <option value="frontend">Frontend Developer</option>
                <option value="analyst">Data Analyst</option>
                <option value="java">Java Developer</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Keywords to Track (Comma separated)</label>
              <input 
                type="text"
                placeholder="Or type custom keywords to analyze..."
                value={localKeywords}
                onChange={(e) => setLocalKeywords(e.target.value)}
                className="w-full px-4 py-3 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
              />
            </div>
          </div>
        </div>

        {/* Resume Content Card */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Resume Content</h3>
            </div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 rounded-full uppercase">
              {getWordCount(localResumeText)} Words Detected
            </span>
          </div>

          <textarea 
            rows={9}
            value={localResumeText}
            onChange={(e) => setLocalResumeText(e.target.value)}
            placeholder="Paste your resume description text here..."
            className="w-full p-4 text-xs font-semibold leading-relaxed rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300 resize-none font-sans"
          />

          <button 
            onClick={handleAnalyze}
            className="w-full sm:w-auto px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md glow-primary hover:scale-102 transition-all duration-300"
          >
            <BarChart className="w-4 h-4" />
            Analyze Match Rate
          </button>
        </div>
      </div>

      {/* Right Column (Insights Panel) */}
      <div className="space-y-6">
        
        {/* ATS Match Score */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-full text-left pb-3 mb-4 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">ATS Match Score</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Your resume is highly relevant for this role.</p>
          </div>

          {/* Radial ring score progress */}
          <div className="relative flex items-center justify-center w-36 h-36 bg-slate-50 dark:bg-slate-800/30 rounded-full mb-6">
            <svg className="w-32 h-32 -rotate-90">
              <circle cx="64" cy="64" r="54" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="10" />
              <circle cx="64" cy="64" r="54" className="stroke-brand-500 fill-none transition-all duration-1000 ease-out" strokeWidth="10" strokeDasharray={`${2 * Math.PI * 54}`} strokeDashoffset={`${2 * Math.PI * 54 * (1 - matchScore / 100)}`} />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{matchScore}%</span>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">Strength</span>
            </div>
          </div>

          {/* Mini Stats Badges */}
          <div className="w-full flex gap-3">
            <div className="flex-1 p-2.5 rounded-xl bg-brand-50/50 dark:bg-brand-950/20 border border-brand-100/30 dark:border-brand-900/30">
              <span className="block text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase">Keywords</span>
              <span className="text-sm font-extrabold text-brand-600 dark:text-brand-400 mt-0.5 block">
                {matchedKeywords.length} / {totalKeywords}
              </span>
            </div>
            <div className="flex-1 p-2.5 rounded-xl bg-brand-50/50 dark:bg-brand-950/20 border border-brand-100/30 dark:border-brand-900/30">
              <span className="block text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase">Impact</span>
              <span className="text-sm font-extrabold text-brand-600 dark:text-brand-400 mt-0.5 block">
                {matchScore >= 80 ? 'High' : matchScore >= 50 ? 'Medium' : 'Low'}
              </span>
            </div>
          </div>
        </div>

        {/* Keyword Analysis */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Keyword Analysis</h3>
            <SlidersHorizontal className="w-4 h-4 text-slate-400 cursor-pointer" />
          </div>

          <div className="space-y-4">
            {/* Matched Keywords */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Matched Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {matchedKeywords.length > 0 ? (
                  matchedKeywords.map((kw) => (
                    <span 
                      key={kw}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100/20"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No keywords matched.</span>
                )}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Missing from Resume</h4>
              <div className="flex flex-wrap gap-2">
                {missingKeywords.length > 0 ? (
                  missingKeywords.map((kw) => (
                    <span 
                      key={kw}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100/20"
                    >
                      <X className="w-3.5 h-3.5" />
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No keywords missing!</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Why this matters? banner */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-600 p-6 text-white shadow-xl glow-primary relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-100" />
              <h3 className="font-extrabold text-sm">Why this matters?</h3>
            </div>
            
            <p className="text-[11px] leading-relaxed text-brand-100 font-semibold">
              Applicant Tracking Systems (ATS) scan for specific skills. Missing keywords like 
              {" "}<strong>"{missingKeywords[0] || 'TypeScript'}"</strong> can lower your ranking even if you are qualified. Try incorporating them in your professional summary or projects section.
            </p>

            <button className="px-4 py-2 border border-white/30 hover:border-white rounded-xl text-xs font-bold transition-colors w-full sm:w-auto text-center">
              Learn more about ATS
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
