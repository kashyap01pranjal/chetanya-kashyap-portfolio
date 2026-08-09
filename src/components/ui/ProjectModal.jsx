import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Cpu, Layers, Activity } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';

export function ProjectModal() {
  const { selectedProject, setSelectedProject } = usePortfolioStore();

  if (!selectedProject) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl glass-panel rounded-2xl p-6 sm:p-8 border border-cyber-cyan/40 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Trigger */}
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-cyber-dark/80 transition-colors"
          >
            <X size={20} />
          </button>

          {/* Banner Graphic */}
          <div className="relative w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-6 border border-cyber-cyan/30">
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <span className="px-2.5 py-1 rounded text-[10px] font-mono uppercase bg-cyber-cyan text-black font-bold">
                  {selectedProject.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white mt-1 text-glow-cyan">
                  {selectedProject.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Subtitle & Description */}
          <h3 className="text-sm font-mono text-cyber-purple font-semibold">
            {selectedProject.subtitle}
          </h3>
          <p className="text-sm text-slate-300 mt-3 leading-relaxed">
            {selectedProject.description}
          </p>

          {/* Tech Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 my-6 p-4 rounded-xl bg-cyber-dark/80 border border-cyber-cyan/20">
            {Object.entries(selectedProject.stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-xs font-mono uppercase text-slate-400">{key}</div>
                <div className="text-sm sm:text-base font-bold text-cyber-cyan font-mono mt-0.5">
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Technologies Used */}
          <div className="mb-6">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2 flex items-center space-x-1">
              <Layers size={14} className="text-cyber-cyan" />
              <span>STACK & TOOLS</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-cyber-dark text-slate-200 text-xs font-mono border border-cyber-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* External Action Links */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-cyber-cyan/20">
            <a
              href={selectedProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-500 text-black font-bold text-xs font-mono flex items-center justify-center space-x-2 shadow-cyber-cyan hover:scale-[1.02] transition-all"
            >
              <ExternalLink size={16} />
              <span>LAUNCH LIVE DEMO</span>
            </a>

            <a
              href={selectedProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-cyber-dark border border-cyber-cyan/40 text-cyber-cyan font-bold text-xs font-mono flex items-center justify-center space-x-2 hover:bg-cyber-cyan/10 transition-all"
            >
              <Github size={16} />
              <span>VIEW SOURCE REPO</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
