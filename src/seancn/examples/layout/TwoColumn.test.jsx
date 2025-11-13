import { render, screen } from '@testing-library/react';
import { TwoColumn } from './TwoColumn';

describe('TwoColumn', () => {
  it('renders two columns with content', () => {
    render(<TwoColumn />);
    
    expect(screen.getByText(/column 1/i)).toBeInTheDocument();
    expect(screen.getByText(/column 2/i)).toBeInTheDocument();
    expect(screen.getByText(/left column content/i)).toBeInTheDocument();
    expect(screen.getByText(/right column content/i)).toBeInTheDocument();
  });
});

