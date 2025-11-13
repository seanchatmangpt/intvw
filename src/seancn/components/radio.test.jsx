import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Radio } from './radio';

describe('Radio', () => {
  describe('Radio_Render', () => {
    it('renders in DOM and has accessible role radio', () => {
      render(<Radio name="test" checked={false} onChange={() => {}} />);
      const radio = screen.getByRole('radio');
      expect(radio).toBeInTheDocument();
    });
  });

  describe('Radio_GroupBehavior', () => {
    it('only one radio is selected in a group and onChange is called', async () => {
      const handleChange1 = jest.fn();
      const handleChange2 = jest.fn();
      const user = userEvent.setup();
      
      const { rerender } = render(
        <>
          <Radio name="group" checked={true} onChange={handleChange1} />
          <Radio name="group" checked={false} onChange={handleChange2} />
        </>
      );
      
      const radios = screen.getAllByRole('radio');
      expect(radios[0]).toBeChecked();
      expect(radios[1]).not.toBeChecked();
      
      await user.click(radios[1]);
      expect(handleChange2).toHaveBeenCalledTimes(1);
      
      rerender(
        <>
          <Radio name="group" checked={false} onChange={handleChange1} />
          <Radio name="group" checked={true} onChange={handleChange2} />
        </>
      );
      
      expect(radios[0]).not.toBeChecked();
      expect(radios[1]).toBeChecked();
    });
  });
});

