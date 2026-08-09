import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, Shield, Building, ArrowRight, Cpu } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { asArray, safeUpper, safeString } from '../../utils/safeData';

export function ProductModal() {
  const { selectedProduct, setSelectedProduct } = usePortfolioStore();

  // Keyboard Accessibility: Escape key closes modal per spec
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    if (selectedProduct) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;

  const contributions = asArray(selectedProduct.contributions);
  const techTags = asArray(selectedProduct.techTags || selectedProduct.technologies);
  const architectureFlow = asArray(selectedProduct.architectureFlow || [
    "React UI", "REST API", "Auth / RBAC", "Business Logic", "PostgreSQL"
  ]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4 bg-[#03070B]/85 backdrop-blur-md font-mono select-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl glass-panel-dark bg-[#071018]/95 rounded-2xl p-6 sm:p-8 border border-dev-cyan/40 shadow-dev-glow text-dev-textPrimary max-h-[90vh] overflow-y-auto space-y-6"
        >
          {/* Close Trigger */}
          <button
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-dev-tertiary border border-dev-border text-dev-textMuted hover:text-dev-cyan hover:border-dev-cyan transition-all"
            aria-label="Close project modal"
          >
            <X size={18} />
          </button>

          {/* Company Project Header Badge */}
          <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase text-dev-cyan mb-2">
            <Building size={16} />
            <span className="bg-dev-tertiary text-dev-cyan px-2.5 py-0.5 rounded border border-dev-cyan/30">
              COMPANY PROJECT INSPECTION • {safeUpper(selectedProduct.statusBadge || 'PRODUCTION SYSTEM')}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-dev-textPrimary tracking-tight">
            {selectedProduct.title}
          </h2>
          <h3 className="text-sm font-mono text-dev-cyan font-semibold mt-1">
            {selectedProduct.subtitle}
          </h3>

          <p className="text-xs sm:text-sm text-dev-textSecondary font-sans mt-3 leading-relaxed">
            {safeString(selectedProduct.tagline || selectedProduct.summary)}
          </p>

          {/* Architecture Flow Diagram */}
          <div className="mt-4 p-4 rounded-xl bg-[#03070B] border border-dev-cyan/20 font-mono">
            <div className="flex items-center space-x-1.5 text-[10px] text-dev-cyan font-bold uppercase mb-2">
              <Cpu size={14} />
              <span>SYSTEM ARCHITECTURE PIPELINE</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {architectureFlow.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="px-3 py-1.5 rounded-lg bg-[#071018] text-[#F8FAFC] font-semibold border border-dev-cyan/40 shadow-dev-glow">
                    {step}
                  </span>
                  {idx < architectureFlow.length - 1 && (
                    <ArrowRight size={14} className="text-dev-cyan flex-shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Core Challenge / Narrative Banner if present */}
          {selectedProduct.coreChallenge && (
            <div className="mt-3 p-3.5 rounded-xl bg-[#071018] border border-dev-cyan/30 font-sans">
              <span className="text-[10px] font-mono text-dev-cyan font-bold uppercase block mb-1">
                CORE SYSTEM ARCHITECTURE CHALLENGE
              </span>
              <p className="text-xs text-dev-textPrimary font-medium">
                "{selectedProduct.coreChallenge}"
              </p>
            </div>
          )}

          {/* Contributions List */}
          <div className="my-6">
            <h4 className="text-xs font-mono text-dev-cyan uppercase tracking-widest mb-3 font-bold flex items-center space-x-1">
              <Shield size={14} className="text-dev-cyan" />
              <span>KEY CONTRIBUTIONS & SYSTEM WORKFLOWS</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
              {contributions.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#03070B]/90 border border-dev-cyan/20 shadow-dev-glow space-y-1.5 hover:border-dev-cyan/50 transition-all">
                  <div className="flex items-center space-x-2 text-xs font-bold text-dev-cyan font-mono">
                    <CheckCircle2 size={14} className="text-dev-green flex-shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-[11px] text-dev-textSecondary leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Stack Tags */}
          <div className="mb-4 pt-4 border-t border-dev-border/50">
            <h4 className="text-xs font-mono text-dev-textMuted uppercase tracking-widest mb-2 flex items-center space-x-1">
              <Layers size={14} className="text-dev-cyan" />
              <span>TECHNOLOGIES & ARCHITECTURE</span>
            </h4>
            <div className="flex flex-wrap gap-1.5 font-mono">
              {techTags.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-dev-tertiary text-dev-cyan text-xs font-mono border border-dev-border font-semibold"
                >
                  [ {tech} ]
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center text-[11px] font-mono text-dev-textMuted pt-2 border-t border-dev-border/50">
            <span>PRESS ESCAPE KEY TO CLOSE</span>
            <span className="italic">Production Product at SSDN Technologies</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
