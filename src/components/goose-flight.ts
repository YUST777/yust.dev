import { useSyncExternalStore } from "react";

export const DISPLAY_SIZE = 84;

/** Where a free goose starts. Without a position it starts mid-screen. */
export type Flight = {
  x?: number;
  y?: number;
};

// There is one goose: it is either on its perch or flying free.
let flight: Flight | null = null;
let perch: HTMLElement | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setFlight(next: Flight | null) {
  flight = next;
  listeners.forEach((listener) => listener());
}

export function useFlight() {
  return useSyncExternalStore(
    subscribe,
    () => flight,
    () => null,
  );
}

export function setPerch(element: HTMLElement | null) {
  perch = element;
}

export function getPerchRect() {
  return perch?.isConnected ? perch.getBoundingClientRect() : null;
}

export function releaseGoose() {
  const rect = getPerchRect();
  setFlight(rect ? { x: rect.left, y: rect.top } : {});
}

export function landGoose() {
  setFlight(null);
}
