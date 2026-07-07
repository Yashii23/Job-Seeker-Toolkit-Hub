import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Trophy,
  Calendar,
  Clock,
  Award,
  XCircle,
  Briefcase,
  X
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';

export default function InterviewTracker() {
  const { 
    interviews, 
    addInterview, 
    updateInterview, 
    deleteInterview 
  } = useJobToolkit();

  // Modal states
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form states
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [stage, setStage] = useState('Technical');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Applied');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const handleOpenAdd = () => {
    setEditingItem(null);
    setCompany('');
    setRole('');
    setStage('Technical');
    setDate(new Date().toISOString().split('T')[0]);
    setStatus('Applied');
    setIsOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setCompany(item.company);
    setRole(item.role);
    setStage(item.stage);
    setDate(item.date);
    setStatus(item.status);
    setIsOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim() || !date) return;

    const payload = {
      company,
      role,
      stage,
      date,
      status
    };

    if (editingItem) {
      updateInterview({ ...payload, id: editingItem.id });
    } else {
      addInterview(payload);
    }
    setIsOpen(false);
  };

  // Metrics calculations
  const totalApps = interviews.length;
  const ongoing = interviews.filter(item => item.status === 'Interview Scheduled').length;
  const offers = interviews.filter(item => item.status === 'Selected').length;
  const rejected = interviews.filter(item => item.status === 'Rejected').length;

  // Pagination
  const totalPages = Math.ceil(interviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedInterviews = interviews.slice(startIndex, startIndex + itemsPerPage);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Interview Scheduled':
        return 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-100/20';
      case 'Selected':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100/20';
      case 'Applied':
        return 'bg-slate-50 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border border-slate-200/20';
      case 'Rejected':
        return 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100/20';
      default:
        return 'bg-slate-50 text-slate-500';
    }
  };

  // Get letter avatar color matching company name hash
  const getAvatarColor = (name) => {
    const code = name.charCodeAt(0) || 65;
    if (code % 4 === 0) return 'bg-[#ebf0ff] text-brand-600 dark:bg-brand-950/30 dark:text-brand-400';
    if (code % 4 === 1) return 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400';
    if (code % 4 === 2) return 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400';
    return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 flex justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Total Applications</span>
            <span className="text-2xl font-black text-slate-800 dark:text-white mt-1 block">{totalApps}</span>
            <span className="text-[10px] font-semibold text-slate-400 block mt-1">+2 this week</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/20 text-brand-500 flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 flex justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Ongoing Interviews</span>
            <span className="text-2xl font-black text-slate-800 dark:text-white mt-1 block">{ongoing}</span>
            <span className="text-[10px] font-bold text-amber-500 block mt-1">Next: Tomorrow 10am</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 flex justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Offers Received</span>
            <span className="text-2xl font-black text-slate-800 dark:text-white mt-1 block">{offers}</span>
            <span className="text-[10px] font-semibold text-slate-400 block mt-1">Ready for review</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 flex justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Rejected</span>
            <span className="text-2xl font-black text-slate-800 dark:text-white mt-1 block">{rejected}</span>
            <span className="text-[10px] font-semibold text-slate-400 block mt-1">Archive updated</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Pipeline Table */}
      <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/50">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">Interview Pipeline</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Track your progress and manage upcoming rounds.
            </p>
          </div>
          <button 
            onClick={handleOpenAdd}
            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow glow-primary self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Interview
          </button>
        </div>

        {/* Table layout */}
        <div className="overflow-x-auto min-w-full">
          <table className="w-full text-left text-xs font-semibold text-slate-500 dark:text-slate-400">
            <thead>
              <tr className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800/50">
                <th className="py-3 pr-4">Company</th>
                <th className="py-3 pr-4">Role</th>
                <th className="py-3 pr-4">Stage</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {paginatedInterviews.map((item) => (
                <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${getAvatarColor(item.company)}`}>
                        {item.company.charAt(0)}
                      </div>
                      <span className="font-extrabold text-slate-800 dark:text-slate-200">{item.company}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-slate-700 dark:text-slate-300 font-bold">{item.role}</td>
                  <td className="py-4 pr-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700/50">
                      {item.stage}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-slate-400 dark:text-slate-500 font-semibold">{item.date}</td>
                  <td className="py-4 pr-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${getStatusStyle(item.status)}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button 
                        onClick={() => handleOpenEdit(item)}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-brand-500 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteInterview(item.id)}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedInterviews.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 italic">No interview records logged. Add one above!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/50">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
              Showing {startIndex + 1} - {Math.min(startIndex + itemsPerPage, interviews.length)} of {interviews.length} interviews
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 disabled:opacity-50 disabled:pointer-events-none"
              >
                Previous
              </button>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 disabled:opacity-50 disabled:pointer-events-none"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Row split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Application Velocity Chart (Col-span-2) */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Application Velocity</h3>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Weekly Frequency</span>
          </div>

          <div className="h-40 flex items-end justify-between px-4 pt-4 border-l border-b border-slate-100 dark:border-slate-800/50 relative">
            {/* Horizontal grid lines */}
            <div className="absolute top-[25%] left-0 right-0 h-[1px] bg-slate-50 dark:bg-slate-800/50 pointer-events-none" />
            <div className="absolute top-[50%] left-0 right-0 h-[1px] bg-slate-50 dark:bg-slate-800/50 pointer-events-none" />
            <div className="absolute top-[75%] left-0 right-0 h-[1px] bg-slate-50 dark:bg-slate-800/50 pointer-events-none" />

            {/* CSS graph bars */}
            {[
              { day: 'Mon', count: 3, percent: '35%' },
              { day: 'Tue', count: 2, percent: '22%' },
              { day: 'Wed', count: 6, percent: '75%', bold: true },
              { day: 'Thu', count: 4, percent: '48%' },
              { day: 'Fri', count: 1, percent: '12%' }
            ].map((bar) => (
              <div key={bar.day} className="flex flex-col items-center gap-2 w-12 z-10">
                <span className="text-[10px] font-bold text-slate-400">{bar.count}</span>
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: bar.percent }}
                  transition={{ duration: 1 }}
                  className={`w-4 rounded-t-md ${bar.bold ? 'bg-brand-500 glow-primary' : 'bg-slate-200 dark:bg-slate-800'}`} 
                />
                <span className={`text-[10px] font-extrabold ${bar.bold ? 'text-brand-500' : 'text-slate-400'}`}>
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Ready for the Next Round recommendation */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-600 p-6 text-white shadow-xl glow-primary flex flex-col justify-between min-h-[220px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm">Ready for the Next Round?</h4>
              <p className="text-[11px] leading-relaxed text-brand-100 font-semibold mt-2">
                Your technical interview with Google is in 18 hours. Review your "Keyword Checker" notes to prepare.
              </p>
            </div>
          </div>
          <button className="w-full mt-4 py-3 bg-white text-brand-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-all shadow">
            Open Study Guide
          </button>
        </div>
      </div>

      {/* CRUD Add/Edit Dialog Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 shadow-2xl z-10"
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800/50">
                <h3 className="font-black text-slate-800 dark:text-slate-100 text-sm">
                  {editingItem ? 'Edit Interview Round' : 'Log New Interview Round'}
                </h3>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Company Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Google, Meta"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Target Role</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Senior Frontend Developer"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Interview Stage</label>
                    <select 
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Technical">Technical</option>
                      <option value="HR Round">HR Round</option>
                      <option value="Onsite">Onsite</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Date</label>
                    <input 
                      type="date" 
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Status</label>
                  <select 
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview Scheduled">Interview Scheduled</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold shadow glow-primary"
                  >
                    {editingItem ? 'Save Changes' : 'Add to Pipeline'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
