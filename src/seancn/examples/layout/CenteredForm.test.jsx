import { render, screen } from '@testing-library/react';
import { CenteredForm } from './CenteredForm';

describe('CenteredForm', () => {
  it('renders form with inputs and submit button', () => {
    render(<CenteredForm />);
    
    expect(screen.getByText(/centered form/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });
});

