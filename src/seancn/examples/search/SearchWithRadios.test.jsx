import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchWithRadios } from './SearchWithRadios';

describe('SearchWithRadios', () => {
  it('renders search input and sort radio options', () => {
    render(<SearchWithRadios />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByText(/sort by:/i)).toBeInTheDocument();
    expect(screen.getByText(/relevance/i)).toBeInTheDocument();
    expect(screen.getByText(/date/i)).toBeInTheDocument();
    expect(screen.getByText(/name/i)).toBeInTheDocument();
  });

  it('updates sort selection when radio is clicked', async () => {
    const user = userEvent.setup();
    render(<SearchWithRadios />);
    
    const radios = screen.getAllByRole('radio');
    expect(radios[0]).toBeChecked();
    
    await user.click(radios[1]);
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
  });
});

