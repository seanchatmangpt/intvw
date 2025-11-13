import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterableTable } from './FilterableTable';

describe('FilterableTable', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders search input, category select, and table', () => {
    render(<FilterableTable />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('filters table data when search input changes', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterableTable />);
    
    const input = screen.getByPlaceholderText(/search/i);
    await user.type(input, 'Chair');
    
    jest.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(screen.getByText(/chair/i)).toBeInTheDocument();
      expect(screen.queryByText(/lamp/i)).not.toBeInTheDocument();
    });
  });

  it('filters table data when category is selected', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FilterableTable />);
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'furniture');
    
    await waitFor(() => {
      expect(screen.getByText(/chair/i)).toBeInTheDocument();
      expect(screen.getByText(/table/i)).toBeInTheDocument();
      expect(screen.queryByText(/lamp/i)).not.toBeInTheDocument();
    }, { timeout: 3000 });
  });
});

