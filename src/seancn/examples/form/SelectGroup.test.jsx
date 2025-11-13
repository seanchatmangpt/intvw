import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectGroup } from './SelectGroup';

describe('SelectGroup', () => {
  it('renders label and select', () => {
    render(<SelectGroup />);
    
    expect(screen.getAllByText(/category/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('updates value when option is selected', async () => {
    const user = userEvent.setup();
    render(<SelectGroup />);
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'furniture');
    
    expect(select).toHaveValue('furniture');
  });
});

