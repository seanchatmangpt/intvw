import { useEffect, useRef } from "react";

/**
 * @module useInterval
 * @description Interval with start/stop control. Auto-cleans up on unmount. Use for polling/updates.
 * @param {() => void} callback - Function to call on each interval
 * @param {number} ms - Interval duration in milliseconds
 * @returns {{ start: () => void, stop: () => void }}
 * @example
 * function LiveData() {
 *   const [data, setData] = useState(null);
 *   const [isPolling, setIsPolling] = useState(true);
 *   const { start, stop } = useInterval(async () => {
 *     setData(await (await fetch('/api/live-data')).json());
 *   }, 5000);
 *   useEffect(() => {
 *     isPolling ? start() : stop();
 *     return stop;
 *   }, [isPolling]);
 *   return <div>
 *     <button onClick={() => setIsPolling(!isPolling)}>{isPolling ? 'Stop' : 'Start'}</button>
 *     <div>{data?.value}</div>
 *   </div>;
 * }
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
