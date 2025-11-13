import { renderHook, waitFor, act } from '@testing-library/react';
import { useThrottle } from './useThrottle';

describe('useThrottle', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('UseThrottle_InitialValue', () => {
    it('returns initial value immediately and value matches input', () => {
      const { result } = renderHook(() => useThrottle('initial', 100));
      expect(result.current).toBe('initial');
    });
  });

  describe('UseThrottle_Throttling', () => {
    it('value updates within delay, rapid changes are throttled, and last value is used after delay', async () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useThrottle(value, delay),
        {
          initialProps: { value: 'initial', delay: 100 },
        }
      );

      expect(result.current).toBe('initial');

      act(() => {
        rerender({ value: 'changed1', delay: 100 });
      });
      expect(result.current).toBe('initial');

      act(() => {
        rerender({ value: 'changed2', delay: 100 });
      });
      expect(result.current).toBe('initial');

      act(() => {
        jest.advanceTimersByTime(100);
      });

      await waitFor(() => {
        expect(result.current).toBe('changed2');
      });

      act(() => {
        rerender({ value: 'changed3', delay: 100 });
        jest.advanceTimersByTime(50);
      });
      expect(result.current).toBe('changed2');

      act(() => {
        jest.advanceTimersByTime(50);
      });

      await waitFor(() => {
        expect(result.current).toBe('changed3');
      });
    });
  });

  describe('UseThrottle_Cleanup', () => {
    it('timeout is cleared on unmount and no updates occur after unmount', () => {
      const { result, unmount } = renderHook(
        ({ value, delay }) => useThrottle(value, delay),
        {
          initialProps: { value: 'initial', delay: 100 },
        }
      );

      expect(result.current).toBe('initial');

      act(() => {
        unmount();
        jest.advanceTimersByTime(100);
      });

      expect(result.current).toBe('initial');
    });
  });
});

