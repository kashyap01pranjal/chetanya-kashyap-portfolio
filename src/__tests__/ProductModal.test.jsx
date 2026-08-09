import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, beforeEach } from 'vitest';
import { ProductModal } from '../components/ui/ProductModal';
import { usePortfolioStore } from '../store/portfolioStore';

describe('ProductModal UI Component', () => {
  const mockProduct = {
    id: 'crm',
    title: 'ENTERPRISE CRM SYSTEM',
    subtitle: 'Multi-Tenant Architecture',
    color: '#00D9FF',
    statusBadge: 'PRODUCTION SYSTEM',
    architectureFlow: ['React UI', 'REST API', 'PostgreSQL'],
    contributions: [{ title: 'Multi-tenant Pipeline', description: 'Built RBAC & PostgreSQL schemas' }],
    techTags: ['React', 'FastAPI', 'PostgreSQL']
  };

  beforeEach(() => {
    usePortfolioStore.setState({
      selectedProduct: mockProduct
    });
  });

  test('TC_01: should render layout container with product title and metrics', () => {
    render(<ProductModal />);
    expect(screen.getByText('ENTERPRISE CRM SYSTEM')).toBeInTheDocument();
    expect(screen.getByText('Multi-Tenant Architecture')).toBeInTheDocument();
    expect(screen.getByText('SYSTEM ARCHITECTURE PIPELINE')).toBeInTheDocument();
  });

  test('TC_02: should close modal when close button is clicked', () => {
    render(<ProductModal />);
    const closeBtn = screen.getByLabelText('Close project modal');
    fireEvent.click(closeBtn);
    expect(usePortfolioStore.getState().selectedProduct).toBeNull();
  });

  test('TC_03: should display contributions and technologies', () => {
    render(<ProductModal />);
    expect(screen.getByText('KEY CONTRIBUTIONS & SYSTEM WORKFLOWS')).toBeInTheDocument();
    expect(screen.getByText('Multi-tenant Pipeline')).toBeInTheDocument();
    expect(screen.getByText('[ React ]')).toBeInTheDocument();
  });
});
