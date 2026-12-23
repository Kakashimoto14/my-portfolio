"use client";

import { useSyncExternalStore } from "react";

const KEY = "motion";
const listeners = new Set<() => void>();

function reducedQuery(): MediaQueryList {
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

function read(): boolean {
  return document.documentElement.dataset.motion !== "off" && !reducedQuery().matches;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const query = reducedQuery();
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

/** True when motion is allowed by both the visitor's system and the switch on the page. */
export function useMotion(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

export function setMotion(on: boolean): void {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked. The choice still applies to this visit.
  }
  for (const listener of listeners) listener();
}

/** Runs before first paint, so a saved "off" never flashes motion. */
export const motionScript = `try{if(localStorage.getItem("${KEY}")==="off")document.documentElement.dataset.motion="off"}catch(e){}`;
