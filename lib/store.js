'use client';
import { useSyncExternalStore } from 'react';

// Tiny global store shared by the scroll engine and the UI components.
const isClient = typeof window !== 'undefined';
let state = {
  mobile: isClient ? window.innerWidth < 1024 : false,
  short: isClient ? window.innerHeight < 820 : false,
  menu: false,
  proj: 0,        // project nearest to viewport centre
  skill: -1,      // hovered toolkit item (-1 = none)
  autoSkill: 0,   // toolkit item driven by scroll
  cap: 0,         // active capability card
  step: 0,        // active process step
  tIdx: 0         // active testimonial
};
const SERVER = { ...state, mobile: false, short: false };
const subs = new Set();

export const store = {
  get: () => state,
  set(patch) {
    const next = typeof patch === 'function' ? patch(state) : patch;
    let changed = false;
    for (const k in next) if (state[k] !== next[k]) { changed = true; break; }
    if (!changed) return;
    state = { ...state, ...next };
    subs.forEach((f) => f());
  },
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); }
};

export function useStore(selector) {
  return useSyncExternalStore(store.subscribe, () => selector(state), () => selector(SERVER));
}
