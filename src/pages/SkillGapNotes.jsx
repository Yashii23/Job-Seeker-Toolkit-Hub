import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  Info,
  X
} from 'lucide-react';
import { useJobToolkit } from '../context/JobToolkitContext';

export default function SkillGapNotes() {
  const { 
    notes, 
    addNote, 
    updateNote, 
    deleteNote 
  } = useJobToolkit();

  // Modal states
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Filter state
  const [filterPriority, setFilterPriority] = useState('All');

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle('');
    setContent('');
    setPriority('Medium');
    setIsOpen(true);
  };

  const handleOpenEdit = (note) => {
    setEditingItem(note);
    setTitle(note.title);
    setContent(note.content);
    setPriority(note.priority);
    setIsOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const payload = {
      title,
      content,
      priority
    };

    if (editingItem) {
      updateNote({ ...payload, id: editingItem.id });
    } else {
      addNote(payload);
    }
    setIsOpen(false);
  };

  const getPriorityStyle = (p) => {
    switch (p) {
      case 'High':
        return 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 border border-rose-100/20';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-100/20';
      case 'Low':
        return 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 border border-blue-100/20';
      default:
        return 'bg-slate-50 text-slate-500';
    }
  };

  // Filter notes
  const filteredNotes = filterPriority === 'All' 
    ? notes 
    : notes.filter(note => note.priority === filterPriority);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Page Title / Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/50 dark:border-slate-800/50">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Skill Gap Notes</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
            Identify what's missing between you and your dream job. Actionable insights for upskilling.
          </p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow glow-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Note
        </button>
      </div>

      {/* Priority Filters */}
      <div className="flex flex-wrap gap-2">
        {['All', 'High', 'Medium', 'Low'].map((p) => (
          <button 
            key={p}
            onClick={() => setFilterPriority(p)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
              filterPriority === p 
                ? 'bg-brand-500 border-brand-500 text-white shadow-sm shadow-brand-500/20' 
                : 'bg-white dark:bg-[#1e293b] border-slate-200/50 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-50'
            }`}
          >
            {p} Priority
          </button>
        ))}
      </div>

      {/* Notes Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredNotes.map((note) => (
            <motion.div 
              key={note.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm group min-h-[180px] hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 group-hover:text-brand-500 transition-colors">
                    {note.title}
                  </h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${getPriorityStyle(note.priority)}`}>
                    {note.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  {note.content}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3 mt-4">
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider block">
                  {note.date}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleOpenEdit(note)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-brand-500 transition-colors"
                  >
                    <Edit2 className="w-4.5 h-4.5" />
                  </button>
                  <button 
                    onClick={() => deleteNote(note.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredNotes.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 italic">No notes found for this filter. Add one above!</div>
        )}
      </motion.div>

      {/* Add/Edit Note Modal */}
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
                  {editingItem ? 'Edit Skill Gap Note' : 'Add Skill Gap Note'}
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
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Skill Name / Topic</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. TypeScript, System Design"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Notes & Gap Description</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Describe what's missing and how you intend to close the gap..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full p-4 text-xs font-semibold leading-relaxed rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300 resize-none font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Priority Level</label>
                  <select 
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:outline-none focus:border-brand-500 text-slate-700 dark:text-slate-300"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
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
                    {editingItem ? 'Save Note' : 'Add Note'}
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
