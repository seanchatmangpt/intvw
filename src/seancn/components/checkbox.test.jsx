import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './checkbox';

describe('Checkbox', () => {
  describe('Checkbox_Render', () => {
    it('renders in DOM and has accessible role checkbox', () => {
      render(<Checkbox checked={false} onChange={() => {}} />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
    });
  });

  describe('Checkbox_Toggle', () => {
    it('calls onChange and reflects checked state when toggled', async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();
      const { rerender } = render(
        <Checkbox checked={false} onChange={handleChange} />
      );
      
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).not.toBeChecked();
      
      await user.click(checkbox);
      expect(handleChange).toHaveBeenCalledTimes(1);
      
      rerender(<Checkbox checked={true} onChange={handleChange} />);
      expect(checkbox).toBeChecked();
    });
  });
});

