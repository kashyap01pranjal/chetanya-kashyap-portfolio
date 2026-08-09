import React from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS } from '../../utils/constants';

export function QuickNav() {
  const { currentSection, setCurrentSection } = usePortfolioStore();

  const sections = [
    { id: SECTIONS.HERO, label: 'HOME' },
    { id: SECTIONS.ABOUT, label: 'ABOUT' },
    { id: SECTIONS.EDUCATION, label: 'EDU' },
    { id: SECTIONS.EXPERIENCE, label: 'EXP' },
    { id: SECTIONS.PRODUCTS, label: 'WORK' },
    { id: SECTIONS.SYSTEMS, label: 'SYS' },
    { id: SECTIONS.SKILLS, label: 'SKILLS' },
    { id: SECTIONS.CONTACT, label: 'CONTACT' }
  ];

  return (
    /* Render bottom dock ONLY on mobile (md:hidden) to eliminate desktop nav redundancy */
    <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[900] pointer-events-auto font-mono">
      <div className="glass-panel-dark bg-dev-surface/95 backdrop-blur-md px-2 py-1.5 rounded-full border border-dev-border shadow-dev-glow flex items-center space-x-1">
        {sections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setCurrentSection(sec.id)}
            className={`px-2 py-1 rounded-full text-[10px] font-mono font-bold transition-all ${
              currentSection === sec.id
                ? 'bg-dev-cyan text-black shadow-dev-glow'
                : 'text-dev-textMuted hover:text-dev-cyan'
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>
    </div>
  );
}
