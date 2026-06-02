"use client";

import { useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

type LogoLoopProps = {
  logos: Array<{
    name: string;
    icon: ReactNode;
  }>;
  className?: string;
  direction?: "left" | "right";
  speed?: number;
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  scaleOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
};

export function LogoLoop({
  logos,
  className = "",
  direction = "left",
  speed = 96,
  logoHeight = 48,
  gap = 56,
  hoverSpeed = 0,
  scaleOnHover = true,
  fadeOut = true,
  fadeOutColor = "#000000",
  ariaLabel = "Technology stack",
}: LogoLoopProps) {
  const reducedMotion = useReducedMotion();
  const loopItems = [...logos, ...logos];
  const style = {
    "--logo-loop-duration": `${speed}s`,
    "--logo-loop-gap": `${gap}px`,
    "--logo-loop-height": `${logoHeight}px`,
    "--logo-loop-fade-color": fadeOutColor,
    "--logo-loop-hover-play-state": hoverSpeed === 0 ? "paused" : "running",
  } as CSSProperties;

  if (reducedMotion) {
    return (
      <div className={`logo-loop logo-loop--static ${className}`} style={style}>
        <div className="logo-loop__static-grid" role="list" aria-label={ariaLabel}>
          {logos.map((logo) => (
            <div key={logo.name} className="logo-loop__item" role="listitem">
              <span className="logo-loop__icon" aria-hidden="true">
                {logo.icon}
              </span>
              <span className="logo-loop__label">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`logo-loop ${fadeOut ? "logo-loop--fade" : ""} ${
        direction === "right" ? "logo-loop--reverse" : ""
      } ${scaleOnHover ? "logo-loop--scale" : ""} ${className}`}
      style={style}
    >
      <div className="logo-loop__viewport" role="list" aria-label={ariaLabel}>
        <div className="logo-loop__track">
          {loopItems.map((logo, index) => (
            <div key={`${logo.name}-${index}`} className="logo-loop__item" role="listitem">
              <span className="logo-loop__icon" aria-hidden="true">
                {logo.icon}
              </span>
              <span className="logo-loop__label">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
