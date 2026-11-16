import { useEffect, useState, useRef } from "react";

/**
 * @module useFetch
 * @description Fetches JSON data with loading/error states. Auto-cancels on unmount/url change.
 * @template T
 * @param {string | null} url - URL to fetch (null skips fetch)
 * @param {any[]} [deps=[]] - Dependencies that trigger refetch
 * @returns {{ data: T | null, loading: boolean, error: Error | null }}
 * @example
 * function UserProfile({ userId }) {
 *   const { data, loading, error } = useFetch(
 *     userId ? `/api/users/${userId}` : null
 *   );
 *   if (!userId) return <div>Select a user</div>;
 *   if (loading) return <div>Loading...</div>;
 *   if (error) return <div>Error: {error.message}</div>;
 *   if (!data) return null;
 *   return (
 *     <div>
 *       <h1>{data.name}</h1>
 *       <p>{data.email}</p>
 *     </div>
 *   );
 * }
 */
export function useFetch(url, deps = []) {
  const [data, setData] = useState(/** @type {T | null} */ (null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(/** @type {Error | null} */ (null));
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!url) return;

    cancelledRef.current = false;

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

        if (!cancelledRef.current) {
          setData(json);
        }
      } catch (err) {
        if (!cancelledRef.current) {
          setError(/** @type {Error} */ (err));
        }
      } finally {
        if (!cancelledRef.current) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      cancelledRef.current = true;
    };
  }, [url, ...deps]);

  return { data, loading, error };
}

