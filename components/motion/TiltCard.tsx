"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export function TiltCard({ children, className = "" }: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const glareXValue = useMotionValue(50);
  const glareYValue = useMotionValue(50);

  const rotateX = useSpring(rotateXValue, { stiffness: 140, damping: 20, mass: 0.7 });
  const rotateY = useSpring(rotateYValue, { stiffness: 140, damping: 20, mass: 0.7 });
  const glare = useMotionTemplate`radial-gradient(circle at ${glareXValue}% ${glareYValue}%, rgba(255,255,255,0.08), transparent 34%)`;

  const interactive = useIsClient() && !reducedMotion;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!interactive) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;

    rotateYValue.set((relativeX - 0.5) * 5);
    rotateXValue.set((0.5 - relativeY) * 5);
    glareXValue.set(relativeX * 100);
    glareYValue.set(relativeY * 100);
  }

  function resetTilt() {
    rotateXValue.set(0);
    rotateYValue.set(0);
    glareXValue.set(50);
    glareYValue.set(50);
  }

  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={interactive ? { rotateX, rotateY } : { transform: "none" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={interactive ? { backgroundImage: glare } : { backgroundImage: "none" }}
      />
      <div className="relative h-full [transform:translateZ(0)]">{children}</div>
    </motion.div>
  );
}

function useIsClient() {
  return useSyncExternalStore(
    subscribeToClientReady,
    getClientSnapshot,
    getServerSnapshot,
  );
}

function subscribeToClientReady() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}
