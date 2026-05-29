"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";

type MagnetProps = {
  children: ReactNode;
  className?: string;
  padding?: number;
  magnetStrength?: number;
  disabled?: boolean;
};

export function Magnet({
  children,
  className = "",
  padding = 42,
  magnetStrength = 0.24,
  disabled = false,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = event.clientX - centerX;
    const distanceY = event.clientY - centerY;

    if (Math.abs(distanceX) > rect.width / 2 + padding || Math.abs(distanceY) > rect.height / 2 + padding) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    setOffset({
      x: distanceX * magnetStrength,
      y: distanceY * magnetStrength,
    });
  }

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {children}
    </div>
  );
}
