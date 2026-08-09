import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, beforeEach } from 'vitest';
import { PersonaModal } from '../components/ui/PersonaModal';
import { usePortfolioStore } from '../store/portfolioStore';
import { SECTIONS, VISITOR_MODES } from '../utils/constants';

describe('PersonaModal UI Component', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      isPersonaModalOpen: true,
      isEntered: false,
      currentSection: SECTIONS.HERO,
      visitorMode: VISITOR_MODES.ALL,
      recruiterDrawerOpen: false
    });
  });

  test('TC_01: selecting RECRUITER on initial boot navigates to EXPERIENCE section and opens RecruiterDrawer', () => {
    render(<PersonaModal />);
    const recruiterBtn = screen.getByText('RECRUITER');
    fireEvent.click(recruiterBtn);

    const state = usePortfolioStore.getState();
    expect(state.visitorMode).toBe(VISITOR_MODES.RECRUITER);
    expect(state.currentSection).toBe(SECTIONS.EXPERIENCE);
    expect(state.recruiterDrawerOpen).toBe(true);
    expect(state.isPersonaModalOpen).toBe(false);
  });

  test('TC_02: selecting DEVELOPER on initial boot navigates to SYSTEMS section', () => {
    render(<PersonaModal />);
    const devBtn = screen.getByText('DEVELOPER');
    fireEvent.click(devBtn);

    const state = usePortfolioStore.getState();
    expect(state.visitorMode).toBe(VISITOR_MODES.DEVELOPER);
    expect(state.currentSection).toBe(SECTIONS.SYSTEMS);
    expect(state.isPersonaModalOpen).toBe(false);
  });

  test('TC_03: selecting CLIENT on initial boot navigates to PRODUCTS section', () => {
    render(<PersonaModal />);
    const clientBtn = screen.getByText('CLIENT');
    fireEvent.click(clientBtn);

    const state = usePortfolioStore.getState();
    expect(state.visitorMode).toBe(VISITOR_MODES.CLIENT);
    expect(state.currentSection).toBe(SECTIONS.PRODUCTS);
    expect(state.isPersonaModalOpen).toBe(false);
  });

  test('TC_04: selecting EXPLORE EVERYTHING on initial boot navigates to ABOUT section', () => {
    render(<PersonaModal />);
    const allBtn = screen.getByText('EXPLORE EVERYTHING');
    fireEvent.click(allBtn);

    const state = usePortfolioStore.getState();
    expect(state.visitorMode).toBe(VISITOR_MODES.ALL);
    expect(state.currentSection).toBe(SECTIONS.ABOUT);
    expect(state.isPersonaModalOpen).toBe(false);
  });

  test('TC_05: switching persona while already viewing a section preserves currentSection', () => {
    usePortfolioStore.setState({
      isPersonaModalOpen: true,
      currentSection: SECTIONS.PRODUCTS,
      visitorMode: VISITOR_MODES.ALL
    });

    render(<PersonaModal />);
    const devBtn = screen.getByText('DEVELOPER');
    fireEvent.click(devBtn);

    const state = usePortfolioStore.getState();
    expect(state.visitorMode).toBe(VISITOR_MODES.DEVELOPER);
    expect(state.currentSection).toBe(SECTIONS.PRODUCTS); // Preserved!
  });
});
