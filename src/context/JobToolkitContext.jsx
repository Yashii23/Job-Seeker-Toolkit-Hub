import React, { createContext, useContext, useState, useEffect } from 'react';

const JobToolkitContext = createContext();

const initialChecklist = [
  { id: 1, label: 'About Me', completed: true },
  { id: 2, label: 'Resume (PDF & Viewable)', completed: true },
  { id: 3, label: 'Projects (Min. 3 showcase)', completed: true },
  { id: 4, label: 'GitHub Profile Link', completed: true },
  { id: 5, label: 'LinkedIn Profile Link', completed: true },
  { id: 6, label: 'Contact Form', completed: false },
  { id: 7, label: 'Responsive Design Check', completed: true },
  { id: 8, label: 'Deployment (Live URL)', completed: false }
];

const initialInterviews = [
  { id: '1', company: 'Google', role: 'Senior Product Designer', stage: 'Technical', date: '2023-10-24', status: 'Interview Scheduled' },
  { id: '2', company: 'Meta', role: 'UI Engineer', stage: 'HR Round', date: '2023-10-22', status: 'Selected' },
  { id: '3', company: 'FlowState AI', role: 'Founding Designer', stage: 'Applied', date: '2023-10-20', status: 'Applied' },
  { id: '4', company: 'Stripe', role: 'Product Manager', stage: 'Technical', date: '2023-10-15', status: 'Rejected' }
];

const initialNotes = [
  { id: '1', title: 'TypeScript Fundamentals', content: 'Missing TypeScript in portfolio. Need to build a React + TS project to bridge this gap.', priority: 'High', date: '2 days ago' },
  { id: '2', title: 'Redux Toolkit', content: 'Add a small state-management project to showcase Redux toolkit usage. Mention it in resume bullets.', priority: 'Low', date: '3 days ago' },
  { id: '3', title: 'System Design Basics', content: 'Review system design concepts like scaling, load balancing, and caching for senior roles.', priority: 'Medium', date: '5 days ago' }
];

export const roleData = {
  frontend: {
    roleName: 'Frontend Developer',
    resumeText: 'Experienced Frontend Developer with a strong focus on building responsive web applications using React and JavaScript. Expert in CSS frameworks like Tailwind CSS. Proven track record of integrating RESTful APIs and optimizing performance for high-traffic sites. Passionate about clean code and modern UI/UX principles. Seeking a role to leverage skills in a dynamic development team.',
    keywords: ['React', 'Tailwind', 'JavaScript', 'API', 'Redux', 'TypeScript'],
    matched: ['React', 'Tailwind', 'JavaScript', 'API'],
    missing: ['Redux', 'TypeScript']
  },
  analyst: {
    roleName: 'Data Analyst',
    resumeText: 'Detail-oriented Data Analyst with 3 years of experience specializing in statistical analysis, data visualization, and reporting. Proficient in writing complex SQL queries and scripting in Python for data cleaning and pipeline creation. Skilled in building interactive dashboards using Tableau. Strong communicator adept at translating complex data findings into business insights.',
    keywords: ['SQL', 'Python', 'Excel', 'Tableau', 'R', 'PowerBI'],
    matched: ['SQL', 'Python', 'Excel', 'Tableau'],
    missing: ['R', 'PowerBI']
  },
  java: {
    roleName: 'Java Developer',
    resumeText: 'Software Engineer with strong background in backend development using Java and Spring Boot framework. Skilled in database management using SQL and writing efficient queries. Familiar with git version control and agile methodologies. Enthusiastic team player looking to contribute backend architecture expertise.',
    keywords: ['Java', 'Spring Boot', 'SQL', 'Git', 'Docker', 'AWS'],
    matched: ['Java', 'Spring Boot', 'SQL', 'Git'],
    missing: ['Docker', 'AWS']
  }
};

export const JobToolkitProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => localStorage.getItem('jt-theme') || 'light');

  // Active dashboard tab
  const [activeTab, setActiveTab] = useState('summary');

  // Resume states
  const [resumeText, setResumeText] = useState(roleData.frontend.resumeText);
  const [selectedRole, setSelectedRole] = useState('frontend');
  const [customKeywords, setCustomKeywords] = useState('');
  const [matchScore, setMatchScore] = useState(85);
  const [matchedKeywords, setMatchedKeywords] = useState(roleData.frontend.matched);
  const [missingKeywords, setMissingKeywords] = useState(roleData.frontend.missing);

  // Portfolio states
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('jt-checklist');
    return saved ? JSON.parse(saved) : initialChecklist;
  });

  // Interview Tracker states
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('jt-interviews');
    return saved ? JSON.parse(saved) : initialInterviews;
  });

  // Notes state
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('jt-notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });

  // Toasts list state
  const [toasts, setToasts] = useState([]);

  // Apply dark class to html document
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('jt-theme', theme);
  }, [theme]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('jt-checklist', JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem('jt-interviews', JSON.stringify(interviews));
  }, [interviews]);

  useEffect(() => {
    localStorage.setItem('jt-notes', JSON.stringify(notes));
  }, [notes]);

  // Toast handler
  const addToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Toggle checklist item
  const toggleChecklistItem = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
    addToast('Portfolio checklist updated!', 'info');
  };

  // CRUD Interviews
  const addInterview = (interview) => {
    const newInterview = {
      ...interview,
      id: Math.random().toString(36).substring(2, 9),
    };
    setInterviews((prev) => [newInterview, ...prev]);
    addToast(`Added interview for ${interview.company}!`, 'success');
  };

  const updateInterview = (updatedItem) => {
    setInterviews((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    addToast(`Updated interview for ${updatedItem.company}!`, 'success');
  };

  const deleteInterview = (id) => {
    const deleted = interviews.find((item) => item.id === id);
    setInterviews((prev) => prev.filter((item) => item.id !== id));
    addToast(`Deleted interview for ${deleted?.company || 'company'}`, 'warning');
  };

  // CRUD Notes
  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Math.random().toString(36).substring(2, 9),
      date: 'Just now'
    };
    setNotes((prev) => [newNote, ...prev]);
    addToast(`Saved note: "${note.title}"`, 'success');
  };

  const updateNote = (updatedNote) => {
    setNotes((prev) =>
      prev.map((item) => (item.id === updatedNote.id ? { ...item, ...updatedNote } : item))
    );
    addToast(`Updated note: "${updatedNote.title}"`, 'success');
  };

  const deleteNote = (id) => {
    const deleted = notes.find((item) => item.id === id);
    setNotes((prev) => prev.filter((item) => item.id !== id));
    addToast(`Deleted note: "${deleted?.title || 'note'}"`, 'warning');
  };

  // Dynamic Keyword analysis
  const analyzeResume = (customText = null, customRole = null, customKeys = null) => {
    const activeText = customText !== null ? customText : resumeText;
    const activeRole = customRole !== null ? customRole : selectedRole;
    
    let targetKeywords = [];
    if (customKeys !== null && customKeys.trim() !== '') {
      targetKeywords = customKeys.split(',').map(k => k.trim()).filter(Boolean);
    } else if (roleData[activeRole]) {
      targetKeywords = roleData[activeRole].keywords;
    }

    if (targetKeywords.length === 0) {
      addToast('Please specify some keywords to track!', 'warning');
      return;
    }

    const textLower = activeText.toLowerCase();
    const matched = [];
    const missing = [];

    targetKeywords.forEach(kw => {
      const escaped = kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'i');
      if (regex.test(textLower)) {
        matched.push(kw);
      } else {
        missing.push(kw);
      }
    });

    const score = targetKeywords.length > 0 
      ? Math.round((matched.length / targetKeywords.length) * 100) 
      : 0;

    setMatchScore(score);
    setMatchedKeywords(matched);
    setMissingKeywords(missing);
    addToast(`Resume analyzed! Match Score: ${score}%`, 'success');
  };

  // Change predefined role in analysis
  const selectPredefinedRole = (roleKey) => {
    if (roleData[roleKey]) {
      setSelectedRole(roleKey);
      setResumeText(roleData[roleKey].resumeText);
      setCustomKeywords('');
      setMatchScore(Math.round((roleData[roleKey].matched.length / roleData[roleKey].keywords.length) * 100));
      setMatchedKeywords(roleData[roleKey].matched);
      setMissingKeywords(roleData[roleKey].missing);
      addToast(`Loaded template for ${roleData[roleKey].roleName}`, 'info');
    }
  };

  // Portfolio stats helper
  const getPortfolioProgress = () => {
    const completedCount = checklist.filter(item => item.completed).length;
    return Math.round((completedCount / checklist.length) * 100);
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
        customKeywords,
        setCustomKeywords,
        matchScore,
        matchedKeywords,
        missingKeywords,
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
      }}
    >
      {children}
    </JobToolkitContext.Provider>
  );
};

export const useJobToolkit = () => useContext(JobToolkitContext);
