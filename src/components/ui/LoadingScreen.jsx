import React, { useState, useEffect, useCallback } from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, ArrowRight } from 'lucide-react';
import { personal } from '../../data/personal';
import { usePortfolioStore } from '../../store/portfolioStore';

export function LoadingScreen({ onEnter }) {
  const { progress } = useProgress();
  const [safetyTimeout, setSafetyTimeout] = useState(false);
  const [bootLogs, setBootLogs] = useState([]);

  const storeSetEntered = usePortfolioStore((state) => state.setEntered);
  const isEntered = usePortfolioStore((state) => state.isEntered);
  const setPersonaModalOpen = usePortfolioStore((state) => state.setPersonaModalOpen);

  // Hard 5-second safety timeout to guarantee loading escape route
  useEffect(() => {
    const timer = setTimeout(() => {
      setSafetyTimeout(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const logs = [
      "INITIALIZING DEVELOPER SYSTEM...",
      "LOADING 3D GEOMETRIES & SHADERS...",
      "PREPARING SYSTEM ARCHITECTURE PIPELINES...",
      "MOUNTING REACT THREE FIBER CANVAS...",
      "SYSTEM://ONLINE — ENVIRONMENT READY"
    ];
    const interval = setInterval(() => {
      setBootLogs((prev) => {
        if (prev.length < logs.length) {
          return [...prev, logs[prev.length]];
        }
        clearInterval(interval);
        return prev;
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const handleEnterSystem = useCallback((e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (onEnter) {
      onEnter();
    }
    storeSetEntered(true);
    setPersonaModalOpen(true);
  }, [onEnter, storeSetEntered, setPersonaModalOpen]);

  // Keyboard accessibility: Enter or Space triggers boot entry
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        handleEnterSystem(event);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleEnterSystem]);

  if (isEntered) return null;

  const displayProgress = Math.min(100, Math.max(Math.round(progress), bootLogs.length * 20));
  const isReady = displayProgress >= 90 || safetyTimeout;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[5000] flex flex-col items-center justify-center bg-[#03070B] text-dev-textPrimary font-mono p-4 select-none pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
          className="w-full max-w-md glass-panel-dark bg-[#071018]/95 rounded-2xl p-6 border border-dev-cyan/30 shadow-dev-glow space-y-4 text-center pointer-events-auto"
        >
          <div className="flex items-center justify-center space-x-2 text-xs font-mono font-bold text-dev-cyan uppercase tracking-wider">
            <Terminal size={18} />
            <span>DEVELOPER WORKSTATION BOOT LOG</span>
          </div>

          <h1 className="text-xl font-bold font-sans text-dev-textPrimary">
            {personal.name.toUpperCase()}
          </h1>
          <p className="text-xs text-dev-cyan font-mono font-semibold">
            {personal.role.toUpperCase()} • FULL-STACK ENGINEER
          </p>

          {/* Progress Bar */}
          <div className="w-full space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-dev-textMuted">
              <span>BOOTING SYSTEM...</span>
              <span className="text-dev-green font-bold">{displayProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-dev-tertiary border border-dev-border overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full bg-dev-cyan shadow-dev-glow"
                initial={{ width: '0%' }}
                animate={{ width: `${displayProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Boot Logs Terminal Output */}
          <div className="p-3 rounded-xl bg-[#03070B] border border-dev-border text-left font-mono text-[10px] space-y-1 h-28 overflow-y-auto">
            {bootLogs.map((log, idx) => (
              <div key={idx} className="flex items-center space-x-1.5 text-dev-textSecondary">
                <span className="text-dev-cyan">&gt;</span>
                <span>{log}</span>
              </div>
            ))}
            {safetyTimeout && (
              <div className="text-dev-yellow font-bold">&gt; SAFETY TIMEOUT TRIGGERED — BYPASS AVAILABLE</div>
            )}
          </div>

          {/* Enter System Button */}
          <button
            type="button"
            onClick={handleEnterSystem}
            className={`w-full py-3 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center space-x-2 shadow-dev-glow cursor-pointer relative z-10 ${
              isReady
                ? 'bg-dev-cyan text-black hover:bg-cyan-300 scale-105'
                : 'bg-dev-tertiary text-dev-textMuted border border-dev-border hover:text-dev-cyan hover:border-dev-cyan'
            }`}
          >
            <Sparkles size={16} />
            <span>[ ENTER SYSTEM ]</span>
            <ArrowRight size={16} />
          </button>

          <div className="text-[10px] font-mono text-dev-textMuted">
            Click button above or press ENTER key to access system
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
