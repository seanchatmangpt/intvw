import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FullControl } from './FullControl';

describe('FullControl', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders all control components', () => {
    render(<FullControl />);
    
    expect(screen.getByPlaceholderText(/debounced 300ms/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/throttled 500ms/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('debounced input updates value after delay', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullControl />);
    
    const input = screen.getByPlaceholderText(/debounced 300ms/i);
    await user.type(input, 'test');
    
    jest.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(screen.getByText(/value: test/i)).toBeInTheDocument();
    });
  });

  it('throttled input updates value after delay', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullControl />);
    
    const input = screen.getByPlaceholderText(/throttled 500ms/i);
    await user.type(input, 'test');
    
    jest.advanceTimersByTime(500);
    
    await waitFor(() => {
      const valueDisplays = screen.getAllByText(/value: test/i);
      expect(valueDisplays.length).toBeGreaterThan(0);
    });
  });

  it('select updates value when option is selected', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FullControl />);
    
    const select = screen.getByRole('combobox');
    await act(async () => {
      await user.selectOptions(select, 'option1');
    });
    
    expect(select).toHaveValue('option1');
  }, 10000);

  it('checkbox toggles when clicked', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FullControl />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    await act(async () => {
      await user.click(checkbox);
    });
    expect(checkbox).toBeChecked();
  }, 10000);

  it('radio group allows single selection', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FullControl />);
    
    const radios = screen.getAllByRole('radio');
    expect(radios[0]).toBeChecked();
    expect(radios[1]).not.toBeChecked();
    expect(radios[2]).not.toBeChecked();
    
    await act(async () => {
      await user.click(radios[1]);
    });
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
  }, 10000);

  it('interval increments count when started', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FullControl />);
    
    const startButton = screen.getByRole('button', { name: /start interval/i });
    await act(async () => {
      await user.click(startButton);
      jest.advanceTimersByTime(1000);
    });
    
    expect(screen.getByText(/Interval Count: 1/i)).toBeInTheDocument();
  });
});

