import { renderHook, act } from '@testing-library/react';
import { useInterval } from './useInterval';

describe('useInterval', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('UseInterval_Start', () => {
    it('callback is called repeatedly and interval runs at specified ms', () => {
      const callback = jest.fn();
      const { result } = renderHook(() => useInterval(callback, 100));

      act(() => {
        result.current.start();
      });

      expect(callback).not.toHaveBeenCalled();

      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(callback).toHaveBeenCalledTimes(1);

      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(callback).toHaveBeenCalledTimes(2);

      act(() => {
        jest.advanceTimersByTime(200);
      });
      expect(callback).toHaveBeenCalledTimes(4);
    });
  });

  describe('UseInterval_Stop', () => {
    it('callback stops after stop and interval is cleared', () => {
      const callback = jest.fn();
      const { result } = renderHook(() => useInterval(callback, 100));

      act(() => {
        result.current.start();
      });

      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(callback).toHaveBeenCalledTimes(1);

      act(() => {
        result.current.stop();
      });

      act(() => {
        jest.advanceTimersByTime(200);
      });
      expect(callback).toHaveBeenCalledTimes(1);
    });
  });

  describe('UseInterval_Cleanup', () => {
    it('interval is cleared on unmount and no callback after unmount', () => {
      const callback = jest.fn();
      const { result, unmount } = renderHook(() => useInterval(callback, 100));

      act(() => {
        result.current.start();
      });

      act(() => {
        jest.advanceTimersByTime(50);
      });

      act(() => {
        unmount();
      });

      act(() => {
        jest.advanceTimersByTime(100);
      });

      expect(callback).not.toHaveBeenCalled();
    });
  });

  describe('UseInterval_CallbackUpdate', () => {
    it('latest callback is used and callback ref is updated', () => {
      const callback1 = jest.fn();
      const callback2 = jest.fn();
      const { result, rerender } = renderHook(
        ({ callback }) => useInterval(callback, 100),
        {
          initialProps: { callback: callback1 },
        }
      );

      act(() => {
        result.current.start();
      });

      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(callback1).toHaveBeenCalledTimes(1);
      expect(callback2).not.toHaveBeenCalled();

      rerender({ callback: callback2 });

      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(callback1).toHaveBeenCalledTimes(1);
      expect(callback2).toHaveBeenCalledTimes(1);
    });
  });
});

