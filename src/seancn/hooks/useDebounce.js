import { useEffect, useState } from "react";

/**
 * @module useDebounce
 * @description Delays value updates until unchanged for delay period. Use for search/validation.
 * @template T
 * @param {T} value - Value to debounce
 * @param {number} delay - Delay in ms (300-500ms typical)
 * @returns {T} Debounced value
 * @example
 * const debounced = useDebounce(query, 300);
 * useEffect(() => search(debounced), [debounced]);
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debouncedValue;
}

