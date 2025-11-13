import { useEffect, useRef, useState } from "react";

/**
 * Throttle any value.
 *
 * @template T
 * @param {T} value
 * @param {number} delay
 * @returns {T}
 */
export function useThrottle(value, delay) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecutedRef = useRef(0);

  useEffect(() => {
    const now = Date.now();
    const remaining = delay - (now - lastExecutedRef.current);

    if (remaining <= 0) {
      setThrottledValue(value);
      lastExecutedRef.current = now;
    } else {
      const id = setTimeout(() => {
        setThrottledValue(value);
        lastExecutedRef.current = Date.now();
      }, remaining);

      return () => clearTimeout(id);
    }
  }, [value, delay]);

  return throttledValue;
}

