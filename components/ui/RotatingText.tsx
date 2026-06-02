"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

type RotatingTextProps = {
  items: string[];
  className?: string;
  intervalMs?: number;
};

export function RotatingText({
  items,
  className = "",
  intervalMs = 2800,
}: RotatingTextProps) {
  const reducedMotion = useReducedMotion();
  const isMounted = useIsClient();
  const [index, setIndex] = useState(0);
  const longestItem = useMemo(
    () => items.reduce((longest, item) => (item.length > longest.length ? item : longest), items[0] ?? ""),
    [items],
  );
  const shouldRotate = isMounted && !reducedMotion && items.length > 1;
  const currentItem = items[index] ?? "";

  useEffect(() => {
    if (!shouldRotate) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [intervalMs, items.length, shouldRotate]);

  if (!items.length) {
    return null;
  }

  return (
    <MotionConfig reducedMotion="user">
      <span
        className={`relative inline-grid min-h-[1.1em] align-middle ${className}`}
        style={{ minWidth: `${Math.max(longestItem.length, 18)}ch` }}
      >
        <span className="invisible whitespace-nowrap">{longestItem}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentItem}
            className="absolute inset-0 whitespace-nowrap"
            initial={shouldRotate ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldRotate ? { opacity: 0, y: -8 } : undefined}
            transition={{ duration: shouldRotate ? 0.34 : 0, ease: "easeOut" }}
          >
            {currentItem}
          </motion.span>
        </AnimatePresence>
      </span>
    </MotionConfig>
  );
}

function useIsClient() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}
