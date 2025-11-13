import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThrottledInput } from './ThrottledInput';

describe('ThrottledInput', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders input and throttled value display', () => {
    render(<ThrottledInput />);
    
    const input = screen.getByPlaceholderText(/type to search/i);
    expect(input).toBeInTheDocument();
    expect(screen.getByText(/throttled value:/i)).toBeInTheDocument();
  });

  it('updates throttled value after delay when typing', async () => {
    const user = userEvent.setup({ delay: null });
    render(<ThrottledInput />);
    
    const input = screen.getByPlaceholderText(/type to search/i);
    await act(async () => {
      await user.type(input, 'test');
      jest.advanceTimersByTime(500);
    });
    
    await waitFor(() => {
      expect(screen.getByText(/throttled value: test/i)).toBeInTheDocument();
    });
  });
});

