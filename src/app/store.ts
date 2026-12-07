import { useSyncExternalStore } from 'react';

/** Completed lesson ids. Nothing else is stored: no names, no answers, no analytics. */
const KEY = 'ym.progress.v1';
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    cache = Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, 20) : [];
  } catch {
    cache = [];
  }
  return cache!;
}
function write(next: string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((f) => f());
}

export const markDone = (id: string) => {
  if (!read().includes(id)) write([...read(), id]);
};
export const resetProgress = () => write([]);

export function useProgress(): string[] {
  return useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    read,
    read,
  );
}
