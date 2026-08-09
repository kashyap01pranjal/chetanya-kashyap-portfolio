import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { ContactFormOverlay } from '../components/ui/ContactFormOverlay';
import * as inquiryService from '../services/inquiryService';

describe('ContactFormOverlay Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test('TC_01: should render form with required inputs and submit button', () => {
    render(<ContactFormOverlay />);
    expect(screen.getByPlaceholderText('Alex Mercer')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('alex@company.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Hi Chetanya/i)).toBeInTheDocument();
    expect(screen.getByText('SEND MESSAGE')).toBeInTheDocument();
  });

  test('TC_02: should display success state when submission succeeds', async () => {
    vi.spyOn(inquiryService, 'submitInquiry').mockResolvedValue({
      success: true,
      message: 'Thanks! Your inquiry has been received.'
    });

    render(<ContactFormOverlay />);

    fireEvent.change(screen.getByPlaceholderText('Alex Mercer'), { target: { value: 'Alex Mercer' } });
    fireEvent.change(screen.getByPlaceholderText('alex@company.com'), { target: { value: 'alex@company.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Hi Chetanya/i), { target: { value: 'Test message body' } });

    fireEvent.click(screen.getByText('SEND MESSAGE'));

    await waitFor(() => {
      expect(screen.getByText('TRANSMISSION RECEIVED')).toBeInTheDocument();
      expect(screen.getByText("Thanks! Your inquiry has been received. I'll get back to you soon.")).toBeInTheDocument();
    });
  });

  test('TC_03: should display error message when submission fails', async () => {
    vi.spyOn(inquiryService, 'submitInquiry').mockResolvedValue({
      success: false,
      error: 'Failed to save inquiry to database.'
    });

    render(<ContactFormOverlay />);

    fireEvent.change(screen.getByPlaceholderText('Alex Mercer'), { target: { value: 'Alex Mercer' } });
    fireEvent.change(screen.getByPlaceholderText('alex@company.com'), { target: { value: 'alex@company.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Hi Chetanya/i), { target: { value: 'Test message body' } });

    fireEvent.click(screen.getByText('SEND MESSAGE'));

    await waitFor(() => {
      expect(screen.getByText('Failed to save inquiry to database.')).toBeInTheDocument();
    });
  });
});
