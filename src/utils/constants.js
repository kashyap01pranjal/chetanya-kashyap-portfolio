export const SECTIONS = {
  HERO: 'hero',
  ABOUT: 'about',
  EDUCATION: 'education',
  EXPERIENCE: 'experience',
  PRODUCTS: 'products',
  SYSTEMS: 'systems',
  SKILLS: 'skills',
  EXPLORING: 'exploring',
  CONTACT: 'contact'
};

export const VISITOR_MODES = {
  ALL: 'all',
  RECRUITER: 'recruiter',
  DEVELOPER: 'developer',
  CLIENT: 'client',
  EXPLORER: 'all'
};

export const SECTION_CAMERA_CONFIGS = {
  [SECTIONS.HERO]: {
    position: [0, 2, 11],
    target: [0, 0, 0],
    fov: 48,
    duration: 1.6
  },
  [SECTIONS.ABOUT]: {
    position: [-16, 2, 5],
    target: [-16, 0, -5],
    fov: 48,
    duration: 1.6
  },
  [SECTIONS.EDUCATION]: {
    position: [-32, 2, 0],
    target: [-32, 0, -10],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.EXPERIENCE]: {
    position: [-16, 14, -5],
    target: [-16, 12, -15],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.PRODUCTS]: {
    position: [0, 16, -10],
    target: [0, 14, -20],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.SYSTEMS]: {
    position: [32, 2, 0],
    target: [32, 0, -10],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.SKILLS]: {
    position: [16, 14, -5],
    target: [16, 12, -15],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.EXPLORING]: {
    position: [16, 2, 5],
    target: [16, 0, -5],
    fov: 48,
    duration: 1.8
  },
  [SECTIONS.CONTACT]: {
    position: [0, -12, 5],
    target: [0, -14, -5],
    fov: 48,
    duration: 1.6
  }
};
