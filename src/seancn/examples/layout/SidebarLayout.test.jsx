import { render, screen } from '@testing-library/react';
import { SidebarLayout } from './SidebarLayout';

describe('SidebarLayout', () => {
  it('renders sidebar and main content', () => {
    render(<SidebarLayout />);
    
    expect(screen.getByText(/sidebar/i)).toBeInTheDocument();
    expect(screen.getByText(/navigation items/i)).toBeInTheDocument();
    expect(screen.getByText(/main content area/i)).toBeInTheDocument();
  });
});

