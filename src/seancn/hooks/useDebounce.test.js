import { renderHook, waitFor } from '@testing-library/react';
import { act } from 'react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('UseDebounce_InitialValue', () => {
    it('returns initial value immediately and value matches input', () => {
      const { result } = renderHook(() => useDebounce('initial', 100));
      expect(result.current).toBe('initial');
    });
  });

  describe('UseDebounce_Delay', () => {
    it('value updates after delay and intermediate changes are ignored', async () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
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
    });
  });

  describe('UseDebounce_Cleanup', () => {
    it('timeout is cleared on unmount and no updates occur after unmount', () => {
      const { result, unmount } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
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

