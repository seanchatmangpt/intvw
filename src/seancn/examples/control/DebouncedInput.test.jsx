import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DebouncedInput } from './DebouncedInput';

describe('DebouncedInput', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders input and debounced value display', () => {
    render(<DebouncedInput />);
    
    const input = screen.getByPlaceholderText(/type to search/i);
    expect(input).toBeInTheDocument();
    expect(screen.getByText(/debounced value:/i)).toBeInTheDocument();
  });

  it('updates debounced value after delay when typing', async () => {
    const user = userEvent.setup({ delay: null });
    render(<DebouncedInput />);
    
    const input = screen.getByPlaceholderText(/type to search/i);
    await act(async () => {
      await user.type(input, 'test');
    });
    
    expect(screen.getByText(/Debounced value:/i)).toBeInTheDocument();
    
    await act(async () => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByText(/debounced value: test/i)).toBeInTheDocument();
    });
  });
});

