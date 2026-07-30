import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  CheckSquare, 
  Send, 
  Search, 
  MessageSquare, 
  Compass, 
  Bookmark, 
  Check, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  StickyNote,
  Inbox
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';

const USER_NAME = 'Krishnakant';

export default function DashboardOverview() {
  const navigate = useNavigate();
  const { 
    matchScore, 
    availableRoles,
    selectedRole, 
    getPortfolioProgress, 
    interviews,
    notes
  } = useJobToolkit();

  const progress = getPortfolioProgress();
  const currentRoleName = availableRoles.find(r => r.id === selectedRole)?.title || 'your target role';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Welcome Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#e5edff] dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-300">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10 max-w-xl">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 uppercase tracking-wider">
            Current Target Role
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Welcome, {USER_NAME} 👋
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            {matchScore > 0
              ? `Your resume is optimized for ${matchScore}% of ${currentRoleName} roles.`
              : `Select a target role and run a keyword check to see your ATS score.`}
          </p>
        </div>

        {/* Circular rocket badge */}
        <div className="relative shrink-0 flex items-center justify-center w-24 h-24 bg-white dark:bg-slate-800 rounded-full shadow-lg border border-slate-100 dark:border-slate-700/50">
          <svg className="w-20 h-20 -rotate-90">
            <circle cx="40" cy="40" r="34" className="stroke-slate-100 dark:stroke-slate-700 fill-none" strokeWidth="6" />
            <circle cx="40" cy="40" r="34" className="stroke-brand-500 fill-none transition-all duration-1000 ease-out" strokeWidth="6" strokeDasharray={`${2 * Math.PI * 34}`} strokeDashoffset={`${2 * Math.PI * 34 * (1 - matchScore / 100)}`} />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-base font-extrabold text-slate-800 dark:text-slate-100">{matchScore}%</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center shadow shadow-brand-500/50 border-2 border-white dark:border-slate-800">
            🚀
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: ATS Score */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
              <TrendingUp className="w-3 h-3" /> +12% vs last week
            </span>
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Resume ATS Score</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{matchScore}%</span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Strong</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-4">
              <div className="h-full bg-brand-500 transition-all duration-500" style={{ width: `${matchScore}%` }} />
            </div>
          </div>
        </div>

        {/* Card 2: Portfolio Ready */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <CheckSquare className="w-5 h-5" />
            </div>
            <button 
              onClick={() => navigate('/dashboard/portfolio')} 
              className="text-[10px] font-extrabold text-brand-500 hover:underline"
            >
              Complete now
            </button>
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Portfolio Ready</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-4">
              <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        {/* Card 3: Applications Sent */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400">Active Journey</span>
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Applications Sent</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{interviews.length}</span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">This month</span>
            </div>
            {/* Segmented bar */}
            <div className="flex gap-1 mt-4">
              {[1, 2, 3, 4, 5, 6].map((segment) => {
                const isFilled = interviews.length >= segment;
                return (
                  <div 
                    key={segment} 
                    className={`flex-1 h-1.5 rounded-full ${isFilled ? 'bg-brand-500' : 'bg-slate-100 dark:bg-slate-800'}`} 
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions (Col-span-2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-lg text-slate-800 dark:text-slate-200">Quick Actions</h3>
            <button 
              onClick={() => navigate('/dashboard')} 
              className="text-xs font-bold text-brand-500 hover:underline flex items-center gap-1"
            >
              View All Tools <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/dashboard/keyword-checker')}
              className="p-5 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200/40 dark:border-slate-800/80 hover:border-brand-500/50 text-left flex gap-4 transition-all duration-300 hover:shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">Scan Job Description</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Match your resume to keywords</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/dashboard/notes')}
              className="p-5 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200/40 dark:border-slate-800/80 hover:border-brand-500/50 text-left flex gap-4 transition-all duration-300 hover:shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">Practice Interview</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review pending questions</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/dashboard/portfolio')}
              className="p-5 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200/40 dark:border-slate-800/80 hover:border-brand-500/50 text-left flex gap-4 transition-all duration-300 hover:shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">Audit Portfolio</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Run checklist for UX/Dev</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/dashboard/interviews')}
              className="p-5 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200/40 dark:border-slate-800/80 hover:border-brand-500/50 text-left flex gap-4 transition-all duration-300 hover:shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                <Bookmark className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 group-hover:text-brand-500 transition-colors">Track Application</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Log a new job entry</p>
              </div>
            </button>
          </div>

          {/* CTA: Log an Interview */}
          <button
            onClick={() => navigate('/dashboard/interviews')}
            className="w-full rounded-3xl bg-slate-900 dark:bg-slate-800 text-white p-6 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden shadow-lg hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors duration-300 text-left group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-1 relative z-10 flex-1">
              <span className="text-[9px] font-extrabold bg-brand-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                Track your journey
              </span>
              <p className="font-extrabold text-sm mt-2">
                {interviews.length > 0
                  ? `You have ${interviews.length} application${interviews.length > 1 ? 's' : ''} tracked. Keep it up!`
                  : 'No applications logged yet. Start tracking your interview pipeline now.'}
              </p>
            </div>
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-3 shrink-0 relative z-10 group-hover:bg-brand-500/20 transition-colors">
              <Briefcase className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-extrabold text-white">Log Interview <ArrowRight className="inline w-3.5 h-3.5" /></span>
            </div>
          </button>
        </div>

        {/* Recent Updates Panel — driven by real state */}
        <div className="space-y-6">
          <h3 className="font-extrabold text-lg text-slate-800 dark:text-slate-200">Recent Updates</h3>

          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 shadow-sm">
            {interviews.length === 0 && notes.length === 0 ? (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-8 gap-3 text-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Inbox className="w-6 h-6 text-slate-400" />
                </div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  No activity yet. Add interviews or skill gap notes to see updates here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Latest interviews */}
                {interviews.slice(0, 2).map((iv, idx) => (
                  <div key={iv.id} className={`flex gap-4 ${idx > 0 ? 'border-t border-slate-100 dark:border-slate-800/50 pt-4' : ''}`}>
                    <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate">{iv.company} — {iv.role}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Stage: {iv.stage} · {iv.status}</p>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold block mt-1 uppercase">{iv.date}</span>
                    </div>
                  </div>
                ))}

                {/* Latest notes */}
                {notes.slice(0, 2).map((note, idx) => (
                  <div key={note.id} className="flex gap-4 border-t border-slate-100 dark:border-slate-800/50 pt-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      note.priority === 'High' ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-500'
                      : note.priority === 'Medium' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-500'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-400'
                    }`}>
                      <StickyNote className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate">{note.title}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{note.content}</p>
                      <span className={`text-[9px] font-bold block mt-1 uppercase ${
                        note.priority === 'High' ? 'text-rose-400' : note.priority === 'Medium' ? 'text-amber-400' : 'text-slate-400'
                      }`}>{note.priority} Priority</span>
                    </div>
                  </div>
                ))}

                <button 
                  onClick={() => navigate('/dashboard/summary')} 
                  className="w-full text-center text-xs font-bold text-slate-500 hover:text-brand-500 dark:text-slate-400 dark:hover:text-brand-400 pt-3 border-t border-slate-100 dark:border-slate-800/50 block"
                >
                  See all history
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
