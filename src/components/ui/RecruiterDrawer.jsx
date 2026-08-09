import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Mail, X, CheckCircle } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS, VISITOR_MODES } from '../../utils/constants';
import { personal } from '../../data/personal';

export function RecruiterDrawer() {
  const {
    visitorMode,
    recruiterDrawerOpen,
    setRecruiterDrawerOpen,
    setCurrentSection,
    isEntered
  } = usePortfolioStore();

  if (!isEntered || visitorMode !== VISITOR_MODES.RECRUITER || !recruiterDrawerOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="fixed top-20 left-4 right-4 sm:left-8 sm:right-8 z-[90] pointer-events-auto font-mono"
      >
        <div className="max-w-4xl mx-auto glass-panel-dark bg-dev-surface/95 rounded-2xl p-4 sm:p-5 border border-dev-green/40 shadow-dev-glow text-dev-textPrimary flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-xl bg-dev-tertiary border border-dev-border flex items-center justify-center text-dev-green flex-shrink-0">
              <CheckCircle size={20} />
            </div>
            <div className="font-sans">
              <div className="flex items-center space-x-2 font-mono">
                <span className="text-xs font-bold text-dev-green uppercase">
                  RECRUITER PERSPECTIVE
                </span>
                <span className="text-[10px] bg-dev-tertiary text-dev-cyan px-2 py-0.5 rounded font-bold border border-dev-border">
                  ● ACTIVE
                </span>
              </div>
              <p className="text-xs text-dev-textSecondary mt-0.5">
                {personal.role} @ SSDN Technologies • BCA @ GLA University (Sem 1: 92.4%, Sem 2: 96%) • React, Python, RBAC, SSO, Multi-Org Systems.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto font-mono">
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-dev-green text-black font-bold text-xs font-mono flex items-center justify-center space-x-1 shadow-dev-glow hover:bg-emerald-300 transition-all"
            >
              <FileText size={14} />
              <span>VIEW / DOWNLOAD RESUME</span>
            </a>

            <button
              onClick={() => setCurrentSection(SECTIONS.CONTACT)}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-dev-surface border border-dev-border text-dev-cyan font-bold text-xs font-mono flex items-center justify-center space-x-1 hover:border-dev-cyan transition-all"
            >
              <Mail size={14} />
              <span>CONTACT ME</span>
            </button>

            <button
              onClick={() => setRecruiterDrawerOpen(false)}
              className="p-2 rounded-xl text-dev-textMuted hover:text-dev-textPrimary hover:bg-dev-surfaceHover"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
