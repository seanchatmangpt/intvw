import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchWithSelect } from './SearchWithSelect';

describe('SearchWithSelect', () => {
  it('renders search input, category select, and search button', () => {
    render(<SearchWithSelect />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('updates category when select option is chosen', async () => {
    const user = userEvent.setup();
    render(<SearchWithSelect />);
    
    const input = screen.getByPlaceholderText(/search/i);
    await user.type(input, 'test');
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'furniture');
    
    expect(select).toHaveValue('furniture');
  });
});

