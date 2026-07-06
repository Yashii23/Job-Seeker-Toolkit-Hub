import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  BarChart3, 
  Search, 
  CheckSquare, 
  Calendar, 
  FileText, 
  Settings, 
  HelpCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import avatarImg from '../assets/avatar.jpg';

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: 'Summary', path: '/dashboard', icon: BarChart3 },
    { name: 'Keyword Checker', path: '/dashboard/keyword-checker', icon: Search },
    { name: 'Portfolio Checklist', path: '/dashboard/portfolio', icon: CheckSquare },
    { name: 'Interview Tracker', path: '/dashboard/interviews', icon: Calendar },
    { name: 'Skill Gap Notes', path: '/dashboard/notes', icon: FileText },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] h-screen flex flex-col justify-between shrink-0 relative z-30 transition-colors duration-300">
      <div>
        {/* Brand Logo */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/50 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center text-white shadow-lg glow-primary">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-indigo-500 dark:from-brand-500 dark:to-indigo-400 bg-clip-text text-transparent">
            JobToolkit
          </span>
        </div>

        {/* User Profile Info */}
        <div className="p-5 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800/50">
          <img 
            src={avatarImg} 
            alt="Alex Career" 
            className="w-10 h-10 rounded-full object-cover border-2 border-brand-500/20"
          />
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Alex Career</h4>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Early Career Pro</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => `
                  relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive 
                    ? 'text-brand-600 dark:text-brand-500 bg-brand-50 dark:bg-brand-950/30' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500 rounded-r-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <item.icon className="w-5 h-5 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer / Upgrade Banner */}
      <div className="p-4 space-y-4">
        {/* Pro Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-600 p-4 text-white shadow-xl glow-primary">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-brand-500/20 rounded-full blur-xl" />
          
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/20 uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3" /> Pro Plan
            </span>
            <h5 className="font-extrabold text-sm mb-1">Unlock AI Tools</h5>
            <p className="text-[11px] text-brand-100 mb-3 leading-relaxed">
              Unlock AI-powered resume tailoring and mock interviews.
            </p>
            <button className="w-full py-2 bg-white text-brand-600 hover:bg-brand-50 dark:bg-slate-100 dark:hover:bg-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm group">
              Upgrade to Pro
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Settings & Support */}
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
            <Settings className="w-4 h-4 text-slate-400" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
            <HelpCircle className="w-4 h-4 text-slate-400" />
            Support
          </button>
        </div>
      </div>
    </aside>
  );
}
