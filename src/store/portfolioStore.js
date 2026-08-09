import { create } from 'zustand';
import { SECTIONS, VISITOR_MODES } from '../utils/constants';
import { soundFX } from '../utils/soundFX';

export const usePortfolioStore = create((set, get) => ({
  currentSection: SECTIONS.HERO,
  visitorMode: VISITOR_MODES.EXPLORER,
  selectedProduct: null,
  activeDeskObject: 'laptop',
  hoveredSkillNode: null,
  soundEnabled: false,
  isEntered: false,
  isPersonaModalOpen: false,
  recruiterDrawerOpen: false,

  setEntered: (status = true) => {
    set({ isEntered: status });
    if (get().soundEnabled) soundFX.playWarp();
  },

  setCurrentSection: (section) => {
    if (get().currentSection !== section) {
      set({ currentSection: section });
      if (get().soundEnabled) soundFX.playWarp();
    }
  },

  setVisitorMode: (mode) => {
    set({ visitorMode: mode });
    if (get().soundEnabled) soundFX.playClick();
  },

  setSelectedProduct: (product) => {
    set({ selectedProduct: product });
    if (product && get().soundEnabled) soundFX.playClick();
  },

  setActiveDeskObject: (objId) => {
    set({ activeDeskObject: objId });
    if (get().soundEnabled) soundFX.playClick();
  },

  setHoveredSkillNode: (nodeId) => {
    set({ hoveredSkillNode: nodeId });
    if (nodeId && get().soundEnabled) soundFX.playHover();
  },

  toggleSound: () => {
    const nextState = !get().soundEnabled;
    set({ soundEnabled: nextState });
    soundFX.setEnabled(nextState);
    if (nextState) soundFX.playClick();
  },

  setPersonaModalOpen: (open) => set({ isPersonaModalOpen: open }),
  setRecruiterDrawerOpen: (open) => set({ recruiterDrawerOpen: open })
}));
