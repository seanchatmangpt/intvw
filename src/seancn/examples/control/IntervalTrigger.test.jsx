import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntervalTrigger } from './IntervalTrigger';

describe('IntervalTrigger', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('renders count display and control buttons', () => {
    render(<IntervalTrigger />);
    
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /stop/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument();
  });

  it('increments count when interval is started', async () => {
    const user = userEvent.setup({ delay: null });
    render(<IntervalTrigger />);
    
    const startButton = screen.getByRole('button', { name: /start/i });
    await act(async () => {
      await user.click(startButton);
    });
    
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
    
    await act(async () => {
      jest.advanceTimersByTime(1000);
    });
    
    expect(screen.getByText(/count: 2/i)).toBeInTheDocument();
  });

  it('stops incrementing when stop button is clicked', async () => {
    const user = userEvent.setup({ delay: null });
    render(<IntervalTrigger />);
    
    const startButton = screen.getByRole('button', { name: /start/i });
    const stopButton = screen.getByRole('button', { name: /stop/i });
    
    await act(async () => {
      await user.click(startButton);
      jest.advanceTimersByTime(1000);
    });
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
    
    await act(async () => {
      await user.click(stopButton);
      jest.advanceTimersByTime(2000);
    });
    
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
  });

  it('resets count to zero when reset button is clicked', async () => {
    const user = userEvent.setup({ delay: null });
    render(<IntervalTrigger />);
    
    const startButton = screen.getByRole('button', { name: /start/i });
    const resetButton = screen.getByRole('button', { name: /reset/i });
    
    await act(async () => {
      await user.click(startButton);
      jest.advanceTimersByTime(2000);
    });
    expect(screen.getByText(/count: 2/i)).toBeInTheDocument();
    
    await act(async () => {
      await user.click(resetButton);
    });
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  });
});

