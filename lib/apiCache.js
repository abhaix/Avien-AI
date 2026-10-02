import { useState, useEffect, useRef } from "react";

// Global in-memory cache and inflight request deduplication map
const cache = new Map();
const inflightRequests = new Map();

const DEFAULT_TTL = 3 * 60 * 1000; // 3 minutes

/**
 * Fetch with in-memory caching and request deduplication
 */
export async function fetchWithCache(url, options = {}, ttl = DEFAULT_TTL) {
  const method = (options.method || "GET").toUpperCase();

  // Only cache GET requests
  if (method !== "GET") {
    // If mutating, clear cache for this endpoint or related endpoints
    invalidateCache(url);
    const res = await fetch(url, options);
    return res;
  }

  const cacheKey = url;
  const now = Date.now();
  const cached = cache.get(cacheKey);

  // Return cached data if fresh
  if (cached && now - cached.timestamp < (options.ttl || ttl)) {
    return cached.data;
  }

  // Deduplicate inflight requests: if a request for this url is already pending, reuse it
  if (inflightRequests.has(cacheKey)) {
    return inflightRequests.get(cacheKey);
  }

  const requestPromise = (async () => {
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      cache.set(cacheKey, { data, timestamp: Date.now() });
      return data;
    } finally {
      inflightRequests.delete(cacheKey);
    }
  })();

  inflightRequests.set(cacheKey, requestPromise);
  return requestPromise;
}

/**
 * Invalidate cache by exact URL or prefix pattern
 */
export function invalidateCache(pattern) {
  if (!pattern) {
    cache.clear();
    return;
  }
  for (const key of cache.keys()) {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  }
}

/**
 * React hook for cached API data with instant load & background revalidation (SWR pattern)
 */
export function useCachedApi(url, options = {}) {
  const { ttl = DEFAULT_TTL, enabled = true } = options;
  const initialCache = typeof window !== "undefined" && url ? cache.get(url) : null;
  const isFresh = initialCache && Date.now() - initialCache.timestamp < ttl;

  const [data, setData] = useState(isFresh ? initialCache.data : null);
  const [loading, setLoading] = useState(enabled && !isFresh);
  const [error, setError] = useState(null);

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadData = async (forceFresh = false) => {
    if (!url || !enabled) return;

    if (forceFresh) {
      invalidateCache(url);
    }

    const currentCached = cache.get(url);
    if (!forceFresh && currentCached && Date.now() - currentCached.timestamp < ttl) {
      if (mountedRef.current) {
        setData(currentCached.data);
        setLoading(false);
      }
      return currentCached.data;
    }

    try {
      if (!currentCached) {
        if (mountedRef.current) setLoading(true);
      }
      const result = await fetchWithCache(url, {}, ttl);
      if (mountedRef.current) {
        setData(result);
        setError(null);
        setLoading(false);
      }
      return result;
    } catch (err) {
      if (mountedRef.current) {
        setError(err);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadData();
  }, [url, enabled]);

  const mutate = (newData) => {
    cache.set(url, { data: newData, timestamp: Date.now() });
    setData(newData);
  };

  return { data, loading, error, revalidate: () => loadData(true), mutate };
}
