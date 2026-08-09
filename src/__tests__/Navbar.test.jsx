import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, beforeEach } from 'vitest';
import { Navbar } from '../components/ui/Navbar';
import { usePortfolioStore } from '../store/portfolioStore';
import { SECTIONS } from '../utils/constants';

describe('Navbar UI Component', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      currentSection: SECTIONS.HERO,
      soundEnabled: true,
      isPersonaModalOpen: false
    });
  });

  test('TC_01: should render layout container with developer branding and Ace logo', () => {
    render(<Navbar />);
    expect(screen.getByText('CHETANYA KASHYAP')).toBeInTheDocument();
    expect(screen.getByText('SYSTEM://ONLINE')).toBeInTheDocument();
    const logoImg = screen.getByAltText('Ace Logo');
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute('src', '/logo/Ace%20logo.png');
  });

  test('TC_02: should render all main section navigation buttons', () => {
    render(<Navbar />);
    expect(screen.getByText('HOME')).toBeInTheDocument();
    expect(screen.getByText('ABOUT')).toBeInTheDocument();
    expect(screen.getByText('EDUCATION')).toBeInTheDocument();
    expect(screen.getByText('EXPERIENCE')).toBeInTheDocument();
    expect(screen.getByText('PROJECTS')).toBeInTheDocument();
    expect(screen.getByText('SYSTEMS')).toBeInTheDocument();
    expect(screen.getByText('SKILLS')).toBeInTheDocument();
    expect(screen.getByText('CONTACT')).toBeInTheDocument();
  });

  test('TC_03: should change active section in store when navigation button is clicked', () => {
    render(<Navbar />);
    const systemsBtn = screen.getByText('SYSTEMS');
    fireEvent.click(systemsBtn);
    expect(usePortfolioStore.getState().currentSection).toBe(SECTIONS.SYSTEMS);
  });

  test('TC_04: should render valid Resume PDF link with target _blank', () => {
    render(<Navbar />);
    const resumeLink = screen.getByText('RESUME').closest('a');
    expect(resumeLink).toBeInTheDocument();
    expect(resumeLink).toHaveAttribute('href', '/resume/Chetanya-Kashyap-Resume.pdf');
    expect(resumeLink).toHaveAttribute('target', '_blank');
    expect(resumeLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('TC_05: should open persona modal when PERSONA button is clicked', () => {
    render(<Navbar />);
    const personaBtn = screen.getByTitle('Change Visitor Mode / Persona');
    fireEvent.click(personaBtn);
    expect(usePortfolioStore.getState().isPersonaModalOpen).toBe(true);
  });
});
