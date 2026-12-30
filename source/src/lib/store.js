import { useSyncExternalStore } from "react";

/** One small value shared by React components and the 3D scripts. */
export function createStore(value) {
  const first = value, readers = new Set();
  const store = {
    get: () => value,
    set: (next) => { value = next; readers.forEach((f) => f()); },
    subscribe: (f) => { readers.add(f); return () => readers.delete(f); },
    use: () => useSyncExternalStore(store.subscribe, store.get, () => first),
  };
  return store;
}
