import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TableWithPagination } from './TableWithPagination';

describe('TableWithPagination', () => {
  it('renders table with pagination controls', () => {
    render(<TableWithPagination />);
    
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /previous/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument();
    expect(screen.getByText(/page 1 of/i)).toBeInTheDocument();
  });

  it('displays first page by default', () => {
    render(<TableWithPagination />);
    
    expect(screen.getByText(/item 1/i)).toBeInTheDocument();
    expect(screen.getByText(/item 5/i)).toBeInTheDocument();
    expect(screen.queryByText(/item 6/i)).not.toBeInTheDocument();
  });

  it('navigates to next page when next button is clicked', async () => {
    const user = userEvent.setup();
    render(<TableWithPagination />);
    
    const nextButton = screen.getByRole('button', { name: /next/i });
    await user.click(nextButton);
    
    expect(screen.getByText(/item 6/i)).toBeInTheDocument();
    expect(screen.getByText(/page 2 of/i)).toBeInTheDocument();
  });

  it('navigates to previous page when previous button is clicked', async () => {
    const user = userEvent.setup();
    render(<TableWithPagination />);
    
    const nextButton = screen.getByRole('button', { name: /next/i });
    const prevButton = screen.getByRole('button', { name: /previous/i });
    
    await user.click(nextButton);
    expect(screen.getByText(/page 2 of/i)).toBeInTheDocument();
    
    await user.click(prevButton);
    expect(screen.getByText(/page 1 of/i)).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    render(<TableWithPagination />);
    
    const prevButton = screen.getByRole('button', { name: /previous/i });
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', async () => {
    const user = userEvent.setup();
    render(<TableWithPagination />);
    
    const nextButton = screen.getByRole('button', { name: /next/i });
    
    for (let i = 0; i < 4; i++) {
      await user.click(nextButton);
    }
    
    expect(nextButton).toBeDisabled();
  });
});

