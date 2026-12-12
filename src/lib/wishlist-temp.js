"use client";

import { useSyncExternalStore } from "react";

// A tiny shared wishlist. Every component that calls useWishlist() stays in sync,
// so no provider or layout change is needed. It lives in memory only (resets on refresh).
let ids = []; // product ids that are hearted
const listeners = new Set();
const EMPTY = [];

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return ids;
}

function getServerSnapshot() {
  return EMPTY;
}

export function toggleWishlist(id) {
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  listeners.forEach((l) => l());
}

export function useWishlist() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    count: current.length,
    has: (id) => current.includes(id),
    toggle: toggleWishlist,
  };
}