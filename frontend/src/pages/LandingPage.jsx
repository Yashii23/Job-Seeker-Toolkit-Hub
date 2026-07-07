import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  ArrowRight, 
  Sparkles, 
  Search, 
  CheckSquare, 
  Calendar, 
  FileText, 
  Download,
  ShieldCheck,
  TrendingUp,
  Award,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 min-h-screen font-sans transition-colors duration-300 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-slate-50/80 dark:bg-[#0b0f19]/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-6 md:px-12 z-50 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center text-white shadow-lg glow-primary">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-indigo-500 dark:from-brand-500 dark:to-indigo-400 bg-clip-text text-transparent">
            JobToolkit
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-extrabold text-slate-500 dark:text-slate-400">
          <a href="#features" className="hover:text-brand-500 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-brand-500 transition-colors">Pricing</a>
          <a href="#resources" className="hover:text-brand-500 transition-colors">Resources</a>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="text-sm font-extrabold text-slate-500 hover:text-brand-500 transition-colors"
          >
            Login
          </button>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-extrabold shadow-md glow-primary transition-all duration-300 hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Hero Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100 dark:border-brand-900/40 text-xs font-bold text-brand-600 dark:text-brand-400 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Built for Early Career Professionals</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.1] mb-6 text-slate-900 dark:text-white"
        >
          Job Seeker <span className="bg-gradient-to-r from-brand-500 to-indigo-500 bg-clip-text text-transparent">Toolkit Hub</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed mb-8"
        >
          Track your job preparation, review your resume, and stay interview-ready with our all-in-one career cockpit designed for modern talent.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-extrabold shadow-lg glow-primary transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
          >
            Start Toolkit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl font-extrabold border border-slate-200 dark:border-slate-700 transition-all duration-300 shadow-sm"
          >
            View Demo
          </button>
        </motion.div>

        {/* Hero Dashboard Preview mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
          className="w-full max-w-5xl rounded-2xl border border-slate-200 dark:border-slate-800 p-3 bg-white/70 dark:bg-slate-900/60 backdrop-blur shadow-2xl relative"
        >
          <div className="w-full rounded-xl bg-white dark:bg-slate-900 overflow-hidden border border-slate-200/50 dark:border-slate-800/80 p-0 flex flex-col shadow-sm text-slate-800 dark:text-slate-200">
            {/* Mock Dashboard Top Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-200/40 dark:border-slate-800/40">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-brand-500 flex items-center justify-center text-white text-[10px] font-black shrink-0">
                  CF
                </div>
                <span className="font-extrabold text-xs tracking-tight">Careerforge</span>
              </div>
              <div className="hidden sm:flex items-center gap-5 text-[9px] font-extrabold text-slate-400">
                <span className="text-brand-500 dark:text-brand-400">Dashboard</span>
                <span>Job Search</span>
                <span>Applications</span>
                <span>Resources</span>
                <span>Profile</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0" />
                <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0" />
              </div>
            </div>

            {/* Dashboard Body Grid (2/3 and 1/3 split) */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-[9px]">
              
              {/* Left Column (2/3 width) */}
              <div className="md:col-span-2 space-y-4">
                
                {/* Your Career Journey Block */}
                <div className="p-3 border border-slate-100 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 space-y-2.5 text-left">
                  <h4 className="font-black text-slate-800 dark:text-slate-200">Your Career Journey</h4>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between font-bold text-slate-400">
                        <span>Profile Completion</span>
                        <span className="text-brand-500 font-extrabold">85%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500" style={{ width: '85%' }} />
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between font-bold text-slate-400">
                        <span>Resume Strength</span>
                        <span className="text-indigo-500 font-extrabold">70%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: '70%' }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between font-bold text-slate-400">
                        <span>Checklist Progress</span>
                        <span className="text-amber-500 font-extrabold">90%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500" style={{ width: '90%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Key Milestones radar chart mockup */}
                  <div className="p-3 border border-slate-100 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 flex flex-col justify-between text-left">
                    <h4 className="font-black text-slate-800 dark:text-slate-200">Key Milestones</h4>
                    
                    <div className="py-2 flex items-center justify-center">
                      <svg className="w-16 h-16" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="currentColor" className="text-slate-100 dark:text-slate-800/50" strokeWidth="1" strokeDasharray="3" fill="none" />
                        <circle cx="50" cy="50" r="25" stroke="currentColor" className="text-slate-100 dark:text-slate-800/50" strokeWidth="1" strokeDasharray="3" fill="none" />
                        <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" className="text-slate-100 dark:text-slate-800/50" strokeWidth="1" />
                        <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" className="text-slate-100 dark:text-slate-800/50" strokeWidth="1" />
                        <polygon points="50,22 82,35 68,70 38,75 22,55 35,30" fill="rgba(30, 80, 255, 0.15)" stroke="#1e50ff" strokeWidth="1.5" />
                      </svg>
                    </div>

                    <div className="flex justify-between items-center text-[7px] text-slate-400 font-extrabold">
                      <span>REACT / JS</span>
                      <span>TAILWIND</span>
                      <span>GIT</span>
                    </div>
                  </div>

                  {/* Search Analysis weekly chart mockup */}
                  <div className="p-3 border border-slate-100 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 flex flex-col justify-between text-left">
                    <h4 className="font-black text-slate-800 dark:text-slate-200">Search Analysis</h4>
                    
                    <div className="h-16 flex items-end justify-between px-1 pt-2 border-b border-l border-slate-200/20 dark:border-slate-800/20">
                      <div className="w-1.5 h-10 bg-slate-100 dark:bg-slate-800 rounded-t" />
                      <div className="w-1.5 h-7 bg-slate-100 dark:bg-slate-800 rounded-t" />
                      <div className="w-1.5 h-14 bg-brand-500 rounded-t shadow-sm" />
                      <div className="w-1.5 h-9 bg-slate-100 dark:bg-slate-800 rounded-t" />
                      <div className="w-1.5 h-5 bg-slate-100 dark:bg-slate-800 rounded-t" />
                    </div>

                    <span className="text-[7px] text-slate-400 font-extrabold text-right mt-1">Weekly Performance</span>
                  </div>
                </div>
              </div>

              {/* Right Column (1/3 width) */}
              <div className="space-y-4 text-left">
                {/* Upcoming Interviews */}
                <div className="p-3 border border-slate-100 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                  <h4 className="font-black text-slate-800 dark:text-slate-200">Upcoming Interviews</h4>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-extrabold block text-slate-700 dark:text-slate-300">Google</span>
                        <span className="text-[7px] text-slate-400">Oct 25, 10:15 AM</span>
                      </div>
                      <span className="text-brand-500 font-extrabold hover:underline cursor-pointer">Prep</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200/20 pt-1.5">
                      <div>
                        <span className="font-extrabold block text-slate-700 dark:text-slate-300">Amazon</span>
                        <span className="text-[7px] text-slate-400">Oct 28, 2:00 PM</span>
                      </div>
                      <span className="text-brand-500 font-extrabold hover:underline cursor-pointer">Prep</span>
                    </div>
                  </div>
                </div>

                {/* Recent Applications */}
                <div className="p-3 border border-slate-100 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                  <h4 className="font-black text-slate-800 dark:text-slate-200">Recent Applications</h4>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-extrabold block text-slate-700 dark:text-slate-300">TechCorp</span>
                        <span className="text-[7px] text-slate-400">Frontend Dev</span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-[6px] font-black uppercase">92% Match</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions grid */}
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="p-2 border border-slate-100 dark:border-slate-850 rounded-lg text-center font-extrabold text-[7px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                    Edit Profile
                  </div>
                  <div className="p-2 border border-slate-100 dark:border-slate-850 rounded-lg text-center font-extrabold text-[7px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                    Update Resume
                  </div>
                  <div className="p-2 border border-slate-100 dark:border-slate-850 rounded-lg text-center font-extrabold text-[7px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                    Practice Interview
                  </div>
                  <div className="p-2 border border-slate-100 dark:border-slate-850 rounded-lg text-center font-extrabold text-[7px] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
                    Explore Courses
                  </div>
                </div>

              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" className="py-20 bg-white dark:bg-[#0f172a]/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">Tools to Accelerate Your Career</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Everything you need to land your next role, faster.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Resume Checker */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="md:col-span-2 rounded-3xl bg-brand-50/50 dark:bg-brand-950/10 border border-brand-100/50 dark:border-brand-900/30 p-8 flex flex-col justify-between overflow-hidden relative group min-h-[350px]"
            >
              <div className="max-w-md">
                <div className="w-12 h-12 rounded-2xl bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-6 shadow-sm">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 text-slate-900 dark:text-white">Resume Checker</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Our AI-driven engine analyzes your resume against industry standards and specific job descriptions to boost your hit rate.
                </p>
              </div>
              <div className="relative bottom-0 right-0 w-full h-32 rounded-t-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-3 shadow-md group-hover:translate-y-2 transition-transform duration-300">
                <div className="flex gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-green-600 dark:bg-green-950/20 dark:text-green-400">React</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-green-600 dark:bg-green-950/20 dark:text-green-400">Tailwind</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400">TypeScript</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="w-[85%] h-full bg-brand-500" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 block mt-2 text-right">85% Strength</span>
              </div>
            </motion.div>

            {/* Portfolio Checklist */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/50 p-8 flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-6">
                  <CheckSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 text-slate-900 dark:text-white">Portfolio Checklist</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Don't miss a beat. From case studies to contact info, we ensure your work shines.
                </p>
              </div>
              <div className="space-y-2 bg-slate-50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800/50">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-2">✓ Case Study Structure</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-green-50 text-green-600 dark:bg-green-950/20">Done</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500">
                  <span className="flex items-center gap-2">○ Custom Domain</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-slate-100 text-slate-400 dark:bg-slate-900/50">Pending</span>
                </div>
              </div>
            </motion.div>

            {/* Interview Tracker */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-slate-900 p-8 text-white flex flex-col justify-between min-h-[350px] shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-slate-200 mb-6">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold mb-3">Interview Tracker</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Organize your pipeline. Track states, dates, and follow-ups in one view.
                </p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold">Google - UX Lead</h4>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Oct 24, 2023</span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-brand-500 text-white uppercase tracking-wider">Applied</span>
              </div>
            </motion.div>

            {/* Skill Gap Notes */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/50 p-8 flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-6">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold mb-3 text-slate-900 dark:text-white">Skill Gap Notes</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Identify what's missing between you and your dream job. Actionable insights for upskilling.
                </p>
              </div>
              <div className="p-3 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center text-xs font-bold text-slate-400">
                + Add Custom Skill Alert
              </div>
            </motion.div>

            {/* Download Summary */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-600 p-8 text-white flex flex-col justify-between min-h-[350px] shadow-xl glow-primary"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6">
                  <Download className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold mb-3">Download Summary</h3>
                <p className="text-brand-100 text-sm leading-relaxed mb-6">
                  Export your progress in a beautiful career PDF profile.
                </p>
              </div>
              <button 
                onClick={() => navigate('/dashboard/summary')} 
                className="w-full py-3 bg-white text-brand-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow"
              >
                Download Now
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Step Roadmap */}
      <section className="py-20 bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900 dark:text-white">
              Master your job search in <span className="text-brand-500">5 simple steps</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-lg mb-10">
              Our structured approach removes the guesswork from the application process.
            </p>

            <div className="space-y-6">
              {[
                { step: 1, title: 'Profile Audit', desc: 'Submit your current materials for an instant health score.' },
                { step: 2, title: 'Resume Polish', desc: 'Refine your bullets using our high-impact action verbs database.' },
                { step: 3, title: 'Target Mapping', desc: 'Identify companies that match your values and skill set.' },
                { step: 4, title: 'Interview Prep', desc: 'Practice with tailored questions for your specific role.' },
                { step: 5, title: 'Final Review', desc: 'Get a final readiness report and export your toolkit.' }
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-extrabold shrink-0 shadow-sm">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{item.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center">
            {/* Visual Roadmap graphic placeholder */}
            <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
              <h3 className="font-extrabold text-slate-800 dark:text-slate-200 mb-6 flex items-center justify-between">
                <span>Manage Your Career Journey</span>
                <ArrowUpRight className="w-5 h-5 text-brand-500" />
              </h3>
              
              <div className="relative h-48 w-full border-b border-l border-slate-100 dark:border-slate-800 flex items-end">
                {/* Simulated ascending line */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0 90 Q 25 70 50 40 T 100 10" fill="none" stroke="url(#gradient)" strokeWidth="3" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1e50ff" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  {/* Nodes */}
                  <circle cx="25" cy="73" r="3" fill="#1e50ff" />
                  <circle cx="50" cy="40" r="3" fill="#1e50ff" />
                  <circle cx="75" cy="25" r="3" fill="#1e50ff" />
                </svg>
                
                <div className="absolute left-[25%] bottom-[30%] bg-brand-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm">
                  Resume: 90%
                </div>
                <div className="absolute right-[10%] top-[15%] bg-indigo-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm">
                  Hired!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Container */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-16 text-center border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,80,255,0.15),transparent)] pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 relative z-10">
            Ready to land that dream role?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-10 leading-relaxed relative z-10">
            Join 10,000+ early career professionals who have streamlined their job search process.
          </p>
          
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-8 py-4 bg-brand-500 hover:bg-brand-600 rounded-xl font-extrabold shadow-lg glow-primary relative z-10 transition-all duration-300 hover:scale-105"
          >
            Launch Your Toolkit Now
          </button>
          <span className="block text-[10px] text-slate-500 font-bold mt-3 uppercase tracking-wider relative z-10">
            No credit card required. Free 7-day trial of Pro features.
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f19] pt-16 pb-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white shadow shadow-brand-500/50">
                <Briefcase className="w-4.5 h-4.5" />
              </div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white">JobToolkit</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Empowering the next generation of talent with high-efficiency career tools.
            </p>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-slate-950 dark:text-slate-300 uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
              <li><button onClick={() => navigate('/dashboard/keyword-checker')} className="hover:text-brand-500 transition-colors">Resume Checker</button></li>
              <li><button onClick={() => navigate('/dashboard/interviews')} className="hover:text-brand-500 transition-colors">Interview Tracker</button></li>
              <li><button onClick={() => navigate('/dashboard/portfolio')} className="hover:text-brand-500 transition-colors">Portfolio Review</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-slate-950 dark:text-slate-300 uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-slate-950 dark:text-slate-300 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
              <li><a href="#" className="hover:text-brand-500 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-slate-100 dark:border-slate-800/80 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
            © 2026 Job Seeker Toolkit Hub. All rights reserved.
          </span>
          <div className="flex gap-4 text-[11px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-brand-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
