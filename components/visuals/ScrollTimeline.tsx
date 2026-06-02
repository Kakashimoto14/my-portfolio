"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/process";

export function ScrollTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.35"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.6,
  });

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl">
      <div className="absolute left-2 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
      <motion.div
        aria-hidden="true"
        className="absolute left-2 top-0 h-full w-px origin-top bg-gradient-to-b from-white via-white/70 to-transparent md:left-1/2 md:-translate-x-1/2"
        style={{ scaleY: lineScale }}
      />

      <div className="space-y-5">
        {processSteps.map((step, index) => {
          const alignRight = index % 2 === 1;

          return (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
              className={`relative grid gap-4 md:grid-cols-2 ${
                alignRight ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="hidden md:block" />
              <div className="relative pl-10 md:pl-0">
                <span className="absolute left-0 top-1 font-mono text-xs uppercase tracking-[0.24em] text-white/36 md:left-1/2 md:-translate-x-1/2">
                  0{index + 1}
                </span>
                <div className="border-b border-white/10 pb-4 md:max-w-[26rem]">
                  <p className="text-lg font-medium tracking-[-0.02em] text-white">{step}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
