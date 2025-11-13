import { render, screen } from '@testing-library/react';
import { StackSection } from './StackSection';

describe('StackSection', () => {
  it('renders stacked sections', () => {
    render(<StackSection />);
    
    expect(screen.getByText(/section 1/i)).toBeInTheDocument();
    expect(screen.getByText(/section 2/i)).toBeInTheDocument();
    expect(screen.getByText(/section 3/i)).toBeInTheDocument();
    
    expect(screen.getByText(/first content block/i)).toBeInTheDocument();
    expect(screen.getByText(/second content block/i)).toBeInTheDocument();
    expect(screen.getByText(/third content block/i)).toBeInTheDocument();
  });
});

