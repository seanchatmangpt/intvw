import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToggleRow } from './ToggleRow';

describe('ToggleRow', () => {
  it('renders checkbox and label', () => {
    render(<ToggleRow />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(screen.getByText(/enable notifications/i)).toBeInTheDocument();
  });

  it('toggles checkbox state when clicked', async () => {
    const user = userEvent.setup();
    render(<ToggleRow />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});

