import { render, screen } from '@testing-library/react';
import { AppShell } from './app-shell';

describe('AppShell', () => {
  describe('AppShell_Render', () => {
    it('renders children and maintains stable layout structure', () => {
      render(
        <AppShell header={<div>Header</div>}>
          <div>Main Content</div>
        </AppShell>
      );
      
      expect(screen.getByText('Header')).toBeInTheDocument();
      expect(screen.getByText('Main Content')).toBeInTheDocument();
      
      const shell = screen.getByText('Header').parentElement;
      expect(shell).toHaveClass('flex', 'flex-col');
    });
  });
});

