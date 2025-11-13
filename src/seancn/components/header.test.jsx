import { render, screen } from '@testing-library/react';
import { Header } from './header';

describe('Header', () => {
  describe('Header_Render', () => {
    it('renders in DOM', () => {
      render(
        <Header left={<div>Left</div>} right={<div>Right</div>} />
      );
      
      expect(screen.getByText('Left')).toBeInTheDocument();
      expect(screen.getByText('Right')).toBeInTheDocument();
      
      const header = screen.getByText('Left').closest('header');
      expect(header).toBeInTheDocument();
    });
  });
});

