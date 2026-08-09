import { PRODUCTS_DATA } from './products';

// Export company projects strictly adhering to verified facts (No fake live/github links or invented numbers)
export const PROJECTS_DATA = PRODUCTS_DATA.map((p) => ({
  id: p.id,
  title: p.title,
  subtitle: p.subtitle,
  category: p.type,
  summary: p.tagline,
  description: p.narrative || p.tagline,
  technologies: p.techTags,
  color: p.color,
  type: "Company Project",
  personas: p.personas
}));
