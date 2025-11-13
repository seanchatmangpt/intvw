import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchWithFilters } from './SearchWithFilters';

describe('SearchWithFilters', () => {
  it('renders search input, category select, and filter checkboxes', () => {
    render(<SearchWithFilters />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText(/approved only/i)).toBeInTheDocument();
    expect(screen.getByText(/featured/i)).toBeInTheDocument();
    expect(screen.getByText(/new items/i)).toBeInTheDocument();
  });

  it('toggles filter checkboxes when clicked', async () => {
    const user = userEvent.setup();
    render(<SearchWithFilters />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const approvedCheckbox = checkboxes.find(cb => 
      cb.closest('div')?.textContent?.includes('Approved Only')
    );
    
    if (approvedCheckbox) {
      expect(approvedCheckbox).not.toBeChecked();
      await user.click(approvedCheckbox);
      expect(approvedCheckbox).toBeChecked();
    }
  });
});

