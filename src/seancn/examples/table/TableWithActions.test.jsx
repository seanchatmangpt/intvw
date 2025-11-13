import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TableWithActions } from './TableWithActions';

describe('TableWithActions', () => {
  it('renders table with action buttons', () => {
    render(<TableWithActions />);
    
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /edit/i })).toHaveLength(3);
    expect(screen.getAllByRole('button', { name: /delete/i })).toHaveLength(3);
  });

  it('action buttons are clickable', async () => {
    const user = userEvent.setup();
    render(<TableWithActions />);
    
    const editButtons = screen.getAllByRole('button', { name: /edit/i });
    await user.click(editButtons[0]);
    
    expect(editButtons[0]).toBeInTheDocument();
  });
});

