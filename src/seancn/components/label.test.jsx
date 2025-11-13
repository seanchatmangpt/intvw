import { render, screen } from '@testing-library/react';
import { Label } from './label';

describe('Label', () => {
  describe('Label_Association', () => {
    it('connects to input via htmlFor/id and is accessible via getByLabelText', () => {
      render(
        <>
          <Label htmlFor="test-input">Test Label</Label>
          <input id="test-input" type="text" />
        </>
      );
      
      const input = screen.getByLabelText('Test Label');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('id', 'test-input');
    });

    it('label is accessible when associated with input', () => {
      render(
        <>
          <Label htmlFor="email">Email</Label>
          <input id="email" type="email" />
        </>
      );
      
      const label = screen.getByText('Email');
      const input = screen.getByLabelText('Email');
      
      expect(label).toBeInTheDocument();
      expect(input).toBeInTheDocument();
      expect(label).toHaveAttribute('for', 'email');
    });
  });
});

