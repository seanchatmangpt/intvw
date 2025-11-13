import { render, screen } from '@testing-library/react';
import { MainContent } from './main-content';

describe('MainContent', () => {
  describe('MainContent_Render', () => {
    it('renders in DOM', () => {
      render(<MainContent>Content</MainContent>);
      
      const content = screen.getByText('Content');
      expect(content).toBeInTheDocument();
      
      const main = content.closest('main');
      expect(main).toBeInTheDocument();
    });
  });
});

