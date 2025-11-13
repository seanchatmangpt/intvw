import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchToolbar } from './SearchToolbar';

describe('SearchToolbar', () => {
  it('renders search input, category select, and action buttons', () => {
    render(<SearchToolbar />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /export/i })).toBeInTheDocument();
  });

  it('updates category when select option is chosen', async () => {
    const user = userEvent.setup();
    render(<SearchToolbar />);
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'furniture');
    
    expect(select).toHaveValue('furniture');
  });
});

