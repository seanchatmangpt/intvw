import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toolbar } from './Toolbar';

describe('Toolbar', () => {
  it('renders all toolbar buttons', () => {
    render(<Toolbar />);
    
    expect(screen.getByRole('button', { name: /new/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /export/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /settings/i })).toBeInTheDocument();
  });

  it('buttons are clickable', async () => {
    const user = userEvent.setup();
    render(<Toolbar />);
    
    const newButton = screen.getByRole('button', { name: /new/i });
    await user.click(newButton);
    
    expect(newButton).toBeInTheDocument();
  });
});

