import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Terminal, Cpu, Layers } from 'lucide-react';
import { SYSTEMS_BUILD_DATA } from '../../data/systems';

export function ProofOfWorkModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-[#03070B]/85 backdrop-blur-md font-mono select-none">
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl glass-panel-dark bg-[#071018]/95 rounded-2xl p-6 sm:p-8 border border-dev-cyan/40 shadow-dev-glow text-dev-textPrimary max-h-[90vh] overflow-y-auto space-y-6"
        >
          {/* Close Action Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-dev-tertiary border border-dev-border text-dev-textMuted hover:text-dev-cyan hover:border-dev-cyan transition-all"
            title="Close Modal"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase text-dev-cyan tracking-wider">
              <ShieldCheck size={16} />
              <span>SYSTEM ARCHITECTURE PROOF OF WORK</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-sans text-dev-textPrimary tracking-tight">
              KEY CONTRIBUTIONS & SYSTEM WORKFLOWS
            </h2>
            <p className="text-xs text-dev-textSecondary font-sans leading-relaxed">
              Real engineering proof points mapping domain knowledge and system architecture to production outcomes.
            </p>
          </div>

          {/* Contribution Cards Grid */}
          <div className="grid grid-cols-1 gap-4 font-mono">
            {SYSTEMS_BUILD_DATA.proofOfWork.map((pow, idx) => (
              <div
                key={pow.id || idx}
                className="p-5 rounded-xl bg-[#03070B]/90 border border-dev-cyan/20 space-y-3 hover:border-dev-cyan/50 hover:shadow-dev-glow transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold text-dev-cyan bg-dev-tertiary px-2 py-0.5 rounded border border-dev-cyan/30 uppercase">
                      MODULE 0{idx + 1}
                    </span>
                    <h4 className="font-mono font-bold text-xs sm:text-sm text-dev-textPrimary uppercase tracking-wide group-hover:text-dev-cyan transition-colors">
                      {pow.title}
                    </h4>
                  </div>
                  <Terminal size={14} className="text-dev-textMuted group-hover:text-dev-cyan transition-colors" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-mono pt-1">
                  <div className="p-3 rounded-lg bg-[#071018] border border-dev-border/60">
                    <span className="text-[9px] text-dev-cyan font-bold block uppercase tracking-wider mb-1">
                      KNOWLEDGE
                    </span>
                    <span className="text-[11px] text-dev-textPrimary leading-snug font-sans block">
                      {pow.knowledge}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#071018] border border-dev-border/60">
                    <span className="text-[9px] text-dev-green font-bold block uppercase tracking-wider mb-1">
                      EXPERIENCE
                    </span>
                    <span className="text-[11px] text-dev-textPrimary leading-snug font-sans block">
                      {pow.experience}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#071018] border border-dev-border/60">
                    <span className="text-[9px] text-dev-yellow font-bold block uppercase tracking-wider mb-1">
                      SYSTEM FLOW
                    </span>
                    <span className="text-[11px] text-dev-textPrimary leading-snug font-sans block">
                      {pow.system}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#071018] border border-dev-border/60">
                    <span className="text-[9px] text-dev-blue font-bold block uppercase tracking-wider mb-1">
                      OUTCOME
                    </span>
                    <span className="text-[11px] text-dev-textPrimary leading-snug font-sans block">
                      {pow.outcome}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Action */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-dev-tertiary text-dev-cyan font-mono text-xs font-bold border border-dev-cyan/30 hover:border-dev-cyan hover:bg-dev-cyan hover:text-black transition-all"
            >
              [ DISMISS PROOF OF WORK ]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
