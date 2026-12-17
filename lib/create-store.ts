import { useSyncExternalStore } from "react";

/**
 * A tiny localStorage-backed store for React.
 * - SSR/hydration safe (server snapshot is always `fallback`)
 * - Cached snapshots, so components only re-render when data really changes
 * - Stays in sync across components and browser tabs
 */
export function createPersistedStore<T>(key: string, fallback: T) {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null | undefined;
  let cachedValue: T = fallback;

  function read(): T {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(key);
    } catch {
      /* storage unavailable (private mode, etc.) */
    }

    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cachedValue = raw ? (JSON.parse(raw) as T) : fallback;
      } catch {
        cachedValue = fallback;
      }
    }
    return cachedValue;
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);

    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function update(updater: (current: T) => T) {
    const next = updater(read());
    const raw = JSON.stringify(next);

    try {
      localStorage.setItem(key, raw);
    } catch {
      /* ignore quota / unavailable storage; keep in-memory value */
    }

    cachedRaw = raw;
    cachedValue = next;
    listeners.forEach((listener) => listener());
  }

  function useStore(): T {
    return useSyncExternalStore(subscribe, read, () => fallback);
  }

  return { useStore, update };
}

const noopSubscribe = () => () => {};

/** `false` on the server and during hydration, `true` afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
