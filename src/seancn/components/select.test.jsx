import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './select';

describe('Select', () => {
  const options = [
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' },
    { label: 'Option 3', value: 'opt3' },
  ];

  describe('Select_Render', () => {
    it('renders in DOM and has accessible role combobox', () => {
      render(<Select options={options} value="opt1" onChange={() => {}} />);
      const select = screen.getByRole('combobox');
      expect(select).toBeInTheDocument();
    });
  });

  describe('Select_ChangeEvent', () => {
    it('calls onChange and updates value when option is selected', async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();
      const { rerender } = render(<Select options={options} value="opt1" onChange={handleChange} />);
      
      const select = screen.getByRole('combobox');
      await user.selectOptions(select, 'opt2');
      
      expect(handleChange).toHaveBeenCalled();
      
      rerender(<Select options={options} value="opt2" onChange={handleChange} />);
      expect(select).toHaveValue('opt2');
    });
  });
});

