"use client";

import { setMotion, useMotion } from "./useMotion";

export function MotionToggle({ className = "" }: { className?: string }) {
  const on = useMotion();
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setMotion(!on)}
      className={`glass border-line text-paper inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full border px-4 text-sm font-medium transition-colors hover:border-[#6d5f8f] ${className}`}
    >
      <span aria-hidden="true" className={`equalizer ${on ? "is-on" : ""}`}>
        <i />
        <i />
        <i />
      </span>
      Motion {on ? "on" : "off"}
    </button>
  );
}
