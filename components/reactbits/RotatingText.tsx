"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type RotatingTextProps = {
  items: string[];
  className?: string;
  intervalMs?: number;
};

export function RotatingText({
  items,
  className = "",
  intervalMs = 2600,
}: RotatingTextProps) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const longestItemLength = items.reduce(
    (maxLength, item) => Math.max(maxLength, item.length),
    0,
  );

  useEffect(() => {
    if (reducedMotion || items.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(intervalId);
  }, [intervalMs, items.length, reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <span
        className={`relative inline-grid align-middle ${className}`}
        style={{ minWidth: `${Math.max(longestItemLength, 18)}ch` }}
      >
        <span className="invisible">{items[0]}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={items[index]}
            className="absolute inset-0 whitespace-nowrap"
            initial={reducedMotion ? false : { opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10, filter: "blur(8px)" }}
            transition={{ duration: reducedMotion ? 0.01 : 0.38, ease: "easeOut" }}
          >
            {items[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </MotionConfig>
  );
}
