import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './input';

describe('Input', () => {
  describe('Input_Render', () => {
    it('renders in DOM and has accessible role textbox', () => {
      render(<Input value="" onChange={() => {}} />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Input_ChangeEvent', () => {
    it('calls onChange and updates value when typing', async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();
      const { rerender } = render(<Input value="" onChange={handleChange} />);
      
      const input = screen.getByRole('textbox');
      await user.type(input, 'abc');
      
      expect(handleChange).toHaveBeenCalled();
      
      rerender(<Input value="abc" onChange={handleChange} />);
      expect(input).toHaveValue('abc');
    });
  });

  describe('Input_Placeholder', () => {
    it('displays placeholder text that is accessible', () => {
      render(<Input value="" onChange={() => {}} placeholder="example" />);
      const input = screen.getByPlaceholderText('example');
      expect(input).toBeInTheDocument();
    });
  });
});

