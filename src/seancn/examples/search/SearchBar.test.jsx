import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders search input and button', () => {
    render(<SearchBar />);
    
    const input = screen.getByPlaceholderText(/search/i);
    expect(input).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('updates search input value when typing', async () => {
    const user = userEvent.setup();
    render(<SearchBar />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test query');
    
    expect(input).toHaveValue('test query');
  });
});

