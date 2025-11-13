import { useEffect, useRef } from "react";

/**
 * Interval hook that returns start/stop.
 *
 * @param {() => void} callback
 * @param {number} ms
 * @returns {{ start: () => void, stop: () => void }}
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

