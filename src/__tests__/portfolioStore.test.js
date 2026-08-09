import { describe, test, expect, beforeEach } from 'vitest';
import { usePortfolioStore } from '../store/portfolioStore';
import { SECTIONS } from '../utils/constants';

describe('Portfolio Store State Machine', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      currentSection: SECTIONS.HERO,
      visitorMode: 'explorer',
      isEntered: false,
      selectedProduct: null,
      isPersonaModalOpen: false,
      soundEnabled: true
    });
  });

  test('TC_01: should render layout container state initialized to HERO section', () => {
    const state = usePortfolioStore.getState();
    expect(state.currentSection).toBe(SECTIONS.HERO);
    expect(state.isEntered).toBe(false);
  });

  test('TC_02: should update active section cleanly when setCurrentSection is called', () => {
    usePortfolioStore.getState().setCurrentSection(SECTIONS.SYSTEMS);
    expect(usePortfolioStore.getState().currentSection).toBe(SECTIONS.SYSTEMS);
  });

  test('TC_03: should transition isEntered to true when entering system', () => {
    usePortfolioStore.getState().setEntered(true);
    expect(usePortfolioStore.getState().isEntered).toBe(true);
  });

  test('TC_04: should open and close product detail modals', () => {
    const mockProduct = { id: 'crm', title: 'CRM SYSTEM' };
    usePortfolioStore.getState().setSelectedProduct(mockProduct);
    expect(usePortfolioStore.getState().selectedProduct).toEqual(mockProduct);

    usePortfolioStore.getState().setSelectedProduct(null);
    expect(usePortfolioStore.getState().selectedProduct).toBeNull();
  });

  test('TC_05: should toggle audio state', () => {
    expect(usePortfolioStore.getState().soundEnabled).toBe(true);
    usePortfolioStore.getState().toggleSound();
    expect(usePortfolioStore.getState().soundEnabled).toBe(false);
  });
});
