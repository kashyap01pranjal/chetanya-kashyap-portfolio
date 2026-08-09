import React from 'react';
import { AlertCircle, User, Briefcase, GraduationCap, FolderGit2, Cpu, Mail, RefreshCw } from 'lucide-react';
import { PERSONAL_DATA } from '../../data/personal';
import { EDUCATION_DATA } from '../../data/education';
import { EXPERIENCE_DATA } from '../../data/experience';
import { PRODUCTS_DATA } from '../../data/products';
import { SKILLS_DATA } from '../../data/skills';
import { filterByPersona } from '../../utils/personaFilter';
import { asArray } from '../../utils/safeData';
import { usePortfolioStore } from '../../store/portfolioStore';

export function WebGLFallback({ onRetry }) {
  const visitorMode = usePortfolioStore((state) => state.visitorMode);
  const email = PERSONAL_DATA?.contact?.email || "chetanykashyap@gmail.com";
  const filteredProducts = filterByPersona(PRODUCTS_DATA, visitorMode);

  return (
    <div className="min-h-screen bg-[#03070B] text-dev-textPrimary font-sans p-6 sm:p-12 max-w-5xl mx-auto space-y-10 selection:bg-dev-cyan selection:text-black">
      {/* Banner */}
      <div className="p-4 rounded-xl bg-[#071018] border border-dev-cyan/30 text-dev-cyan flex flex-wrap items-center justify-between gap-4 shadow-dev-glow font-mono text-xs">
        <div className="flex items-center space-x-3">
          <AlertCircle size={18} className="text-dev-yellow" />
          <span>Interactive 3D WebGL mode is unavailable or disabled on this device. Standard view active.</span>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-3 py-1.5 rounded-lg bg-dev-cyan text-black font-mono font-bold hover:bg-cyan-300 transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <RefreshCw size={14} />
            <span>RETRY 3D</span>
          </button>
        )}
      </div>

      {/* Header */}
      <header className="space-y-3 font-mono border-b border-dev-border/50 pb-8">
        <div className="text-xs text-dev-cyan font-bold uppercase">&gt; SYSTEM://STANDARD_VIEW — MODE: {visitorMode ? visitorMode.toUpperCase() : 'ALL'}</div>
        <h1 className="text-4xl font-bold tracking-tight text-dev-textPrimary font-sans">
          {PERSONAL_DATA.name}
        </h1>
        <h2 className="text-base font-mono text-dev-cyan font-bold">
          {PERSONAL_DATA.primaryPositioning || PERSONAL_DATA.role} • FULL-STACK ENGINEER
        </h2>
        <p className="text-sm text-dev-textSecondary leading-relaxed max-w-2xl font-sans">
          "{PERSONAL_DATA.headline || PERSONAL_DATA.coreMessage}"
        </p>
      </header>

      {/* About */}
      {PERSONAL_DATA.aboutStory && (
        <section className="space-y-3 glass-panel-dark bg-[#071018]/95 p-6 rounded-2xl border border-dev-border shadow-dev-glow">
          <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
            <User size={16} />
            <span>ABOUT MY WORK</span>
          </div>
          <h3 className="text-xl font-bold font-sans">{PERSONAL_DATA.aboutStory.heading}</h3>
          {asArray(PERSONAL_DATA.aboutStory.content).map((p, i) => (
            <p key={i} className="text-sm text-dev-textSecondary leading-relaxed font-sans">{p}</p>
          ))}
        </section>
      )}

      {/* Education */}
      {EDUCATION_DATA?.bca && (
        <section className="space-y-4 glass-panel-dark bg-[#071018]/95 p-6 rounded-2xl border border-dev-border shadow-dev-glow">
          <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
            <GraduationCap size={16} />
            <span>ACADEMIC PERFORMANCE</span>
          </div>
          <h3 className="text-xl font-bold font-sans">{EDUCATION_DATA.bca.degree} — {EDUCATION_DATA.bca.institution}</h3>
          <div className="grid grid-cols-2 gap-4 max-w-md font-mono">
            {asArray(EDUCATION_DATA.bca.scores).map((s, i) => (
              <div key={i} className="p-4 rounded-xl bg-dev-tertiary border border-dev-border text-center">
                <span className="text-xs text-dev-textMuted font-bold block">{s.semester}</span>
                <div className="text-2xl font-bold text-dev-green font-mono">{s.percentage}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {EXPERIENCE_DATA?.[0] && (
        <section className="space-y-4 glass-panel-dark bg-[#071018]/95 p-6 rounded-2xl border border-dev-border shadow-dev-glow">
          <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
            <Briefcase size={16} />
            <span>EXPERIENCE</span>
          </div>
          <h3 className="text-xl font-bold font-sans">{EXPERIENCE_DATA[0].role} at {EXPERIENCE_DATA[0].company}</h3>
          <p className="text-sm text-dev-textSecondary leading-relaxed font-sans">{EXPERIENCE_DATA[0].summary}</p>
        </section>
      )}

      {/* Company Products */}
      {filteredProducts.length > 0 && (
        <section className="space-y-4 font-mono">
          <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
            <FolderGit2 size={16} />
            <span>FEATURED PROJECTS</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans">
            {filteredProducts.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl glass-panel-dark bg-[#071018]/95 border border-dev-border shadow-dev-glow space-y-2">
                <span className="text-[10px] font-mono bg-dev-tertiary text-dev-cyan px-2 py-0.5 rounded border border-dev-border uppercase font-bold">
                  {p.type}
                </span>
                <h4 className="font-bold text-base text-dev-textPrimary">{p.title}</h4>
                <p className="text-xs text-dev-textSecondary">{p.tagline}</p>
                <div className="flex flex-wrap gap-1 pt-2 font-mono">
                  {asArray(p.techTags).map((t, i) => (
                    <span key={i} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-dev-tertiary text-dev-cyan border border-dev-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {SKILLS_DATA?.categories && (
        <section className="space-y-4 glass-panel-dark bg-[#071018]/95 p-6 rounded-2xl border border-dev-border shadow-dev-glow font-mono">
          <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
            <Cpu size={16} />
            <span>TOOLS & TECHNOLOGIES</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {asArray(SKILLS_DATA.categories).map((c) => {
              const categorySkills = filterByPersona(SKILLS_DATA.nodes, visitorMode).filter(
                (n) => n.category && n.category.toLowerCase().includes(c.id.toLowerCase())
              );
              return (
                <div key={c.id} className="space-y-1">
                  <h5 className="text-xs font-mono font-bold text-dev-cyan">{c.name}</h5>
                  <div className="flex flex-wrap gap-1">
                    {categorySkills.map((n, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-0.5 rounded bg-dev-tertiary text-dev-textPrimary border border-dev-border">
                        {n.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="p-6 rounded-2xl glass-panel-dark bg-[#071018]/95 border border-dev-border shadow-dev-glow space-y-3 font-sans">
        <div className="flex items-center space-x-2 text-xs font-mono text-dev-cyan font-bold">
          <Mail size={16} />
          <span>CONTACT</span>
        </div>
        <h3 className="text-xl font-bold text-dev-textPrimary">Let's build products, APIs and systems together.</h3>
        <p className="text-sm text-dev-textSecondary font-sans">
          Reach out directly via email at <a href={`mailto:${email}`} className="text-dev-cyan font-bold underline font-mono">{email}</a>.
        </p>
      </section>
    </div>
  );
}
