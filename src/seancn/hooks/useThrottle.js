import { useEffect, useRef, useState } from "react";

/**
 * @module useThrottle
 * @description Limits updates to once per delay period. Use for scroll/resize/mousemove events.
 * @template T
 * @param {T} value - Value to throttle
 * @param {number} delay - Min time between updates in ms (50-100ms typical)
 * @returns {T} Throttled value
 * @example
 * function ScrollIndicator() {
 *   const [scrollY, setScrollY] = useState(0);
 *   const throttled = useThrottle(scrollY, 100);
 *   useEffect(() => {
 *     const handler = () => setScrollY(window.scrollY);
 *     window.addEventListener('scroll', handler);
 *     return () => window.removeEventListener('scroll', handler);
 *   }, []);
 *   return (
 *     <div>
 *       <div>Position: {throttled}px</div>
 *       <div>Progress: {Math.round((throttled / document.body.scrollHeight) * 100)}%</div>
 *     </div>
 *   );
 * }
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

