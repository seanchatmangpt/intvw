import { useEffect, useState } from "react";

/**
 * @module useDebounce
 * @description Delays value updates until unchanged for delay period. Use for search/validation.
 * @template T
 * @param {T} value - Value to debounce
 * @param {number} delay - Delay in ms (300-500ms typical)
 * @returns {T} Debounced value
 * @example
 * function SearchBox() {
 *   const [query, setQuery] = useState('');
 *   const [results, setResults] = useState([]);
 *   const debounced = useDebounce(query, 300);
 *   useEffect(() => {
 *     if (debounced) performSearch(debounced).then(setResults);
 *   }, [debounced]);
 *   return (
 *     <div>
 *       <input value={query} onChange={(e) => setQuery(e.target.value)} />
 *       {results.map(r => <div key={r.id}>{r.name}</div>)}
 *     </div>
 *   );
 * }
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debouncedValue;
}

