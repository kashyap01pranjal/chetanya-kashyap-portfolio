import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, Code, Sparkles, Compass } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS, VISITOR_MODES } from '../../utils/constants';

export function PersonaModal() {
  const { isPersonaModalOpen, setPersonaModalOpen, setVisitorMode, isEntered, setEntered } = usePortfolioStore();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPersonaModalOpen(false);
      }
    };
    if (isPersonaModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPersonaModalOpen, setPersonaModalOpen]);

  if (!isPersonaModalOpen) return null;

  const personas = [
    {
      id: VISITOR_MODES.RECRUITER,
      title: "RECRUITER",
      subtitle: "Recruiter / Hiring Manager",
      icon: Briefcase,
      color: "#00F5A0",
      description: "Show high-level impact, experience, leadership and results."
    },
    {
      id: VISITOR_MODES.DEVELOPER,
      title: "DEVELOPER",
      subtitle: "Developer / Engineer",
      icon: Code,
      color: "#00D9FF",
      description: "Show deep technical work, architecture, code and engineering skills."
    },
    {
      id: VISITOR_MODES.CLIENT,
      title: "CLIENT",
      subtitle: "Client / Business",
      icon: Sparkles,
      color: "#F5C451",
      description: "Show products, business value, capabilities and delivery."
    },
    {
      id: VISITOR_MODES.ALL,
      title: "EXPLORE EVERYTHING",
      subtitle: "Complete Portfolio",
      icon: Compass,
      color: "#4D7CFE",
      description: "Show the complete portfolio."
    }
  ];

  const handleSelectPersona = (pId) => {
    setVisitorMode(pId);
    setPersonaModalOpen(false);

    if (!isEntered) {
      setEntered(true);
    }

    const store = usePortfolioStore.getState();
    const currentSec = store.currentSection;

    // If initial entry (at HERO), navigate to persona-specific section
    if (currentSec === VISITOR_MODES.HERO || currentSec === SECTIONS.HERO) {
      switch (pId) {
        case VISITOR_MODES.RECRUITER:
          store.setCurrentSection(SECTIONS.EXPERIENCE);
          store.setRecruiterDrawerOpen(true);
          break;
        case VISITOR_MODES.DEVELOPER:
          store.setCurrentSection(SECTIONS.SYSTEMS);
          break;
        case VISITOR_MODES.CLIENT:
          store.setCurrentSection(SECTIONS.PRODUCTS);
          break;
        case VISITOR_MODES.ALL:
        default:
          store.setCurrentSection(SECTIONS.ABOUT);
          break;
      }
    } else if (pId === VISITOR_MODES.RECRUITER) {
      store.setRecruiterDrawerOpen(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md font-mono pointer-events-auto select-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-xl glass-panel-dark bg-dev-surface/95 rounded-2xl p-6 border border-dev-border shadow-dev-glow text-dev-textPrimary space-y-4"
        >
          <button
            onClick={() => setPersonaModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full text-dev-textMuted hover:text-dev-textPrimary hover:bg-dev-surfaceHover transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>

          <div className="text-center space-y-1">
            <span className="text-[10px] font-mono text-dev-green font-bold uppercase tracking-widest bg-dev-tertiary px-3 py-1 rounded-full border border-dev-border">
              SELECT VISITOR MODE
            </span>
            <h2 className="text-xl font-bold font-sans text-dev-textPrimary">
              How do you want to explore my portfolio?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-sans">
            {personas.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPersona(p.id)}
                  className="p-4 rounded-xl bg-dev-bg border border-dev-border text-left hover:border-dev-cyan hover:scale-[1.02] transition-all space-y-1.5 group cursor-pointer"
                >
                  <div className="flex items-center space-x-2 font-mono text-xs font-bold text-dev-cyan group-hover:text-dev-green">
                    <Icon size={16} />
                    <span>{p.title}</span>
                  </div>
                  <p className="text-[11px] text-dev-textSecondary leading-relaxed font-sans">
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
