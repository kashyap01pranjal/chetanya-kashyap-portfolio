import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, beforeEach } from 'vitest';
import { LoadingScreen } from '../components/ui/LoadingScreen';
import { usePortfolioStore } from '../store/portfolioStore';

describe('LoadingScreen UI Component', () => {
  beforeEach(() => {
    usePortfolioStore.setState({
      isEntered: false
    });
  });

  test('TC_01: should render layout container with boot title and developer name', () => {
    render(<LoadingScreen />);
    expect(screen.getByText('CHETANYA KASHYAP')).toBeInTheDocument();
    expect(screen.getByText('DEVELOPER WORKSTATION BOOT LOG')).toBeInTheDocument();
  });

  test('TC_02: should render ENTER SYSTEM button when loading is complete', () => {
    render(<LoadingScreen />);
    expect(screen.getByText('[ ENTER SYSTEM ]')).toBeInTheDocument();
  });

  test('TC_03: should set isEntered to true when ENTER SYSTEM is clicked', () => {
    render(<LoadingScreen />);
    const enterBtn = screen.getByText('[ ENTER SYSTEM ]');
    fireEvent.click(enterBtn);
    expect(usePortfolioStore.getState().isEntered).toBe(true);
  });

  test('TC_04: should display accessibility prompt for ENTER key', () => {
    render(<LoadingScreen />);
    expect(screen.getByText('Click button above or press ENTER key to access system')).toBeInTheDocument();
  });

  test('TC_05: should set isEntered to true when ENTER key is pressed', () => {
    render(<LoadingScreen />);
    fireEvent.keyDown(window, { key: 'Enter', code: 'Enter' });
    expect(usePortfolioStore.getState().isEntered).toBe(true);
    expect(usePortfolioStore.getState().isPersonaModalOpen).toBe(true);
  });
});
