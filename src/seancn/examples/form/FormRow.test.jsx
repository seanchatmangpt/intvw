import { render, screen } from '@testing-library/react';
import { FormRow } from './FormRow';

describe('FormRow', () => {
  it('renders label and input in horizontal container', () => {
    render(<FormRow />);
    
    expect(screen.getByText(/name/i)).toBeInTheDocument();
    const input = screen.getByPlaceholderText(/enter name/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('placeholder', 'Enter name');
  });
});

