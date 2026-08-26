/**
 * Minimal localStorage-backed external store, read via useSyncExternalStore.
 *
 * Reading persisted state through useSyncExternalStore (instead of
 * useState + a hydration useEffect) avoids the "setState directly in an
 * effect" anti-pattern and keeps server/client snapshots consistent.
 */
export function createLocalStore<T>(key: string, fallback: T) {
  let cached: T = fallback;
  let hydrated = false;
  const listeners = new Set<() => void>();

  function read(): T {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  function getSnapshot(): T {
    if (!hydrated) {
      cached = read();
      hydrated = true;
    }
    return cached;
  }

  function getServerSnapshot(): T {
    return fallback;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function set(value: T): void {
    cached = value;
    hydrated = true;
    try {
      if (value === undefined || value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* localStorage unavailable */
    }
    listeners.forEach((listener) => listener());
  }

  return { getSnapshot, getServerSnapshot, subscribe, set };
}
