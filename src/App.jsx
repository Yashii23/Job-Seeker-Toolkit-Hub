import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { JobToolkitProvider } from './context/JobToolkitContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import DashboardOverview from './pages/DashboardOverview';
import KeywordChecker from './pages/KeywordChecker';
import PortfolioChecklist from './pages/PortfolioChecklist';
import InterviewTracker from './pages/InterviewTracker';
import SkillGapNotes from './pages/SkillGapNotes';
import ReadinessSummary from './pages/ReadinessSummary';

function App() {
  return (
    <JobToolkitProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Private Dashboard Views */}
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="keyword-checker" element={<KeywordChecker />} />
            <Route path="portfolio" element={<PortfolioChecklist />} />
            <Route path="interviews" element={<InterviewTracker />} />
            <Route path="notes" element={<SkillGapNotes />} />
            <Route path="summary" element={<ReadinessSummary />} />
          </Route>

          {/* Wildcard Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </JobToolkitProvider>
  );
}

export default App;
