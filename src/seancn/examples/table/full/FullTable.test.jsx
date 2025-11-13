import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FullTable } from './FullTable';

describe('FullTable', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders all table components', () => {
    render(<FullTable />);
    
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText(/sort by:/i)).toBeInTheDocument();
  });

  it('filters table when search input changes', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullTable />);
    
    const input = screen.getByPlaceholderText(/search/i);
    await user.type(input, 'Chair');
    
    jest.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(screen.getByText(/chair/i)).toBeInTheDocument();
    });
  });

  it('filters table when category is selected', async () => {
    const user = userEvent.setup();
    render(<FullTable />);
    
    const select = screen.getByRole('combobox');
    await act(async () => {
      await user.selectOptions(select, 'furniture');
    });
    
    await waitFor(() => {
      expect(screen.getByText(/chair/i)).toBeInTheDocument();
      expect(screen.queryByText(/lamp/i)).not.toBeInTheDocument();
    }, { timeout: 3000 });
  }, 10000);

  it('toggles row selection when checkbox is clicked', async () => {
    const user = userEvent.setup();
    render(<FullTable />);
    
    const checkboxes = screen.getAllByRole('checkbox');
    const firstRowCheckbox = checkboxes[1];
    
    expect(firstRowCheckbox).not.toBeChecked();
    await act(async () => {
      await user.click(firstRowCheckbox);
    });
    expect(firstRowCheckbox).toBeChecked();
  }, 10000);

  it('updates sort when radio is selected', async () => {
    const user = userEvent.setup();
    render(<FullTable />);
    
    const radios = screen.getAllByRole('radio');
    await act(async () => {
      await user.click(radios[1]);
    });
    
    expect(radios[1]).toBeChecked();
  }, 10000);
});

