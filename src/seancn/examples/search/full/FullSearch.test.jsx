import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FullSearch } from './FullSearch';

describe('FullSearch', () => {
  it('renders all search components', () => {
    render(<FullSearch />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
    expect(screen.getByText(/sort by:/i)).toBeInTheDocument();
  });

  it('updates search input when typing', async () => {
    const user = userEvent.setup();
    render(<FullSearch />);
    
    const input = screen.getByPlaceholderText(/search/i);
    await user.type(input, 'test');
    
    expect(input).toHaveValue('test');
  });

  it('updates category when select option is chosen', async () => {
    const user = userEvent.setup();
    render(<FullSearch />);
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'furniture');
    
    expect(select).toHaveValue('furniture');
  });

  it('toggles filter checkboxes', async () => {
    const user = userEvent.setup();
    render(<FullSearch />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const firstCheckbox = checkboxes[0];
    
    expect(firstCheckbox).not.toBeChecked();
    await user.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
  });
});

