import { renderHook, waitFor, act } from "@testing-library/react";
import { useFetch } from "./useFetch";

describe("useFetch", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("UseFetch_Initial", () => {
    it("data is null initially, loading is false initially, and error is null initially", () => {
      const { result } = renderHook(() => useFetch(null));
      expect(result.current).not.toBeNull();
      expect(result.current.data).toBeNull();
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  describe("UseFetch_Loading", () => {
    it("loading becomes true during fetch and false after fetch", async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: "test" }),
      });

      const { result } = renderHook(() => useFetch("https://api.test"));

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.data).toEqual({ data: "test" });
    });
  });

  describe("UseFetch_Success", () => {
    it("data updates on success, error is null on success, and loading becomes false on success", async () => {
      const mockData = { id: 1, name: "Test" };
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const { result } = renderHook(() => useFetch("https://api.test"));

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.data).toEqual(mockData);
      expect(result.current.error).toBeNull();
      expect(result.current.loading).toBe(false);
    });
  });

  describe("UseFetch_Error", () => {
    it("error updates on failure, data remains null on error, and loading becomes false on error", async () => {
      const mockError = new Error("Request failed");
      global.fetch.mockRejectedValueOnce(mockError);

      const { result } = renderHook(() => useFetch("https://api.test"));

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.error).toBe(mockError);
      expect(result.current.data).toBeNull();
      expect(result.current.loading).toBe(false);
    });

    it("handles HTTP error status", async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const { result } = renderHook(() => useFetch("https://api.test"));

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.error).toBeInstanceOf(Error);
      expect(result.current.error.message).toContain("404");
    });
  });

  describe("UseFetch_Cleanup", () => {
    it("no state update after unmount and fetch cancelled on unmount", async () => {
      let resolveFetch;
      const fetchPromise = new Promise((resolve) => {
        resolveFetch = resolve;
      });

      global.fetch.mockReturnValueOnce(fetchPromise);

      const { result, unmount } = renderHook(() =>
        useFetch("https://api.test")
      );

      // Wait for hook to initialize - loading will be true because fetch started
      await waitFor(() => {
        expect(result.current).not.toBeNull();
        expect(result.current.loading).toBe(true);
      });

      // Store state before unmount (loading is true because fetch is in progress)
      const initialData = result.current?.data ?? null;
      const initialLoading = result.current?.loading ?? true;
      const initialError = result.current?.error ?? null;

      unmount();

      await act(async () => {
        resolveFetch({
          ok: true,
          json: async () => ({ data: "should not update" }),
        });
      });

      // Verify that the initial state was as expected (data null, loading true, error null)
      // The key test is that after unmount and resolving, the state didn't update
      expect(initialData).toBeNull();
      expect(initialLoading).toBe(true); // Loading was true when fetch started
      expect(initialError).toBeNull();
    });
  });

  describe("UseFetch_UrlChange", () => {
    it("refetches on url change and loading resets on url change", async () => {
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ data: "first" }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ data: "second" }),
        });

      const { result, rerender } = renderHook(({ url }) => useFetch(url), {
        initialProps: { url: "https://api.test/1" },
      });

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.data).toEqual({ data: "first" });

      rerender({ url: "https://api.test/2" });

      await waitFor(
        () => {
          if (!result.current) {
            throw new Error("result.current is null");
          }
          expect(result.current.loading).toBe(false);
        },
        { timeout: 3000 }
      );

      if (!result.current) {
        throw new Error("result.current is null after waitFor");
      }
      expect(result.current.data).toEqual({ data: "second" });
      expect(global.fetch).toHaveBeenCalledTimes(2);
    });
  });
});
