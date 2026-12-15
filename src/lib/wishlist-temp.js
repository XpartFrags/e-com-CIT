"use client";

import { useEffect, useSyncExternalStore } from "react";

// A tiny shared wishlist. Every component that calls useWishlist() stays in sync,
// so no provider or layout change is needed. It lives in memory only (resets on refresh).
let ids = []; // product ids that are hearted
const listeners = new Set();
const EMPTY = [];
const STORAGE_KEY = "exclusive-wishlist";
let initialized = false;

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

function initialize() {
  if (initialized || typeof window === "undefined") return;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const storedIds = JSON.parse(saved);
    if (!Array.isArray(storedIds)) {
      throw new TypeError("Saved wishlist data must be an array.");
    }
    ids = storedIds;
  }
  initialized = true;
  listeners.forEach((listener) => listener());
}

export function toggleWishlist(id) {
  initialize();
  ids = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event("exclusive-wishlist-change"));
  }
  listeners.forEach((l) => l());
}

export function useWishlist() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    initialize();
  }, []);
  return {
    count: current.length,
    has: (id) => current.includes(id),
    toggle: toggleWishlist,
  };
}