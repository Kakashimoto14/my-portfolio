"use client";

import { motion, useReducedMotion } from "framer-motion";

type FloatingLinesProps = {
  className?: string;
};

const lineRows = [
  { top: "14%", width: "24%", left: "6%", delay: 0 },
  { top: "26%", width: "18%", left: "72%", delay: 0.8 },
  { top: "44%", width: "26%", left: "14%", delay: 1.4 },
  { top: "62%", width: "20%", left: "66%", delay: 1.9 },
  { top: "78%", width: "16%", left: "20%", delay: 2.4 },
] as const;

export function FloatingLines({ className = "" }: FloatingLinesProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {lineRows.map((line) => (
        <motion.span
          key={`${line.top}-${line.left}`}
          className="absolute h-px bg-gradient-to-r from-transparent via-white/26 to-transparent"
          style={{ top: line.top, left: line.left, width: line.width }}
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: [0.28, 0.72, 0.28],
                  scaleX: [1, 1.08, 1],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 6.5,
                  ease: "easeInOut",
                  repeat: Number.POSITIVE_INFINITY,
                  delay: line.delay,
                }
          }
        />
      ))}
    </div>
  );
}
