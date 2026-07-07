import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Compass, 
  Sparkles, 
  Lightbulb, 
  Megaphone,
  Clock
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';

export default function PortfolioChecklist() {
  const { 
    checklist, 
    toggleChecklistItem, 
    getPortfolioProgress,
    addToast
  } = useJobToolkit();

  const progress = getPortfolioProgress();
  const completedCount = checklist.filter(item => item.completed).length;
  const totalCount = checklist.length;

  // Find first pending item for the "Next Milestone"
  const firstPendingItem = checklist.find(item => !item.completed);
  const nextMilestoneName = firstPendingItem ? firstPendingItem.label : 'All Done!';

  const handleAudit = () => {
    addToast('Scanning portfolio code & design structure...', 'info');
    setTimeout(() => {
      addToast('Portfolio Audit completed! Visual Appeal: Good. SEO: Average.', 'success');
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Readiness Score (Full width top) */}
      <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">Readiness Score</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              You have completed {completedCount} out of {totalCount} essential sections.
            </p>
          </div>
          <span className="text-xl font-extrabold text-brand-500 dark:text-brand-400 shrink-0">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Checklist (Col-span-2) */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Section Status</h3>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>Last updated: 2 hours ago</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {checklist.map((item) => (
              <div 
                key={item.id} 
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => toggleChecklistItem(item.id)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      item.completed 
                        ? 'bg-brand-500 border-brand-500 text-white shadow shadow-brand-500/20' 
                        : 'border-slate-200 dark:border-slate-700 hover:border-brand-500 bg-slate-50 dark:bg-slate-800'
                    }`}
                  >
                    {item.completed && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <span className={`text-xs font-bold transition-colors ${
                    item.completed ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {item.label}
                  </span>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                  item.completed 
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                    : 'bg-brand-50 text-brand-600 dark:bg-brand-950/20 dark:text-brand-400'
                }`}>
                  {item.completed ? 'Complete' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Cards Panel */}
        <div className="space-y-6">
          {/* Next Milestone */}
          <div className="rounded-3xl bg-brand-500 text-white p-5 shadow-lg glow-primary relative overflow-hidden flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="block text-[8px] font-bold text-brand-100 uppercase tracking-widest">Next Milestone</span>
              <h4 className="font-extrabold text-sm">{nextMilestoneName}</h4>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
              <Compass className="w-5 h-5" />
            </div>
          </div>

          {/* Almost there! */}
          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Almost there!</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mt-2 max-w-[200px]">
              Just a few more steps to a professional portfolio. You're outperforming 85% of applicants this month.
            </p>
            <button 
              onClick={() => {
                if (firstPendingItem) toggleChecklistItem(firstPendingItem.id);
              }}
              className="mt-5 w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold shadow transition-colors"
            >
              Complete Now
            </button>
          </div>

          {/* Quick Tip */}
          <div className="rounded-3xl border border-dashed border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] p-5 flex gap-4">
            <div className="w-8 h-8 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Quick Tip</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed mt-1">
                Adding a <strong>custom domain</strong> increases recruiter trust by 40%. It's the best time to deploy your portfolio!
              </p>
            </div>
          </div>

          {/* Strength & Metrics */}
          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm">
            <div className="flex items-center gap-4 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800/50">
              <div className="relative flex items-center justify-center w-12 h-12 bg-slate-50 dark:bg-slate-800/30 rounded-full shrink-0">
                <svg className="w-10 h-10 -rotate-90">
                  <circle cx="20" cy="20" r="16" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="3" />
                  <circle cx="20" cy="20" r="16" className="stroke-brand-500 fill-none" strokeWidth="3" strokeDasharray={`${2 * Math.PI * 16}`} strokeDashoffset={`${2 * Math.PI * 16 * (1 - progress / 100)}`} />
                </svg>
                <span className="absolute text-[10px] font-black text-slate-800 dark:text-white">{progress}%</span>
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200">Strength</h4>
                <p className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">Level: Intermediate</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <span>Visual Appeal</span>
                  <span className="text-brand-500">Good</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500" style={{ width: '80%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <span>SEO Ready</span>
                  <span className="text-amber-500">Average</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: '50%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Alert Banner */}
      <div className="rounded-3xl bg-brand-50 dark:bg-brand-950/15 border border-brand-100 dark:border-brand-900/30 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Ready for Review?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mt-1">
              Our AI can scan your projects and give you specific technical feedback on your code and UI/UX before you send it to recruiters.
            </p>
          </div>
        </div>

        <button 
          onClick={handleAudit}
          className="px-5 py-3 bg-brand-100 hover:bg-brand-200 text-brand-700 dark:bg-brand-900/30 dark:hover:bg-brand-900/50 dark:text-brand-400 rounded-xl text-xs font-bold shrink-0 transition-colors"
        >
          Run Portfolio Audit
        </button>
      </div>
    </motion.div>
  );
}
