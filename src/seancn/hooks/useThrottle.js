import { useEffect, useRef, useState } from "react";

/**
 * @module useThrottle
 * @description
 * Throttles a value, limiting updates to at most once per delay period. Unlike debounce,
 * throttle ensures updates happen at regular intervals. Essential for scroll handlers,
 * resize events, and mouse movement where you need regular updates but want to limit
 * frequency. Perfect for 80% of throttling use cases.
 *
 * ## Quick Start
 *
 * ```jsx
 * import { useThrottle } from '@seancn/hooks';
 *
 * function ScrollPosition() {
 *   const [scrollY, setScrollY] = useState(0);
 *   const throttledScroll = useThrottle(scrollY, 100);
 *
 *   useEffect(() => {
 *     const handleScroll = () => setScrollY(window.scrollY);
 *     window.addEventListener('scroll', handleScroll);
 *     return () => window.removeEventListener('scroll', handleScroll);
 *   }, []);
 *
 *   // throttledScroll updates at most once per 100ms
 *   return <div>Scroll: {throttledScroll}</div>;
 * }
 * ```
 *
 * ## Common Use Cases (80% of Value)
 *
 * ### 1. Scroll Event Optimization
 * The most common use case - limit scroll handler frequency:
 *
 * ```jsx
 * function ScrollIndicator() {
 *   const [scrollY, setScrollY] = useState(0);
 *   const throttledY = useThrottle(scrollY, 100);
 *
 *   useEffect(() => {
 *     const handleScroll = () => {
 *       setScrollY(window.scrollY);
 *     };
 *     window.addEventListener('scroll', handleScroll);
 *     return () => window.removeEventListener('scroll', handleScroll);
 *   }, []);
 *
 *   // Updates at most every 100ms, even if scroll fires more frequently
 *   return <div>Position: {throttledY}px</div>;
 * }
 * ```
 *
 * ### 2. Resize Handler
 * Throttle window resize events:
 *
 * ```jsx
 * function ResponsiveComponent() {
 *   const [width, setWidth] = useState(window.innerWidth);
 *   const throttledWidth = useThrottle(width, 250);
 *
 *   useEffect(() => {
 *     const handleResize = () => setWidth(window.innerWidth);
 *     window.addEventListener('resize', handleResize);
 *     return () => window.removeEventListener('resize', handleResize);
 *   }, []);
 *
 *   // Recalculate layout at most every 250ms
 *   useEffect(() => {
 *     updateLayout(throttledWidth);
 *   }, [throttledWidth]);
 *
 *   return <div>Width: {throttledWidth}px</div>;
 * }
 * ```
 *
 * ### 3. Mouse Movement Tracking
 * Track mouse position with throttling:
 *
 * ```jsx
 * function MouseTracker() {
 *   const [mouseX, setMouseX] = useState(0);
 *   const [mouseY, setMouseY] = useState(0);
 *   const throttledX = useThrottle(mouseX, 50);
 *   const throttledY = useThrottle(mouseY, 50);
 *
 *   useEffect(() => {
 *     const handleMove = (e) => {
 *       setMouseX(e.clientX);
 *       setMouseY(e.clientY);
 *     };
 *     window.addEventListener('mousemove', handleMove);
 *     return () => window.removeEventListener('mousemove', handleMove);
 *   }, []);
 *
 *   // Updates at most every 50ms for smooth but performant tracking
 *   return <div>Mouse: ({throttledX}, {throttledY})</div>;
 * }
 * ```
 *
 * ### 4. Input with Regular Updates
 * Throttle input while maintaining regular updates:
 *
 * ```jsx
 * function ThrottledInput() {
 *   const [input, setInput] = useState('');
 *   const throttledInput = useThrottle(input, 300);
 *
 *   useEffect(() => {
 *     // Updates every 300ms while user types
 *     performSearch(throttledInput);
 *   }, [throttledInput]);
 *
 *   return (
 *     <input
 *       value={input}
 *       onChange={(e) => setInput(e.target.value)}
 *     />
 *   );
 * }
 * ```
 *
 * ### 5. Performance Monitoring
 * Throttle performance metrics collection:
 *
 * ```jsx
 * function PerformanceMonitor() {
 *   const [fps, setFps] = useState(0);
 *   const throttledFps = useThrottle(fps, 1000);
 *
 *   useEffect(() => {
 *     let frameCount = 0;
 *     const interval = setInterval(() => {
 *       setFps(frameCount);
 *       frameCount = 0;
 *     }, 1000);
 *
 *     const countFrame = () => {
 *       frameCount++;
 *       requestAnimationFrame(countFrame);
 *     };
 *     countFrame();
 *
 *     return () => clearInterval(interval);
 *   }, []);
 *
 *   // Display updates at most once per second
 *   return <div>FPS: {throttledFps}</div>;
 * }
 * ```
 *
 * ## API Reference
 *
 * ### Parameters
 * - `value` (T): The value to throttle. Can be any type (number, string, object, etc.)
 * - `delay` (number): Minimum time in milliseconds between updates
 *
 * ### Returns
 * - `throttledValue` (T): The throttled value. Updates at most once per delay period.
 *
 * ## How It Works
 *
 * 1. **Initial Render**: Returns the initial value immediately
 * 2. **First Update**: If enough time has passed since last update, updates immediately
 * 3. **Subsequent Updates**: If within delay period, schedules update for remaining time
 * 4. **Regular Intervals**: Ensures updates happen at regular intervals (unlike debounce)
 * 5. **Cleanup**: Automatically clears timers on unmount
 *
 * ## When to Use
 *
 * ✅ **Use when:**
 * - Handling scroll events (position tracking, parallax)
 * - Handling resize events (responsive layouts)
 * - Tracking mouse movement (cursors, tooltips)
 * - You need regular updates at limited frequency
 * - Performance optimization for high-frequency events
 *
 * ❌ **Don't use when:**
 * - You need to wait for pause (use debounce instead)
 * - Updates should be immediate (use value directly)
 * - Working with form inputs that need instant feedback
 * - Delay would create poor UX
 *
 * ## Best Practices
 *
 * 1. **Choose Appropriate Delay**:
 *   - Scroll: 50-100ms (balance smoothness and performance)
 *   - Resize: 100-250ms (layout calculations are expensive)
 *   - Mouse: 50-100ms (smooth tracking)
 *   - Input: 200-500ms (if you want regular updates, not pause-based)
 *
 * 2. **Combine with Event Listeners**: Use with native events:
 *   ```jsx
 *   useEffect(() => {
 *     const handler = () => setValue(computeValue());
 *     window.addEventListener('scroll', handler);
 *     return () => window.removeEventListener('scroll', handler);
 *   }, []);
 *   const throttled = useThrottle(value, 100);
 *   ```
 *
 * 3. **Side Effects**: Use throttled value in effects:
 *   ```jsx
 *   const throttled = useThrottle(value, 100);
 *   useEffect(() => {
 *     // Expensive operation here
 *     performExpensiveOperation(throttled);
 *   }, [throttled]);
 *   ```
 *
 * 4. **Type Safety**: Works with any type:
 *   ```jsx
 *   const throttledNumber = useThrottle(scrollY, 100);
 *   const throttledString = useThrottle(searchTerm, 300);
 *   ```
 *
 * ## Performance Notes
 *
 * - **Memory Efficient**: Automatically cleans up timers
 * - **No Leaks**: Handles unmount gracefully
 * - **Optimized**: Uses refs to track timing efficiently
 * - **Suitable for**: High-frequency events (scroll, resize, mousemove)
 *
 * ## Comparison: Throttle vs Debounce
 *
 * **Throttle** (this hook):
 * - Updates at regular intervals
 * - First update happens immediately (if enough time passed)
 * - Best for: scroll, resize, mouse movement
 * - Guarantees updates happen periodically
 *
 * **Debounce** (useDebounce):
 * - Waits for pause before updating
 * - Updates only after delay with no changes
 * - Best for: search, validation, API calls
 * - No updates during rapid changes
 *
 * ### Visual Comparison
 *
 * ```
 * Events:     |--|--|--|--|--|--|--|--|
 * Debounce:   |------------------------| (waits for pause)
 * Throttle:   |--|  |--|  |--|  |--|   (regular intervals)
 * ```
 *
 * ## Common Patterns
 *
 * ### Pattern 1: Scroll Tracking
 * ```jsx
 * const [scrollY, setScrollY] = useState(0);
 * const throttled = useThrottle(scrollY, 100);
 * useEffect(() => {
 *   const handler = () => setScrollY(window.scrollY);
 *   window.addEventListener('scroll', handler);
 *   return () => window.removeEventListener('scroll', handler);
 * }, []);
 * ```
 *
 * ### Pattern 2: Resize Handling
 * ```jsx
 * const [size, setSize] = useState({ w: 0, h: 0 });
 * const throttled = useThrottle(size, 250);
 * useEffect(() => {
 *   const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight });
 *   window.addEventListener('resize', handler);
 *   return () => window.removeEventListener('resize', handler);
 * }, []);
 * ```
 *
 * ### Pattern 3: Multiple Values
 * ```jsx
 * const throttledX = useThrottle(mouseX, 50);
 * const throttledY = useThrottle(mouseY, 50);
 * // Throttle each independently
 * ```
 *
 * @template T
 * @param {T} value - The value to throttle
 * @param {number} delay - Minimum time in milliseconds between updates
 * @returns {T} The throttled value
 * @example
 * // Scroll tracking
 * const [scrollY, setScrollY] = useState(0);
 * const throttled = useThrottle(scrollY, 100);
 * useEffect(() => {
 *   window.addEventListener('scroll', () => setScrollY(window.scrollY));
 * }, []);
 *
 * @example
 * // Resize handling
 * const [width, setWidth] = useState(window.innerWidth);
 * const throttled = useThrottle(width, 250);
 * useEffect(() => {
 *   window.addEventListener('resize', () => setWidth(window.innerWidth));
 * }, []);
 *
 * @example
 * // Mouse tracking
 * const [pos, setPos] = useState({ x: 0, y: 0 });
 * const throttled = useThrottle(pos, 50);
 * useEffect(() => {
 *   window.addEventListener('mousemove', (e) => setPos({ x: e.clientX, y: e.clientY }));
 * }, []);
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

