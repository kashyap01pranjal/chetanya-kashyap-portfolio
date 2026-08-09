import React, { useState } from 'react';
import { Mail, Linkedin, Github, Code, Send, ChevronUp, ChevronDown } from 'lucide-react';
import { personal } from '../../data/personal';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS } from '../../utils/constants';

export function QuickConnect() {
  const [expanded, setExpanded] = useState(false);
  const setCurrentSection = usePortfolioStore((state) => state.setCurrentSection);

  const socials = personal.socials || personal.social || {};

  return (
    <div className="fixed bottom-4 right-4 z-[1000] pointer-events-auto font-mono">
      {expanded ? (
        <div className="glass-panel-dark bg-[#071018]/95 p-3 rounded-2xl border border-dev-cyan/30 shadow-dev-glow space-y-2 w-48 text-dev-textPrimary">
          <div className="flex justify-between items-center text-[10px] font-mono text-dev-cyan font-bold border-b border-dev-border pb-1">
            <span>● QUICK RECRUITER CONNECT</span>
            <button onClick={() => setExpanded(false)} className="hover:text-white p-0.5">
              <ChevronDown size={14} />
            </button>
          </div>

          <div className="flex flex-col space-y-1 text-xs">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center space-x-2 p-1.5 rounded hover:bg-dev-surfaceHover text-dev-textSecondary hover:text-dev-cyan transition-colors"
            >
              <Mail size={14} className="text-dev-cyan" />
              <span>EMAIL DIRECT</span>
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-1.5 rounded hover:bg-dev-surfaceHover text-dev-textSecondary hover:text-dev-cyan transition-colors"
            >
              <Linkedin size={14} className="text-dev-cyan" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-1.5 rounded hover:bg-dev-surfaceHover text-dev-textSecondary hover:text-dev-green transition-colors"
            >
              <Github size={14} className="text-dev-green" />
              <span>GITHUB</span>
            </a>

            <a
              href={socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 p-1.5 rounded hover:bg-dev-surfaceHover text-dev-textSecondary hover:text-dev-yellow transition-colors"
            >
              <Code size={14} className="text-dev-yellow" />
              <span>LEETCODE</span>
            </a>

            <button
              onClick={() => {
                setCurrentSection(SECTIONS.CONTACT);
                setExpanded(false);
              }}
              className="flex items-center space-x-2 p-1.5 rounded bg-dev-cyan text-black font-bold text-[11px] justify-center mt-1 shadow-dev-glow hover:bg-cyan-300 transition-all"
            >
              <Send size={13} />
              <span>GO TO TERMINAL</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setExpanded(true)}
          className="px-3.5 py-2 rounded-full bg-[#071018]/90 text-dev-cyan border border-dev-cyan/30 shadow-dev-glow text-xs font-mono font-bold hover:bg-dev-cyan hover:text-black transition-all flex items-center space-x-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-dev-green animate-pulse"></span>
          <span>QUICK CONNECT</span>
          <ChevronUp size={14} />
        </button>
      )}
    </div>
  );
}
