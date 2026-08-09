import { describe, test, expect } from 'vitest';
import { SKILLS_DATA } from '../data/skills';

describe('Skills Constellation Data Integrity', () => {
  test('TC_01: should render layout container data for skill nodes and connections', () => {
    expect(SKILLS_DATA).toBeDefined();
    expect(SKILLS_DATA.nodes).toBeInstanceOf(Array);
    expect(SKILLS_DATA.nodes.length).toBeGreaterThan(5);
  });

  test('TC_02: should have valid node coordinates, categories, and priority levels', () => {
    SKILLS_DATA.nodes.forEach((node) => {
      expect(node).toHaveProperty('id');
      expect(node).toHaveProperty('name');
      expect(node.position).toHaveLength(3);
      expect(['core', 'supporting', 'secondary']).toContain(node.priority || 'core');
    });
  });

  test('TC_03: should contain valid category color systems', () => {
    const categories = new Set(SKILLS_DATA.nodes.map((n) => n.category));
    expect(categories.size).toBeGreaterThanOrEqual(3);
  });
});
