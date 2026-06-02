"use client";

import Image from "next/image";
import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";
import { useSyncExternalStore } from "react";

const techPills = ["Full-stack", "PostgreSQL", "Role-based"] as const;

export function HeroShowcase() {
  const isClient = useIsClient();
  const reducedMotion = useReducedMotion();
  const interactive = isClient && !reducedMotion;
  const pointerXValue = useMotionValue(0);
  const pointerYValue = useMotionValue(0);
  const pointerX = useSpring(pointerXValue, { stiffness: 110, damping: 18, mass: 0.8 });
  const pointerY = useSpring(pointerYValue, { stiffness: 110, damping: 18, mass: 0.8 });
  const rotateY = useTransform(pointerX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(pointerY, [-0.5, 0.5], [5, -5]);
  const y = useTransform(pointerY, [-0.5, 0.5], [-4, 6]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!interactive) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const xOffset = (event.clientX - bounds.left) / bounds.width - 0.5;
    const yOffset = (event.clientY - bounds.top) / bounds.height - 0.5;

    pointerXValue.set(xOffset);
    pointerYValue.set(yOffset);
  }

  function resetPointer() {
    pointerXValue.set(0);
    pointerYValue.set(0);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative mx-auto w-full max-w-[42rem]">
        <div className="absolute inset-x-[10%] top-8 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
        <motion.div
          className="relative rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(0,0,0,0.92))] p-3 shadow-[0_28px_90px_rgba(0,0,0,0.46)] sm:p-4"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          style={
            interactive
              ? {
                  rotateX,
                  rotateY,
                  y,
                  transformPerspective: 1400,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
        >
          <div className="rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(2,2,2,0.96))]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/28" />
                  <span className="h-2 w-2 rounded-full bg-white/16" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                </div>
                <span className="truncate font-mono text-[0.62rem] uppercase tracking-[0.24em] text-white/40">
                  comlabreservation.app
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.08] px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live
              </span>
            </div>

            <div className="p-3 sm:p-4">
              <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#020202]">
                <Image
                  src="/projects/comport-dashboard.png"
                  alt="ComPort reservation system dashboard preview"
                  width={1440}
                  height={960}
                  className="h-auto w-full object-cover object-top"
                  priority
                />
              </div>
            </div>

            <div className="border-t border-white/10 px-4 py-4 sm:px-5 sm:py-5">
              <p className="font-display text-[1.15rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.35rem]">
                ComPort Reservation System
              </p>
              <p className="mt-2 max-w-[36rem] text-sm leading-7 text-white/54">
                School reservation platform with role-based access, scheduling, reporting, and a
                clean admin workflow built for real use.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {techPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-white/52"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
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
