import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  FileText, 
  Check, 
  Info, 
  Sparkles, 
  TrendingUp, 
  QrCode,
  ArrowRight
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useJobToolkit, roleData } from '../context/JobToolkitContext';
import avatarImg from '../assets/avatar.jpg';

export default function ReadinessSummary() {
  const { 
    matchScore, 
    selectedRole, 
    getPortfolioProgress, 
    checklist, 
    interviews,
    notes,
    addToast
  } = useJobToolkit();

  const progress = getPortfolioProgress();
  const currentRoleName = roleData[selectedRole]?.roleName || 'Frontend Developer';

  // Export checklist items state
  const [exportItems, setExportItems] = useState([
    { id: 1, title: 'Standard ATS-Friendly PDF', desc: 'Includes all verified keywords and skills.', checked: true },
    { id: 2, title: 'Portfolio Completion Certificate', desc: 'Validated seal of project authenticity.', checked: true },
    { id: 3, title: 'Interview Strategy Guide', desc: 'Personalized cheat sheet based on your gap analysis.', checked: false }
  ]);

  const toggleExportItem = (id) => {
    setExportItems(prev =>
      prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item)
    );
  };

  // jsPDF Generation
  const handleDownload = () => {
    try {
      addToast('Preparing PDF document...', 'info');
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Colors
      const primaryColor = [30, 80, 255]; // brand-500
      const darkColor = [15, 23, 42]; // slate-900
      const grayColor = [100, 116, 139]; // slate-500

      // Title header
      doc.setFillColor(...primaryColor);
      doc.rect(0, 0, 210, 15, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(...darkColor);
      doc.text('CANDIDATE READINESS REPORT', 20, 35);
      
      doc.setFontSize(12);
      doc.setTextColor(...grayColor);
      doc.text(`Generated via JobToolkit Pro • ${new Date().toLocaleDateString()}`, 20, 42);

      // QR Code placeholder representation
      doc.setDrawColor(226, 232, 240);
      doc.rect(160, 25, 30, 30);
      doc.setFontSize(8);
      doc.text('VERIFIED', 170, 41);

      // Horizontal line
      doc.setDrawColor(30, 80, 255);
      doc.setLineWidth(1);
      doc.line(20, 48, 190, 48);

      // Section 1: Candidate Details
      doc.setFontSize(14);
      doc.setTextColor(...darkColor);
      doc.text('Candidate Profile', 20, 60);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(...grayColor);
      doc.text('Name:', 20, 68);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...darkColor);
      doc.text('Alex Career', 50, 68);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...grayColor);
      doc.text('Target Role:', 20, 75);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...darkColor);
      doc.text(currentRoleName, 50, 75);

      // Metrics block
      doc.setFillColor(243, 246, 255); // brand-50
      doc.rect(20, 85, 80, 30, 'F');
      doc.rect(110, 85, 80, 30, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...primaryColor);
      doc.text('ATS MATCH SCORE', 30, 93);
      doc.setFontSize(18);
      doc.setTextColor(...darkColor);
      doc.text(`${matchScore}%`, 30, 107);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...primaryColor);
      doc.text('PORTFOLIO COMPLETION', 115, 93);
      doc.setFontSize(18);
      doc.setTextColor(...darkColor);
      doc.text(`${progress}%`, 115, 107);

      // Summary Details
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...darkColor);
      doc.text('Executive Summary', 20, 130);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...darkColor);
      const summaryText = `Candidate has completed ${checklist.filter(item => item.completed).length} out of ${checklist.length} essential sections of the Portfolio Readiness checklist. The resume shows a ${matchScore}% correlation with key requirements for the ${currentRoleName} position, indicating high eligibility for active job pipelines. Currently tracking ${interviews.length} active interviews in the progress engine.`;
      const splitText = doc.splitTextToSize(summaryText, 170);
      doc.text(splitText, 20, 138);

      // Notes list
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...darkColor);
      doc.text('Identified Skill Gaps', 20, 170);

      let yPos = 178;
      doc.setFontSize(10);
      notes.forEach((note, index) => {
        if (index < 3) {
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(...darkColor);
          doc.text(`• [${note.priority} Priority] ${note.title}`, 20, yPos);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...grayColor);
          const noteText = doc.splitTextToSize(note.content, 160);
          doc.text(noteText, 25, yPos + 5);
          yPos += 15;
        }
      });

      // Footer disclaimer
      doc.setFontSize(8);
      doc.setTextColor(...grayColor);
      doc.text('This is an automatically compiled readiness certificate issued by JobToolkit Hub.', 20, 280);

      // Save doc
      doc.save('Job_Search_Readiness_Summary.pdf');
      addToast('Readiness Summary PDF downloaded!', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to generate PDF. Trying print view...', 'warning');
      window.print();
    }
  };

  const handleScheduleReview = () => {
    addToast('Opening Expert Consultation booking...', 'info');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Page Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/50 dark:border-slate-800/50">
        <div>
          <span className="text-[10px] font-extrabold text-brand-500 uppercase tracking-widest block">Final Report</span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">Your Job Search Readiness Summary</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
            Aggregated metrics and exportable career checklist for Alex Career.
          </p>
        </div>
        
        <button 
          onClick={handleDownload}
          className="px-5 py-3 bg-brand-500 hover:bg-brand-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow glow-primary self-start sm:self-auto hover:scale-102 transition-all duration-300"
        >
          <Download className="w-4 h-4" />
          Download Summary
        </button>
      </div>

      {/* Metrics Row (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Resume Match */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <FileText className="absolute top-6 right-6 w-8 h-8 text-slate-100 dark:text-slate-800" />
          
          <div className="w-full pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Resume Match Score</h3>
          </div>

          <div className="my-6 flex justify-center">
            <div className="relative flex items-center justify-center w-28 h-28 bg-slate-50 dark:bg-slate-800/30 rounded-full">
              <svg className="w-24 h-24 -rotate-90">
                <circle cx="48" cy="48" r="40" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="6" />
                <circle cx="48" cy="48" r="40" className="stroke-brand-500 fill-none" strokeWidth="6" strokeDasharray={`${2 * Math.PI * 40}`} strokeDashoffset={`${2 * Math.PI * 40 * (1 - matchScore / 100)}`} />
              </svg>
              <span className="absolute text-2xl font-black text-slate-800 dark:text-white">{matchScore}%</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed text-center">
            Your resume is highly optimized for "{currentRoleName}" roles.
          </p>
        </div>

        {/* Card 2: Portfolio Completion */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start pb-3 border-b border-slate-100 dark:border-slate-800/50">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Portfolio Completion</h3>
            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 uppercase">
              In Review
            </span>
          </div>

          <div className="my-4">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              <span>Overall Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-brand-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Sub check items grid */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            {[
              { label: 'Case Studies', done: checklist[2]?.completed },
              { label: 'Skill Tags', done: checklist[4]?.completed },
              { label: 'Bio/Intro', done: checklist[0]?.completed },
              { label: 'Live Links', done: checklist[7]?.completed }
            ].map((sub, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                <Check className={`w-3.5 h-3.5 ${sub.done ? 'text-brand-500' : 'text-slate-300'}`} />
                <span className="truncate">{sub.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Interview Readiness */}
        <div className="rounded-3xl bg-brand-600 text-white p-6 shadow-lg glow-primary flex flex-col justify-between relative overflow-hidden min-h-[220px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
          
          <div className="pb-3 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-extrabold text-sm text-brand-100">Interview Readiness</h3>
            <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-brand-200">
              <TrendingUp className="w-3.5 h-3.5" /> +12% this week
            </span>
          </div>

          <div className="my-3">
            <span className="text-3xl font-black block">72%</span>
            <p className="text-[11px] leading-relaxed text-brand-100 font-semibold mt-2">
              Your mock interview scores have consistently improved across behavioral and technical categories.
            </p>
          </div>

          {/* Reviewer avatar circle list */}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex -space-x-2">
              {['JD', 'SA', 'KL'].map((initial, idx) => (
                <div 
                  key={idx} 
                  className="w-6 h-6 rounded-full bg-white/20 border border-brand-500 text-[9px] font-black flex items-center justify-center text-white shrink-0"
                >
                  {initial}
                </div>
              ))}
              <div className="w-6 h-6 rounded-full bg-white text-brand-600 border border-brand-500 text-[9px] font-black flex items-center justify-center shrink-0">
                +8
              </div>
            </div>
            <span className="text-[9px] text-brand-200 font-extrabold uppercase tracking-wider">Mentors Verified</span>
          </div>
        </div>
      </div>

      {/* Split section bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left Export Checklist (Col-span-3) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Final Export Checklist */}
          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800/50">
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Final Export Checklist</h3>
            </div>

            <div className="space-y-4">
              {exportItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50"
                >
                  <button 
                    onClick={() => toggleExportItem(item.id)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all mt-0.5 shrink-0 ${
                      item.checked 
                        ? 'bg-brand-500 border-brand-500 text-white' 
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                    }`}
                  >
                    {item.checked && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-850 dark:text-slate-200">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expert Review Recommended */}
          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 shadow-sm flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-850 dark:text-slate-200">Expert Review Recommended</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed mt-1">
                You are ready for 85% of job requirements in your field. To reach 100%, we recommend one final expert review of your "Skill Gap Notes" before applying to Tier 1 companies.
              </p>
              
              <button 
                onClick={handleScheduleReview}
                className="mt-4 text-xs font-black text-brand-500 hover:underline flex items-center gap-1"
              >
                Schedule Review <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Document Preview (Col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Document Preview</h3>
          
          <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-5 shadow-sm flex flex-col justify-between min-h-[350px]">
            {/* Visual letterhead mockup */}
            <div className="w-full flex-1 aspect-[1/1.4] rounded-2xl bg-white border border-slate-200/60 p-4 flex flex-col gap-3 relative shadow-inner text-slate-800">
              
              {/* Header inside report */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                <div>
                  <h4 className="font-black text-slate-800 text-xs">Alex Career</h4>
                  <span className="text-[7px] font-extrabold text-slate-400 uppercase tracking-widest block mt-0.5">
                    Candidate Readiness Report
                  </span>
                </div>
                <QrCode className="w-7 h-7 text-slate-400 shrink-0" />
              </div>

              {/* Mock content lines */}
              <div className="space-y-2 mt-2">
                <div className="w-1/2 h-2 rounded bg-slate-100" />
                <div className="w-2/3 h-1.5 rounded bg-slate-50" />
                <div className="w-3/4 h-1.5 rounded bg-slate-50" />
              </div>

              {/* Mock Metric Grid */}
              <div className="grid grid-cols-2 gap-2 my-2">
                <div className="p-2 rounded bg-slate-50 border border-slate-100">
                  <span className="block text-[6px] font-bold text-slate-400 uppercase">Match Score</span>
                  <span className="text-xs font-black text-brand-600 block mt-0.5">{matchScore}%</span>
                </div>
                <div className="p-2 rounded bg-slate-50 border border-slate-100">
                  <span className="block text-[6px] font-bold text-slate-400 uppercase">Projects</span>
                  <span className="text-xs font-black text-brand-600 block mt-0.5">04</span>
                </div>
              </div>

              {/* Mock report body lines */}
              <div className="space-y-2 flex-1">
                <div className="w-full h-1.5 rounded bg-slate-100" />
                <div className="w-full h-1.5 rounded bg-slate-50" />
                <div className="w-5/6 h-1.5 rounded bg-slate-50" />
                <div className="w-full h-1.5 rounded bg-slate-50" />
                <div className="w-2/3 h-1.5 rounded bg-slate-50" />
              </div>

              {/* Bottom footer inside report */}
              <div className="border-t border-slate-100 pt-2 flex items-center justify-between">
                <span className="text-[6px] text-slate-400 font-semibold uppercase">
                  Generated via JobToolkit Pro • May 2024
                </span>
                <span className="px-1.5 py-0.5 rounded text-[5px] font-extrabold bg-blue-50 text-brand-600 border border-brand-200">
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Document Action triggers */}
            <div className="flex gap-4 justify-center items-center mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50 text-[10px] font-extrabold text-slate-400 uppercase">
              <button className="hover:text-brand-500 transition-colors">Edit Content</button>
              <div className="w-[1px] h-3 bg-slate-200 dark:bg-slate-850" />
              <button className="hover:text-brand-500 transition-colors">Change Template</button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
