"use client";

import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "exclusive-cart";
const EMPTY = [];
let items = EMPTY;
let initialized = false;
const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => items;
const getServerSnapshot = () => EMPTY;

function initialize() {
  if (initialized || typeof window === "undefined") return;

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const storedItems = JSON.parse(saved);
    if (!Array.isArray(storedItems)) {
      throw new TypeError("Saved cart data must be an array.");
    }
    items = storedItems;
  }

  initialized = true;
  emit();
}

function save(nextItems) {
  items = nextItems;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
  emit();
}

function add(item, quantity = 1) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError("Added cart quantity must be a positive integer.");
  }

  initialize();
  const normalizedItem = {
    ...item,
    image: typeof item.image === "string" ? item.image : item.image?.src,
  };
  const found = items.find((current) => current.id === normalizedItem.id);
  save(
    found
      ? items.map((current) =>
          current.id === normalizedItem.id
            ? { ...current, qty: current.qty + quantity }
            : current,
        )
      : [...items, { ...normalizedItem, qty: quantity }],
  );
}

function remove(id) {
  save(items.filter((item) => item.id !== id));
}

function setQuantity(id, quantity) {
  if (!Number.isFinite(quantity) || quantity < 1) {
    throw new RangeError("Cart quantity must be a positive number.");
  }

  const qty = Math.floor(quantity);
  save(items.map((item) => (item.id === id ? { ...item, qty } : item)));
}

export function useCart() {
  const list = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    initialize();
  }, []);

  const count = list.reduce((sum, item) => sum + item.qty, 0);
  return { items: list, count, add, remove, setQuantity };
}
