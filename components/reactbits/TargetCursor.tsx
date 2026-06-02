"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";

export function TargetCursor() {
  const isClient = useIsClient();
  const reducedMotion = useReducedMotion();
  const canUseFinePointer = useFinePointer();
  const xValue = useMotionValue(-100);
  const yValue = useMotionValue(-100);
  const x = useSpring(xValue, { stiffness: 280, damping: 30, mass: 0.4 });
  const y = useSpring(yValue, { stiffness: 280, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (!isClient || reducedMotion || !canUseFinePointer) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      xValue.set(event.clientX);
      yValue.set(event.clientY);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [canUseFinePointer, isClient, reducedMotion, xValue, yValue]);

  if (!isClient || reducedMotion || !canUseFinePointer) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden md:block"
      style={{ x, y }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className="relative h-10 w-10 rounded-full border border-white/22">
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75" />
        </div>
      </div>
    </motion.div>
  );
}

function useIsClient() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

function useFinePointer() {
  return useSyncExternalStore(
    subscribeToPointerQuery,
    getPointerSnapshot,
    getServerSnapshot,
  );
}

function subscribe() {
  return () => {};
}

function subscribeToPointerQuery(callback: () => void) {
  const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getClientSnapshot() {
  return true;
}

function getPointerSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getServerSnapshot() {
  return false;
}
