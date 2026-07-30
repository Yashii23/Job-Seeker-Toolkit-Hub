import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  FileText, 
  BarChart, 
  Check, 
  X, 
  Sparkles,
  AlertTriangle,
  BookOpen,
  Users,
  Code,
  Layers,
  Lightbulb,
  Hash,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';

export default function KeywordChecker() {
  const {
    resumeText,
    setResumeText,
    selectedRole,
    availableRoles,
    matchedKeywords,
    missingKeywords,
    analyzeResume,
    uploadResumeFile,
    selectPredefinedRole,
    fullAnalysisData
  } = useJobToolkit();

  const [localResumeText, setLocalResumeText] = useState(resumeText);
  const [activeTab, setActiveTab] = useState('keyword-analysis');
  const deepInsightsRef = useRef(null);

  // Use the exact match score from the analysis data, fallback to 0
  const matchScore = fullAnalysisData?.atsScore?.percentage || 0;

  useEffect(() => {
    setLocalResumeText(resumeText);
  }, [resumeText]);

  useEffect(() => {
    if (fullAnalysisData && deepInsightsRef.current) {
      setTimeout(() => {
        deepInsightsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [fullAnalysisData]);

  const getWordCount = (text) => {
    if (!text || text.trim() === '') return 0;
    return text.trim().split(/\s+/).length;
  };

  const handleRoleChange = (e) => {
    selectPredefinedRole(e.target.value);
  };

  const handleAnalyze = () => {
    setResumeText(localResumeText);
    analyzeResume(localResumeText, selectedRole);
  };

  const totalKeywords = matchedKeywords.length + missingKeywords.length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto space-y-6"
    >


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          
          {/* Target Role Card */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Target Role</h3>
            </div>
            <select 
              value={selectedRole}
              onChange={handleRoleChange}
              className="w-full px-4 py-3 text-sm font-extrabold rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-slate-700 dark:text-slate-300 transition-all shadow-inner"
            >
              {(availableRoles ?? []).map((r) => (
                <option key={r.id} value={r.id}>{r.title}</option>
              ))}
            </select>
          </div>

          {/* Resume Content Card */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-5 shadow-sm flex flex-col h-[520px]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Resume Content</h3>
              </div>
              <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                {getWordCount(localResumeText)} WORDS DETECTED
              </span>
            </div>

            <textarea 
              value={localResumeText || ''}
              onChange={(e) => setLocalResumeText(e.target.value)}
              placeholder="Paste your resume description text here..."
              className="w-full flex-1 p-4 text-xs font-medium leading-loose rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30 text-slate-600 dark:text-slate-300 resize-none font-mono custom-scrollbar mb-5"
            />

            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <button 
                onClick={handleAnalyze}
                className="flex-[1.5] py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <BarChart className="w-4 h-4" />
                Analyze Match
              </button>

              <label className="flex-1 cursor-pointer py-3.5 bg-white dark:bg-transparent border-2 border-brand-100 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 text-brand-600 dark:text-brand-400 font-black rounded-xl text-xs flex items-center justify-center gap-2 transition-all duration-300">
                <input 
                  type="file" 
                  accept="application/pdf" 
                  className="hidden" 
                  onClick={(e) => { e.target.value = null; }}
                  onChange={async (e) => {
                    if (e.target.files && e.target.files[0]) {
                      const text = await uploadResumeFile(e.target.files[0]);
                      if (text) {
                        setLocalResumeText(text);
                      }
                    }
                  }} 
                />
                <Code className="w-4 h-4 rotate-90" />
                Upload PDF
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          
          {!fullAnalysisData ? (
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-12 shadow-sm flex flex-col items-center justify-center text-center h-[520px]">
              <div className="w-24 h-24 bg-brand-50 dark:bg-brand-950/20 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <Sparkles className="w-12 h-12 text-brand-500" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 dark:text-slate-200 mb-4 tracking-tight">Ready to Analyze</h3>
              <p className="text-sm font-extrabold text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                Upload your resume and select a target role to see deep insights, ATS match scores, and a personalized action plan.
              </p>
            </div>
          ) : (
            <div ref={deepInsightsRef} className="space-y-6">
              {/* ATS Match Score Card */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-black text-slate-800 dark:text-slate-100 text-lg">ATS Match Score</h3>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {matchScore >= 80 ? 'Highly relevant for this role.' : matchScore >= 50 ? 'Moderate match. Needs some work.' : 'Low match. Significant tailoring required.'}
                </p>
              </div>
              <div className="bg-brand-700 rounded-xl p-3.5 text-white shadow-inner flex gap-3 relative overflow-hidden max-w-[280px]">
                <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 blur-xl rounded-full mix-blend-overlay"></div>
                <Lightbulb className="w-5 h-5 text-brand-200 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-black mb-1 text-white">Why this matters?</h4>
                  <p className="text-[10px] font-medium text-brand-100 leading-relaxed pr-2">
                    ATS systems scan for specific formatting and keywords. Structuring your resume correctly is as important as the content itself.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              {/* Radial Score */}
              <div className="relative flex items-center justify-center w-32 h-32 shrink-0">
                <svg className="w-32 h-32 -rotate-90">
                  <circle cx="64" cy="64" r="54" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="12" />
                  <circle 
                    cx="64" cy="64" r="54" 
                    className="stroke-brand-600 fill-none transition-all duration-1000 ease-out" 
                    strokeWidth="12" 
                    strokeDasharray={2 * Math.PI * 54} 
                    strokeDashoffset={2 * Math.PI * 54 * (1 - matchScore / 100)} 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter leading-none">{matchScore}%</span>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Strength</span>
                </div>
              </div>

              {/* Stats & Banner */}
              <div className="flex-1 space-y-3 w-full">
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3 border border-slate-100 dark:border-slate-700/50 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider block mb-1">Keyword Coverage</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-black text-slate-800 dark:text-slate-200 leading-none">{matchedKeywords.length}</span>
                      <span className="text-sm font-bold text-slate-400">/ {totalKeywords}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-100 dark:bg-slate-800 px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-between items-center w-full">
                  <span className="text-xs font-black uppercase text-slate-400 tracking-wider">Impact</span>
                  <span className="text-sm font-black text-slate-700 dark:text-slate-200 leading-none">
                    {matchScore >= 80 ? 'High' : matchScore >= 50 ? 'Medium' : 'Low'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ATS Formatting Analysis Card */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">ATS Formatting Analysis</h3>
            </div>
            
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-xs font-black text-slate-700 dark:text-slate-300">ATS Pass Rate</span>
              <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
                {fullAnalysisData?.atsScore?.percentage || 0}%
              </span>
            </div>
            
            {fullAnalysisData?.formattingAnalysis?.warnings?.length > 0 && (
              <div className="bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-900/30 p-4">
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5">Structural Warnings</h4>
                    <ul className="space-y-2">
                      {fullAnalysisData.formattingAnalysis.warnings.map((w, i) => (
                        <li key={i} className="text-[11px] font-medium text-rose-700 dark:text-rose-300/80 leading-relaxed">
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
            
            {fullAnalysisData?.sectionDetection?.missing?.length > 0 && (
              <div className="bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/30 p-4 mt-4">
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1.5">Missing Sections</h4>
                    <div className="flex flex-wrap gap-2">
                      {fullAnalysisData.sectionDetection.missing.map((sec, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-amber-100/50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </div>

      {/* BOTTOM FULL-WIDTH TABS */}
      {fullAnalysisData && (
        <div className="space-y-6 mt-8">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center shadow-inner">
              <Sparkles className="w-6 h-6 text-brand-500" />
            </div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Deep Insights & Action Plan</h1>
          </div>

          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden">
        {/* Tab Header Navigation */}
        <div className="flex border-b border-slate-100 dark:border-slate-800/80">
          <button 
            onClick={() => setActiveTab('category-breakdown')}
            className={`flex-1 sm:flex-none px-6 py-4 flex items-center justify-center gap-2 text-xs font-black transition-all ${activeTab === 'category-breakdown' ? 'text-brand-600 dark:text-brand-400 border-b-2 border-brand-500 bg-brand-50/30 dark:bg-brand-900/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
          >
            <Layers className="w-3.5 h-3.5" />
            Category Breakdown
          </button>
          <button 
            onClick={() => setActiveTab('keyword-analysis')}
            className={`flex-1 sm:flex-none px-6 py-4 flex items-center justify-center gap-2 text-xs font-black transition-all ${activeTab === 'keyword-analysis' ? 'text-brand-600 dark:text-brand-400 border-b-2 border-brand-500 bg-brand-50/30 dark:bg-brand-900/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
          >
            <Hash className="w-3.5 h-3.5" />
            Keyword Analysis
          </button>
          <button 
            onClick={() => setActiveTab('skill-gaps')}
            className={`flex-1 sm:flex-none px-6 py-4 flex items-center justify-center gap-2 text-xs font-black transition-all ${activeTab === 'skill-gaps' ? 'text-brand-600 dark:text-brand-400 border-b-2 border-brand-500 bg-brand-50/30 dark:bg-brand-900/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
          >
            <Target className="w-3.5 h-3.5" />
            Skill Gaps & Resources
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 md:p-8 min-h-[300px]">
          
          {activeTab === 'keyword-analysis' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Matched Keywords Panel */}
              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Matched Keywords</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {matchedKeywords.length > 0 ? (
                    matchedKeywords.map((kw) => (
                      <span 
                        key={kw}
                        className="px-3.5 py-1.5 rounded-full text-[11px] font-black bg-white dark:bg-[#1e293b] text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 shadow-sm"
                      >
                        {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No keywords matched yet.</span>
                  )}
                </div>
              </div>

              {/* Missing Keywords Panel */}
              <div className="bg-rose-50/50 dark:bg-rose-900/10 rounded-2xl border border-rose-100 dark:border-rose-900/30 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <XCircle className="w-5 h-5 text-rose-500" />
                  <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Missing Keywords</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {missingKeywords.length > 0 ? (
                    missingKeywords.map((kw) => (
                      <span 
                        key={kw}
                        className="px-3.5 py-1.5 rounded-full text-[11px] font-black bg-white dark:bg-[#1e293b] text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 shadow-sm"
                      >
                        {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No missing keywords!</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'category-breakdown' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fullAnalysisData?.categoryScores ? (
                Object.entries(fullAnalysisData.categoryScores).map(([category, data]) => (
                  <div key={category} className="space-y-4 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3">
                      <h4 className="font-black text-xs text-slate-700 dark:text-slate-300 capitalize">{category}</h4>
                      <span className="text-xs font-black text-brand-500">{data.percentage}%</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {data.matchedList?.map((kw) => (
                        <span key={kw} className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-50 text-emerald-600 text-[10px] font-bold">
                          <Check className="w-3 h-3" /> {kw}
                        </span>
                      ))}
                      {data.missingList?.map((kw) => (
                        <span key={kw} className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-50 text-rose-600 text-[10px] font-bold">
                          <X className="w-3 h-3" /> {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center text-sm text-slate-400 font-bold py-8">Run analysis to see category breakdown.</div>
              )}
            </div>
          )}

          {activeTab === 'skill-gaps' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Skill Gaps List */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4 text-brand-500" /> Actionable Advice
                </h3>
                {fullAnalysisData?.suggestions?.length > 0 ? (
                  fullAnalysisData.suggestions.map((sug, i) => (
                    <div key={i} className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-slate-800">{sug.keyword}</span>
                        <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 uppercase tracking-wider">{sug.priority}</span>
                        {sug.practiceTime && (
                          <span className="shrink-0 text-[10px] font-black text-brand-500 bg-brand-50 dark:bg-brand-950/30 px-2 py-1 rounded-lg ml-auto">
                            {sug.practiceTime}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{sug.tip}</p>
                      
                      {(sug.resources?.length > 0 || sug.project) && (
                        <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                          {sug.project && (
                            <div className="flex gap-2 items-start">
                              <Code className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                <span className="text-indigo-500 font-black">Project Idea:</span> {sug.project}
                              </span>
                            </div>
                          )}
                          
                          {sug.resources?.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {sug.resources.map((res, idx) => (
                                <a 
                                  key={idx} 
                                  href={res.url} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-[#0f172a] hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 text-[10px] font-extrabold border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
                                >
                                  <BookOpen className="w-3 h-3 text-slate-400" />
                                  {res.title}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center text-sm text-slate-400 font-bold py-8 border border-dashed border-slate-200 rounded-2xl">No skill gaps detected.</div>
                )}
              </div>
              {/* Soft Skills List */}
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-2 mb-4">
                  <Users className="w-4 h-4 text-teal-500" /> Interpersonal Profile
                </h3>
                <div className="flex flex-wrap gap-2 p-6 rounded-2xl border border-teal-100 bg-teal-50/50">
                  {fullAnalysisData?.softSkills?.found?.length > 0 ? (
                    fullAnalysisData.softSkills.found.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-white border border-teal-200 text-teal-700 text-xs font-bold shadow-sm">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">No soft skills detected.</span>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
        </div>
      )}
    </motion.div>
  );
}
