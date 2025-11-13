import { render, screen } from '@testing-library/react';
import { FullLayout } from './FullLayout';

describe('FullLayout', () => {
  it('renders app shell with header', () => {
    render(<FullLayout />);
    
    expect(screen.getByText(/application/i)).toBeInTheDocument();
    expect(screen.getByText(/user/i)).toBeInTheDocument();
    expect(screen.getByText(/settings/i)).toBeInTheDocument();
  });

  it('renders main content with sections', () => {
    render(<FullLayout />);
    
    expect(screen.getByText(/page title/i)).toBeInTheDocument();
    expect(screen.getByText(/left column/i)).toBeInTheDocument();
    expect(screen.getByText(/right column/i)).toBeInTheDocument();
    expect(screen.getByText(/another section/i)).toBeInTheDocument();
  });

  it('renders stacked content blocks', () => {
    render(<FullLayout />);
    
    expect(screen.getByText(/stacked content block 1/i)).toBeInTheDocument();
    expect(screen.getByText(/stacked content block 2/i)).toBeInTheDocument();
  });
});

