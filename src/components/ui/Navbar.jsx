import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, FileText, Compass } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { SECTIONS } from '../../utils/constants';
import { personal } from '../../data/personal';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    currentSection,
    setCurrentSection,
    visitorMode,
    soundEnabled,
    toggleSound,
    setPersonaModalOpen
  } = usePortfolioStore();

  const navItems = [
    { id: SECTIONS.HERO, label: 'HOME' },
    { id: SECTIONS.ABOUT, label: 'ABOUT' },
    { id: SECTIONS.EDUCATION, label: 'EDUCATION' },
    { id: SECTIONS.EXPERIENCE, label: 'EXPERIENCE' },
    { id: SECTIONS.PRODUCTS, label: 'PROJECTS' },
    { id: SECTIONS.SYSTEMS, label: 'SYSTEMS' },
    { id: SECTIONS.SKILLS, label: 'SKILLS' },
    { id: SECTIONS.CONTACT, label: 'CONTACT' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] px-4 sm:px-8 py-3 bg-[#070A0F]/80 backdrop-blur-md border-b border-dev-cyan/20 pointer-events-auto font-mono">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Branding */}
        <div
          onClick={() => setCurrentSection(SECTIONS.HERO)}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded bg-dev-tertiary border border-dev-border flex items-center justify-center shadow-dev-glow group-hover:border-dev-cyan transition-all p-1 overflow-hidden">
            <img
              src="/logo/Ace%20logo.png"
              alt="Ace Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-mono font-bold text-dev-textPrimary tracking-tight">
              CHETANYA KASHYAP
            </div>
            <div className="text-[10px] font-mono text-dev-green flex items-center space-x-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-dev-green animate-pulse"></span>
              <span>SYSTEM://ONLINE</span>
            </div>
          </div>
        </div>

        {/* Center Desktop Navigation List */}
        <nav className="hidden md:flex items-center space-x-1 bg-dev-tertiary px-3 py-1 rounded-lg border border-dev-border">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentSection(item.id)}
              className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                currentSection === item.id
                  ? 'bg-dev-cyan text-black font-bold shadow-dev-glow'
                  : 'text-dev-textSecondary hover:text-dev-cyan hover:bg-dev-surfaceHover'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Status & Actions */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setPersonaModalOpen(true)}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded bg-dev-tertiary text-dev-cyan text-xs font-mono font-bold border border-dev-border hover:border-dev-cyan transition-all cursor-pointer"
            title="Change Visitor Mode / Persona"
          >
            <Compass size={14} />
            <span>MODE: {visitorMode ? visitorMode.toUpperCase() : 'ALL'}</span>
          </button>

          <button
            onClick={toggleSound}
            className="p-2 rounded bg-dev-tertiary text-dev-green border border-dev-border hover:border-dev-green transition-colors"
            title="Toggle Sound Effects"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <a
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded bg-dev-cyan text-black font-bold text-xs font-mono shadow-dev-glow hover:bg-cyan-300 transition-all flex items-center space-x-1"
          >
            <FileText size={13} />
            <span>RESUME</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded bg-dev-tertiary text-dev-cyan border border-dev-border"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-16 glass-panel-dark rounded-xl p-4 border border-dev-border pointer-events-auto flex flex-col space-y-2 shadow-2xl text-dev-textPrimary bg-dev-bg/95">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-3 rounded text-xs font-mono font-bold text-left transition-all ${
                  currentSection === item.id
                    ? 'bg-dev-cyan text-black font-bold'
                    : 'text-dev-textPrimary hover:bg-dev-surfaceHover'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
