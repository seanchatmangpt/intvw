import { render, screen } from '@testing-library/react';
import { PageSection } from './page-section';

describe('PageSection', () => {
  describe('PageSection_Render', () => {
    it('renders in DOM and groups content', () => {
      render(
        <PageSection>
          <div>Section Content</div>
        </PageSection>
      );
      
      const content = screen.getByText('Section Content');
      expect(content).toBeInTheDocument();
      
      const section = content.closest('section');
      expect(section).toBeInTheDocument();
    });
  });
});

