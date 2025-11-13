import { render, screen } from '@testing-library/react';
import { HorizontalContainer } from './horizontal-container';

describe('HorizontalContainer', () => {
  describe('HorizontalContainer_Render', () => {
    it('renders in DOM with flex-row class', () => {
      render(
        <HorizontalContainer>
          <div>Child 1</div>
          <div>Child 2</div>
        </HorizontalContainer>
      );
      
      const container = screen.getByText('Child 1').parentElement;
      expect(container).toBeInTheDocument();
      expect(container).toHaveClass('flex', 'flex-row');
    });
  });
});

