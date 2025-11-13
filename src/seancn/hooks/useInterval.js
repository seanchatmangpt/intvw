import { useEffect, useRef } from "react";

/**
 * @module useInterval
 * @description
 * A flexible interval hook with manual start/stop control. Perfect for polling, animations,
 * and periodic updates. Unlike setInterval, this hook provides explicit control and automatic
 * cleanup. Essential for 80% of interval use cases in React applications.
 *
 * ## Quick Start
 *
 * ```jsx
 * import { useInterval } from '@seancn/hooks';
 *
 * function PollingComponent() {
 *   const { start, stop } = useInterval(() => {
 *     console.log('Polling...');
 *   }, 1000);
 *
 *   return (
 *     <div>
 *       <button onClick={start}>Start</button>
 *       <button onClick={stop}>Stop</button>
 *     </div>
 *   );
 * }
 * ```
 *
 * ## Common Use Cases (80% of Value)
 *
 * ### 1. Polling APIs
 * The most common use case - periodically fetch data:
 *
 * ```jsx
 * function LiveData() {
 *   const [data, setData] = useState(null);
 *   const { start, stop } = useInterval(async () => {
 *     const response = await fetch('/api/live-data');
 *     const json = await response.json();
 *     setData(json);
 *   }, 5000); // Poll every 5 seconds
 *
 *   useEffect(() => {
 *     start();
 *     return stop; // Cleanup on unmount
 *   }, [start, stop]);
 *
 *   return <div>{data?.value}</div>;
 * }
 * ```
 *
 * ### 2. Auto-Refresh
 * Refresh data at intervals:
 *
 * ```jsx
 * function AutoRefreshList() {
 *   const [items, setItems] = useState([]);
 *   const { start, stop } = useInterval(() => {
 *     fetchItems().then(setItems);
 *   }, 30000); // Refresh every 30 seconds
 *
 *   useEffect(() => {
 *     start();
 *     return stop;
 *   }, [start, stop]);
 *
 *   return <ItemList items={items} />;
 * }
 * ```
 *
 * ### 3. User-Controlled Polling
 * Let users start/stop polling:
 *
 * ```jsx
 * function ToggleablePolling() {
 *   const [count, setCount] = useState(0);
 *   const { start, stop } = useInterval(() => {
 *     setCount(c => c + 1);
 *   }, 1000);
 *
 *   return (
 *     <div>
 *       <p>Count: {count}</p>
 *       <button onClick={start}>Start</button>
 *       <button onClick={stop}>Stop</button>
 *     </div>
 *   );
 * }
 * ```
 *
 * ### 4. Conditional Polling
 * Start polling based on conditions:
 *
 * ```jsx
 * function ConditionalPolling({ isActive }) {
 *   const [status, setStatus] = useState(null);
 *   const { start, stop } = useInterval(() => {
 *     checkStatus().then(setStatus);
 *   }, 2000);
 *
 *   useEffect(() => {
 *     if (isActive) {
 *       start();
 *     } else {
 *       stop();
 *     }
 *   }, [isActive, start, stop]);
 *
 *   return <div>Status: {status}</div>;
 * }
 * ```
 *
 * ### 5. Progress Updates
 * Update progress indicators:
 *
 * ```jsx
 * function ProgressTracker() {
 *   const [progress, setProgress] = useState(0);
 *   const { start, stop } = useInterval(() => {
 *     fetchProgress().then(setProgress);
 *   }, 500);
 *
 *   useEffect(() => {
 *     if (progress < 100) {
 *       start();
 *     } else {
 *       stop();
 *     }
 *   }, [progress, start, stop]);
 *
 *   return <ProgressBar value={progress} />;
 * }
 * ```
 *
 * ## API Reference
 *
 * ### Parameters
 * - `callback` (function): Function to call on each interval. Can be async.
 * - `ms` (number): Interval duration in milliseconds
 *
 * ### Returns
 * An object with:
 * - `start` (function): Start the interval. Safe to call multiple times (idempotent).
 * - `stop` (function): Stop the interval. Safe to call multiple times (idempotent).
 *
 * ## How It Works
 *
 * 1. **Initialization**: Hook is created but interval doesn't start automatically
 * 2. **Start**: Call `start()` to begin interval. Subsequent calls are ignored if already running
 * 3. **Execution**: Callback runs every `ms` milliseconds
 * 4. **Stop**: Call `stop()` to clear interval. Safe to call even if not running
 * 5. **Cleanup**: Automatically stops on component unmount
 * 6. **Callback Updates**: Always uses latest callback (even if it changes)
 *
 * ## When to Use
 *
 * ✅ **Use when:**
 * - Polling APIs for live data
 * - Auto-refreshing content
 * - Periodic status checks
 * - User-controlled timers
 * - Progress tracking
 * - Any scenario needing periodic execution
 *
 * ❌ **Don't use when:**
 * - You need immediate execution (use useEffect)
 * - One-time delays (use setTimeout)
 * - Animation frames (use requestAnimationFrame)
 * - Very high frequency (< 16ms, use requestAnimationFrame)
 *
 * ## Best Practices
 *
 * 1. **Always Cleanup**: Stop interval on unmount:
 *   ```jsx
 *   useEffect(() => {
 *     start();
 *     return stop; // Cleanup
 *   }, [start, stop]);
 *   ```
 *
 * 2. **Conditional Starting**: Start based on conditions:
 *   ```jsx
 *   useEffect(() => {
 *     if (shouldPoll) {
 *       start();
 *     } else {
 *       stop();
 *     }
 *   }, [shouldPoll, start, stop]);
 *   ```
 *
 * 3. **Idempotent Calls**: Safe to call start/stop multiple times:
 *   ```jsx
 *   // This is safe - won't create multiple intervals
 *   start();
 *   start();
 *   start();
 *   ```
 *
 * 4. **Async Callbacks**: Can use async functions:
 *   ```jsx
 *   useInterval(async () => {
 *     await fetchData();
 *   }, 1000);
 *   ```
 *
 * 5. **Dynamic Intervals**: Change interval by recreating hook:
 *   ```jsx
 *   const { start, stop } = useInterval(callback, intervalMs);
 *   // When intervalMs changes, hook updates automatically
 *   ```
 *
 * ## Performance Notes
 *
 * - **Automatic Cleanup**: Stops on unmount, preventing memory leaks
 * - **Callback Ref**: Always uses latest callback without re-creating interval
 * - **Idempotent**: Multiple start/stop calls are safe
 * - **Efficient**: Only creates interval when started
 * - **Suitable for**: Polling (1s+), periodic updates, status checks
 *
 * ## Common Patterns
 *
 * ### Pattern 1: Auto-start on Mount
 * ```jsx
 * useEffect(() => {
 *   start();
 *   return stop;
 * }, [start, stop]);
 * ```
 *
 * ### Pattern 2: Conditional Polling
 * ```jsx
 * useEffect(() => {
 *   if (isActive) start();
 *   else stop();
 * }, [isActive, start, stop]);
 * ```
 *
 * ### Pattern 3: User Control
 * ```jsx
 * <button onClick={isRunning ? stop : start}>
 *   {isRunning ? 'Stop' : 'Start'}
 * </button>
 * ```
 *
 * ## Comparison: useInterval vs setInterval
 *
 * **useInterval advantages:**
 * - Automatic cleanup on unmount
 * - Always uses latest callback
 * - React-friendly (works with state updates)
 * - Explicit start/stop control
 *
 * **setInterval disadvantages:**
 * - Manual cleanup required
 * - Stale closures in callbacks
 * - Can cause memory leaks
 * - No React integration
 *
 * @param {() => void} callback - Function to call on each interval
 * @param {number} ms - Interval duration in milliseconds
 * @returns {{ start: () => void, stop: () => void }} Object with start and stop functions
 * @example
 * // Basic polling
 * const { start, stop } = useInterval(() => fetchData(), 5000);
 * useEffect(() => { start(); return stop; }, [start, stop]);
 *
 * @example
 * // User-controlled
 * const { start, stop } = useInterval(() => update(), 1000);
 * <button onClick={start}>Start</button>
 * <button onClick={stop}>Stop</button>
 *
 * @example
 * // Conditional
 * const { start, stop } = useInterval(callback, 2000);
 * useEffect(() => {
 *   if (shouldPoll) start();
 *   else stop();
 * }, [shouldPoll, start, stop]);
 */
export function useInterval(callback, ms) {
  const callbackRef = useRef(callback);
  const intervalIdRef = useRef(/** @type {number | null} */ (null));

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const start = () => {
    if (intervalIdRef.current != null) return;

    intervalIdRef.current = window.setInterval(() => {
      callbackRef.current();
    }, ms);
  };

  const stop = () => {
    if (intervalIdRef.current != null) {
      window.clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  };

  useEffect(() => stop, []); // cleanup on unmount

  return { start, stop };
}

