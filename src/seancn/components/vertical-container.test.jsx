import { render, screen } from '@testing-library/react';
import { VerticalContainer } from './vertical-container';

describe('VerticalContainer', () => {
  describe('VerticalContainer_Render', () => {
    it('renders in DOM with flex-col class', () => {
      render(
        <VerticalContainer>
          <div>Child 1</div>
          <div>Child 2</div>
        </VerticalContainer>
      );
      
      const container = screen.getByText('Child 1').parentElement;
      expect(container).toBeInTheDocument();
      expect(container).toHaveClass('flex', 'flex-col');
    });
  });
});

