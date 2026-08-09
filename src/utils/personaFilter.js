import { asArray } from './safeData';
import { VISITOR_MODES } from './constants';

/**
 * Filters a collection of portfolio data items based on the active visitor persona.
 * 
 * @param {Array} items - Array of data items (projects, skills, layers, topics)
 * @param {string} persona - Active persona id ("recruiter", "developer", "client", "all")
 * @returns {Array} Filtered list of items
 */
export function filterByPersona(items, persona) {
  const list = asArray(items);
  
  // If no persona specified, or persona is "all" / "explorer", return all items
  if (!persona || persona === VISITOR_MODES.ALL || persona === 'all' || persona === 'explorer') {
    return list;
  }

  return list.filter((item) => {
    if (!item) return false;
    
    // Defensive fallback: if item has no personas metadata defined, show it by default
    if (!item.personas || !Array.isArray(item.personas) || item.personas.length === 0) {
      return true;
    }
    
    return item.personas.includes(persona) || item.personas.includes('all') || item.personas.includes(VISITOR_MODES.ALL);
  });
}

/**
 * Helper to check if a single item is matching a given persona
 */
export function isItemInPersona(item, persona) {
  if (!persona || persona === VISITOR_MODES.ALL || persona === 'all' || persona === 'explorer') {
    return true;
  }
  if (!item || !item.personas || !Array.isArray(item.personas) || item.personas.length === 0) {
    return true;
  }
  return item.personas.includes(persona) || item.personas.includes('all') || item.personas.includes(VISITOR_MODES.ALL);
}
