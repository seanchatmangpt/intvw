import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectableTable } from './SelectableTable';

describe('SelectableTable', () => {
  it('renders table with checkboxes', () => {
    render(<SelectableTable />);
    
    expect(screen.getByRole('table')).toBeInTheDocument();
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThan(0);
  });

  it('toggles row selection when checkbox is clicked', async () => {
    const user = userEvent.setup();
    render(<SelectableTable />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const firstRowCheckbox = checkboxes[1];
    
    expect(firstRowCheckbox).not.toBeChecked();
    await user.click(firstRowCheckbox);
    expect(firstRowCheckbox).toBeChecked();
    
    expect(screen.getByText(/selected: 1 of 4/i)).toBeInTheDocument();
  });

  it('toggles all rows when header checkbox is clicked', async () => {
    const user = userEvent.setup();
    render(<SelectableTable />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const headerCheckbox = checkboxes[0];
    
    await user.click(headerCheckbox);
    
    checkboxes.slice(1).forEach(checkbox => {
      expect(checkbox).toBeChecked();
    });
    
    expect(screen.getByText(/selected: 4 of 4/i)).toBeInTheDocument();
  });
});

