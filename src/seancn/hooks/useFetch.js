import { useEffect, useState } from "react";

/**
 * @template T
 * @typedef {Object} UseFetchResult
 * @property {T | null} data
 * @property {boolean} loading
 * @property {Error | null} error
 */

/**
 * Basic fetch hook.
 *
 * @template T
 * @param {string | null} url
 * @param {any[]} [deps=[]]
 * @returns {UseFetchResult<T>}
 */
export function useFetch(url, deps = []) {
  const [data, setData] = useState(/** @type {T | null} */ (null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(/** @type {Error | null} */ (null));

  useEffect(() => {
    if (!url) return;

    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("Request failed with status " + res.status);
        }

        /** @type {T} */
        const json = await res.json();

        if (!cancelled) {
          setData(json);
        }
      } catch (err) {
        if (!cancelled) {
          setError(/** @type {Error} */ (err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [url, ...deps]);

  return { data, loading, error };
}

