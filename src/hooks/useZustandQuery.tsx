import { useEffect } from "react";
import { create } from "zustand";
import { API } from "@/config/constants";

interface ApiState {
  cache: Record<string, unknown>;
  loading: Record<string, boolean>;
  errors: Record<string, unknown>;
  fetchEndpoint: (endpoint: string) => Promise<void>;
}

const inflight = new Map<string, Promise<void>>();

export const useApiStore = create<ApiState>((set, get) => ({
  cache: {},
  loading: {},
  errors: {},

  fetchEndpoint: async (endpoint) => {
    if (endpoint in get().cache || inflight.has(endpoint)) {
      return inflight.get(endpoint);
    }

    set((state) => ({
      loading: { ...state.loading, [endpoint]: true },
      errors: { ...state.errors, [endpoint]: null },
    }));

    const request = fetch(`${API}${endpoint}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        set((state) => ({
          cache: { ...state.cache, [endpoint]: data },
          loading: { ...state.loading, [endpoint]: false },
        }));
      })
      .catch((error) => {
        set((state) => ({
          loading: { ...state.loading, [endpoint]: false },
          errors: { ...state.errors, [endpoint]: error },
        }));
      })
      .finally(() => {
        inflight.delete(endpoint);
      });

    inflight.set(endpoint, request);
    return request;
  },
}));

export function useZustandQuery<T>(endpoint: string, skip = false) {
  const data = useApiStore((s) => s.cache[endpoint] as T | undefined);
  const isLoading = useApiStore((s) =>
    skip ? false : (s.loading[endpoint] ?? !(endpoint in s.cache)),
  );
  const error = useApiStore((s) => s.errors[endpoint] ?? null);
  const fetchEndpoint = useApiStore((s) => s.fetchEndpoint);

  useEffect(() => {
    if (!skip) {
      fetchEndpoint(endpoint);
    }
  }, [endpoint, skip, fetchEndpoint]);

  return {
    data,
    isLoading,
    isError: Boolean(error),
    error,
  };
}
