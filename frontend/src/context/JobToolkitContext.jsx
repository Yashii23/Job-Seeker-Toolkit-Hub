import React, { createContext, useContext, useState, useEffect } from 'react';

const JobToolkitContext = createContext();

// ─── Seed / fallback data (used when backend is unreachable) ───────────────────

const fallbackChecklist = [
  { id: 1, label: 'About Me', completed: true },
  { id: 2, label: 'Resume (PDF & Viewable)', completed: true },
  { id: 3, label: 'Projects (Min. 3 showcase)', completed: true },
  { id: 4, label: 'GitHub Profile Link', completed: true },
  { id: 5, label: 'LinkedIn Profile Link', completed: true },
  { id: 6, label: 'Contact Form', completed: false },
  { id: 7, label: 'Responsive Design Check', completed: true },
  { id: 8, label: 'Deployment (Live URL)', completed: false },
];

const fallbackInterviews = [
  { id: '1', company: 'Google', role: 'Senior Product Designer', stage: 'Technical', date: '2023-10-24', status: 'Interview Scheduled' },
  { id: '2', company: 'Meta', role: 'UI Engineer', stage: 'HR Round', date: '2023-10-22', status: 'Selected' },
  { id: '3', company: 'FlowState AI', role: 'Founding Designer', stage: 'Applied', date: '2023-10-20', status: 'Applied' },
  { id: '4', company: 'Stripe', role: 'Product Manager', stage: 'Technical', date: '2023-10-15', status: 'Rejected' },
];

const fallbackNotes = [
  { id: '1', title: 'TypeScript Fundamentals', content: 'Missing TypeScript in portfolio. Need to build a React + TS project to bridge this gap.', priority: 'High', date: '2 days ago' },
  { id: '2', title: 'Redux Toolkit', content: 'Add a small state-management project to showcase Redux toolkit usage. Mention it in resume bullets.', priority: 'Low', date: '3 days ago' },
  { id: '3', title: 'System Design Basics', content: 'Review system design concepts like scaling, load balancing, and caching for senior roles.', priority: 'Medium', date: '5 days ago' },
];

// ─── Predefined role keyword data ─────────────────────────────────────────────

export const roleData = {
  frontend: {
    roleName: 'Frontend Developer',
    resumeText: 'Experienced Frontend Developer with a strong focus on building responsive web applications using React and JavaScript. Expert in CSS frameworks like Tailwind CSS. Proven track record of integrating RESTful APIs and optimizing performance for high-traffic sites. Passionate about clean code and modern UI/UX principles. Seeking a role to leverage skills in a dynamic development team.',
    keywords: ['React', 'Tailwind', 'JavaScript', 'API', 'Redux', 'TypeScript'],
    matched: ['React', 'Tailwind', 'JavaScript', 'API'],
    missing: ['Redux', 'TypeScript'],
  },
  analyst: {
    roleName: 'Data Analyst',
    resumeText: 'Detail-oriented Data Analyst with 3 years of experience specializing in statistical analysis, data visualization, and reporting. Proficient in writing complex SQL queries and scripting in Python for data cleaning and pipeline creation. Skilled in building interactive dashboards using Tableau. Strong communicator adept at translating complex data findings into business insights.',
    keywords: ['SQL', 'Python', 'Excel', 'Tableau', 'R', 'PowerBI'],
    matched: ['SQL', 'Python', 'Excel', 'Tableau'],
    missing: ['R', 'PowerBI'],
  },
  java: {
    roleName: 'Java Developer',
    resumeText: 'Software Engineer with strong background in backend development using Java and Spring Boot framework. Skilled in database management using SQL and writing efficient queries. Familiar with git version control and agile methodologies. Enthusiastic team player looking to contribute backend architecture expertise.',
    keywords: ['Java', 'Spring Boot', 'SQL', 'Git', 'Docker', 'AWS'],
    matched: ['Java', 'Spring Boot', 'SQL', 'Git'],
    missing: ['Docker', 'AWS'],
  },
};

// ─── API helpers ───────────────────────────────────────────────────────────────

const BASE = 'http://localhost:3001/api';
const API_BASE = 'http://localhost:3001/api/resume';

const api = {
  get: (path) => fetch(`${BASE}${path}`).then((r) => r.json()),
  post: (path, body) =>
    fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
  put: (path, body) =>
    fetch(`${BASE}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => r.json()),
  del: (path) => fetch(`${BASE}${path}`, { method: 'DELETE' }).then((r) => r.json()),
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export const JobToolkitProvider = ({ children }) => {
  // Theme state (still in localStorage — purely UI preference)
  const [theme, setTheme] = useState(() => localStorage.getItem('jt-theme') || 'light');

  // Active dashboard tab
  const [activeTab, setActiveTab] = useState('summary');

  // Resume / keyword states (Backend integrated)
  const [resumeText, setResumeText] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [availableRoles, setAvailableRoles] = useState([]);
  const [customKeywords, setCustomKeywords] = useState('');
  const [matchScore, setMatchScore] = useState(0);
  const [matchedKeywords, setMatchedKeywords] = useState([]);
  const [missingKeywords, setMissingKeywords] = useState([]);
  const [fullAnalysisData, setFullAnalysisData] = useState(null);

  // Server-persisted states
  const [checklist, setChecklist] = useState(fallbackChecklist);
  const [interviews, setInterviews] = useState(fallbackInterviews);
  const [notes, setNotes] = useState(fallbackNotes);

  // Loading flag
  const [dataLoaded, setDataLoaded] = useState(false);

  // Toast state
  const [toasts, setToasts] = useState([]);

  // ── Apply dark class to <html> ──────────────────────────────────────────────
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('jt-theme', theme);
  }, [theme]);

  // ── Fetch available roles from backend on mount ─────────────────────────────
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await fetch(`${API_BASE}/roles`);
        const data = await res.json();
        if (data.success && data.data) {
          setAvailableRoles(data.data);
          if (data.data.length > 0) {
            selectPredefinedRole(data.data[0].id);
          }
        }
      } catch (err) {
        console.error('Failed to fetch roles', err);
      }
    };
    fetchRoles();
  }, []);

  // ── Load all server data on mount ──────────────────────────────────────────
  useEffect(() => {
    Promise.all([
      api.get('/checklist'),
      api.get('/interviews'),
      api.get('/notes'),
    ])
      .then(([cl, iv, nt]) => {
        if (cl && cl.length) setChecklist(cl);
        if (iv && iv.length) setInterviews(iv);
        if (nt && nt.length) setNotes(nt);
      })
      .catch(() => {
        // Backend unreachable — silently use fallback data
        console.warn('Backend offline: using in-memory fallback data.');
      })
      .finally(() => setDataLoaded(true));
  }, []);

  // ── Toast helpers ───────────────────────────────────────────────────────────
  const addToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ── Checklist ───────────────────────────────────────────────────────────────
  const toggleChecklistItem = async (id) => {
    const item = checklist.find((i) => i.id === id);
    const updated = { ...item, completed: !item.completed };
    // Optimistic update
    setChecklist((prev) => prev.map((i) => (i.id === id ? updated : i)));
    try {
      await api.put(`/checklist/${id}`, updated);
    } catch {
      // Revert on failure
      setChecklist((prev) => prev.map((i) => (i.id === id ? item : i)));
      addToast('Failed to update checklist.', 'error');
      return;
    }
    addToast('Portfolio checklist updated!', 'info');
  };

  // ── Interviews ──────────────────────────────────────────────────────────────
  const addInterview = async (interview) => {
    try {
      const created = await api.post('/interviews', interview);
      setInterviews((prev) => [created, ...prev]);
      addToast(`Added interview for ${created.company}!`, 'success');
    } catch {
      addToast('Failed to add interview.', 'error');
    }
  };

  const updateInterview = async (updatedItem) => {
    try {
      const saved = await api.put(`/interviews/${updatedItem.id}`, updatedItem);
      setInterviews((prev) => prev.map((i) => (i.id === saved.id ? saved : i)));
      addToast(`Updated interview for ${saved.company}!`, 'success');
    } catch {
      addToast('Failed to update interview.', 'error');
    }
  };

  const deleteInterview = async (id) => {
    const deleted = interviews.find((i) => i.id === id);
    setInterviews((prev) => prev.filter((i) => i.id !== id)); // optimistic
    try {
      await api.del(`/interviews/${id}`);
      addToast(`Deleted interview for ${deleted?.company || 'company'}`, 'warning');
    } catch {
      setInterviews((prev) => [deleted, ...prev]); // revert
      addToast('Failed to delete interview.', 'error');
    }
  };

  // ── Notes ───────────────────────────────────────────────────────────────────
  const addNote = async (note) => {
    try {
      const created = await api.post('/notes', note);
      setNotes((prev) => [created, ...prev]);
      addToast(`Saved note: "${created.title}"`, 'success');
    } catch {
      addToast('Failed to save note.', 'error');
    }
  };

  const updateNote = async (updatedNote) => {
    try {
      const saved = await api.put(`/notes/${updatedNote.id}`, updatedNote);
      setNotes((prev) => prev.map((n) => (n.id === saved.id ? { ...n, ...saved } : n)));
      addToast(`Updated note: "${saved.title}"`, 'success');
    } catch {
      addToast('Failed to update note.', 'error');
    }
  };

  const deleteNote = async (id) => {
    const deleted = notes.find((n) => n.id === id);
    setNotes((prev) => prev.filter((n) => n.id !== id)); // optimistic
    try {
      await api.del(`/notes/${id}`);
      addToast(`Deleted note: "${deleted?.title || 'note'}"`, 'warning');
    } catch {
      setNotes((prev) => [deleted, ...prev]); // revert
      addToast('Failed to delete note.', 'error');
    }
  };

  // ── Resume keyword analysis (Backend integrated) ──────────────────────────
  const analyzeResume = async (customText = null, customRole = null) => {
    const activeText = customText !== null ? customText : resumeText;
    const activeRole = customRole !== null ? customRole : selectedRole;
    
    if (!activeRole) {
      addToast('Please specify a target job role!', 'warning');
      return;
    }
    if (!activeText || !activeText.trim()) {
      addToast('Please provide resume text to analyze!', 'warning');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: activeRole, resumeText: activeText })
      });
      const data = await response.json();

      if (data.success) {
        setMatchScore(data.data.atsScore.percentage);
        const matchedNames = data.data.keywordResults.filter(k => k.found).map(k => k.name);
        const missingNames = data.data.keywordResults.filter(k => !k.found).map(k => k.name);
        setMatchedKeywords(matchedNames);
        setMissingKeywords(missingNames);
        setFullAnalysisData(data.data);
        addToast(`Resume analyzed! Match Score: ${data.data.atsScore.percentage}%`, 'success');
      } else {
        addToast(data.error || 'Analysis failed', 'warning');
      }
    } catch (err) {
      addToast('Server error while analyzing resume', 'warning');
    }
  };

  // ── Upload Resume File ───────────────────────────────────────────────────
  const uploadResumeFile = async (file) => {
    if (!file) return;
    addToast('Uploading and extracting PDF...', 'info');
    const formData = new FormData();
    formData.append('resume', file);
    try {
      const response = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (data.success && data.data && data.data.extractedText) {
        setResumeText(data.data.extractedText);
        addToast('PDF successfully extracted! Click Analyze Match Rate.', 'success');
        return data.data.extractedText;
      } else {
        addToast(data.error || 'Failed to extract text from PDF', 'warning');
        return null;
      }
    } catch (err) {
      console.error('Upload Error:', err);
      addToast('Server error while uploading file', 'warning');
      return null;
    }
  };

  // ── Change predefined role in analysis ────────────────────────────────────
  const selectPredefinedRole = async (roleId) => {
    try {
      const response = await fetch(`${API_BASE}/roles/${roleId}`);
      const data = await response.json();
      if (data.success) {
        const details = data.data;
        setSelectedRole(details.id);
        setMatchScore(0);
        setMatchedKeywords([]);
        setMissingKeywords([]);
        setFullAnalysisData(null);
      }
    } catch (err) {
      console.error('Failed to fetch role details', err);
    }
  };

  // ── Portfolio progress helper ────────────────────────────────────────────────
  const getPortfolioProgress = () => {
    const completedCount = checklist.filter((item) => item.completed).length;
    return checklist.length > 0
      ? Math.round((completedCount / checklist.length) * 100)
      : 0;
  };

  return (
    <JobToolkitContext.Provider
      value={{
        theme,
        setTheme,
        activeTab,
        setActiveTab,
        resumeText,
        setResumeText,
        selectedRole,
        availableRoles,
        customKeywords,
        setCustomKeywords,
        matchScore,
        matchedKeywords,
        missingKeywords,
        fullAnalysisData,
        analyzeResume,
        uploadResumeFile,
        selectPredefinedRole,
        checklist,
        toggleChecklistItem,
        interviews,
        addInterview,
        updateInterview,
        deleteInterview,
        notes,
        addNote,
        updateNote,
        deleteNote,
        toasts,
        addToast,
        removeToast,
        analyzeResume,
        selectPredefinedRole,
        getPortfolioProgress,
        dataLoaded,
      }}
    >
      {children}
    </JobToolkitContext.Provider>
  );
};

export const useJobToolkit = () => useContext(JobToolkitContext);
