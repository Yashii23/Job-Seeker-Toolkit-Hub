import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Bell, 
  Sun, 
  Moon, 
  Search, 
  CheckCircle,
  Menu,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';
import avatarImg from '../assets/avatar.jpg';

export default function Header() {
  const location = useLocation();
  const { theme, setTheme, getPortfolioProgress } = useJobToolkit();
  const [showNotifications, setShowNotifications] = useState(false);

  // No hardcoded notifications — will be driven by real events
  const notifications = [];

  // Resolve active section name for breadcrumbs
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard': return 'Dashboard';
      case '/dashboard/keyword-checker': return 'Keyword Checker';
      case '/dashboard/portfolio': return 'Portfolio Readiness';
      case '/dashboard/interviews': return 'Interview Tracker';
      case '/dashboard/notes': return 'Skill Gap Notes';
      case '/dashboard/summary': return 'Readiness Summary';
      default: return 'Dashboard';
    }
  };

  const progress = getPortfolioProgress();

  return (
    <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] px-6 flex items-center justify-between relative z-20 transition-colors duration-300">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2">
        <Menu className="w-5 h-5 text-slate-400 lg:hidden cursor-pointer" />
        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          <span>JobToolkit</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-brand-500 dark:text-brand-400">{getPageTitle()}</span>
        </div>
        <h1 className="md:hidden font-extrabold text-lg text-slate-800 dark:text-slate-200">
          {getPageTitle()}
        </h1>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search tools..." 
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300 transition-colors"
          />
        </div>

        {/* Dynamic Progress Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100 dark:border-brand-900/30 text-xs font-extrabold text-brand-600 dark:text-brand-400">
          <CheckCircle className="w-3.5 h-3.5 text-brand-500 dark:text-brand-400" />
          <span>Profile {progress}% Complete</span>
        </div>

        {/* Dark Mode Toggle */}
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/30 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:text-brand-500 transition-all duration-300"
          title="Toggle Theme"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/30 dark:border-slate-700/50 text-slate-500 dark:text-slate-400 hover:text-brand-500 transition-all duration-300 relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-white dark:ring-[#0f172a]" />
          </button>

          {showNotifications && (
            <>
              {/* Overlay to close popover */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#1e293b] rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand-500" /> Recent Updates
                  </h3>
                  <button className="text-[10px] font-bold text-brand-500 hover:underline">Mark all read</button>
                </div>
                
                {notifications.length > 0 ? (
                  <div className="mt-3 space-y-3">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-2.5 ${notif.unread ? 'bg-brand-50/20 dark:bg-brand-950/10' : ''}`}
                      >
                        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notif.unread ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate">{notif.title}</h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{notif.desc}</p>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider block mt-1">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 mb-2 flex flex-col items-center gap-2 text-center py-4">
                    <span className="text-2xl">🔔</span>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500">No notifications yet.</p>
                    <p className="text-[10px] text-slate-400">Activity from interviews and notes will appear here.</p>
                  </div>
                )}
                
                <button 
                  className="w-full mt-3 py-2 text-center text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30 rounded-xl transition-colors"
                  onClick={() => setShowNotifications(false)}
                >
                  See all history
                </button>
              </div>
            </>
          )}
        </div>

        {/* User Name + Avatar */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Krishnakant</span>
          <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-extrabold border border-brand-600 shadow-sm">
            KK
          </div>
        </div>
      </div>
    </header>
  );
}
