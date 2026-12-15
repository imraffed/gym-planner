/**
 * Local-first persistence (v1: single user, browser localStorage, no accounts/DB).
 * Every lane stores state ONLY through createStore, under its own namespace.
 * OWNED BY THE ORCHESTRATOR.
 */
export type Lane = "gym-builder" | "availability" | "planner" | "load" | "tutorials" | "form-check";

export interface Store<T> {
  get(): T;
  set(next: T | ((prev: T) => T)): void;
  subscribe(listener: () => void): () => void;
}

const memory = new Map<string, string>();
const hasLS = () => typeof window !== "undefined" && typeof window.localStorage !== "undefined";

/** Works in the browser (localStorage) and in node/vitest/SSR (in-memory). */
export function createStore<T>(lane: Lane, key: string, initial: T): Store<T> {
  const k = `gymplanner:${lane}:${key}`;
  const listeners = new Set<() => void>();
  let cache: T | undefined;
  let cachedRaw: string | null | undefined;

  const readRaw = () => (hasLS() ? window.localStorage.getItem(k) : (memory.get(k) ?? null));
  const get = (): T => {
    const raw = readRaw();
    if (raw === cachedRaw && cache !== undefined) return cache; // stable reference for useSyncExternalStore
    cachedRaw = raw;
    try {
      cache = raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      cache = initial;
    }
    return cache as T;
  };
  const set: Store<T>["set"] = (next) => {
    const value = typeof next === "function" ? (next as (p: T) => T)(get()) : next;
    const raw = JSON.stringify(value);
    if (hasLS()) window.localStorage.setItem(k, raw);
    else memory.set(k, raw);
    listeners.forEach((l) => l());
  };
  if (hasLS()) {
    window.addEventListener("storage", (e) => {
      if (e.key === k) listeners.forEach((l) => l());
    });
  }
  return {
    get,
    set,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Test helper: wipe the in-memory backend. */
export function __resetMemoryStores() {
  memory.clear();
}

export const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

export const dayKeyOf = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
