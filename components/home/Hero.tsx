"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LightWord } from "@/components/motion/LightWord";
import { MotionToggle } from "@/components/motion/MotionToggle";
import { useMotion } from "@/components/motion/useMotion";
import { site } from "@/data/site";

export type HeroApp = { slug: string; name: string; kind: string; src: string };

const EDGE_LAYERS = 9;

export function Hero({ apps }: { apps: HeroApp[] }) {
  const [turn, setTurn] = useState(0);
  const motion = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const at = (index: number) => apps[((index % apps.length) + apps.length) % apps.length] as HeroApp;
  const current = at(turn);
  // The face that is turning away keeps its screen until it is out of sight.
  const front = at(turn % 2 === 0 ? turn : turn - 1);
  const back = at(turn % 2 === 0 ? turn - 1 : turn);

  // The device leans toward the pointer, with a little lag so it feels like it has weight.
  useEffect(() => {
    const section = sectionRef.current;
    const device = deviceRef.current;
    if (!section || !device || !motion) return;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      now.x += (target.x - now.x) * 0.09;
      now.y += (target.y - now.y) * 0.09;
      device.style.setProperty("--ry", `${(now.x * 26).toFixed(2)}deg`);
      device.style.setProperty("--rx", `${(now.y * -14).toFixed(2)}deg`);
      const settled = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX / window.innerWidth - 0.5;
      target.y = event.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, [motion]);

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="hero">
      <LightWord word="AARON" />

      <div className="hero-stage">
        <div ref={deviceRef} className="device3d-tilt">
          <button
            type="button"
            className="device3d"
            style={{ "--turn": `${turn * -180}deg` } as React.CSSProperties}
            aria-label={`Showing ${current.name}. Show the next app`}
            onPointerDown={(event) => {
              dragStart.current = event.clientX;
              dragged.current = false;
            }}
            onPointerUp={(event) => {
              const distance = dragStart.current === null ? 0 : event.clientX - dragStart.current;
              dragStart.current = null;
              if (Math.abs(distance) < 36) return;
              dragged.current = true;
              setTurn((value) => value + (distance < 0 ? 1 : -1));
            }}
            onPointerCancel={() => (dragStart.current = null)}
            onClick={() => {
              if (dragged.current) dragged.current = false;
              else setTurn((value) => value + 1);
            }}
          >
            {Array.from({ length: EDGE_LAYERS }, (_, index) => (
              <span
                key={index}
                className="device3d-edge"
                style={{ transform: `translateZ(${(index - (EDGE_LAYERS - 1) / 2) * 1.8}px)` }}
              />
            ))}
            {[front, back].map((app, side) => (
              <span key={side} className={`device3d-face ${side === 1 ? "is-back" : ""}`}>
                <Image src={app.src} alt="" fill sizes="(min-width: 64rem) 24rem, 60vw" loading="eager" draggable={false} />
              </span>
            ))}
          </button>
        </div>
      </div>

      <div className="hero-copy">
        <h1 id="hero-title" className="display text-[clamp(2.25rem,1.35rem+2.25vw,4rem)] min-[60rem]:text-[clamp(1.875rem,3.3vw,3.2rem)]">
          <span className="block">messy problem in.</span> <span className="lit block">working system out.</span>
        </h1>
        <p className="text-soft mt-5 max-w-[44ch] text-lg">
          I&rsquo;m {site.name}. I design and build websites, business systems and Android apps, from the first sketch
          to your live domain.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 xl:gap-3">
          <Link href="/contact?for=project" className="button button-solid button-lg">
            Start a project
          </Link>
          <a href="#work" className="button button-lg">
            See the work
          </a>
        </div>
      </div>

      <div className="hero-card">
        <p aria-live="polite">
          <span className="display block text-2xl">{current.name}</span>
          <span className="text-soft">{current.kind}</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/work/${current.slug}`} className="button">
            Open it
          </Link>
          <button type="button" className="button cursor-pointer" onClick={() => setTurn((value) => value + 1)}>
            Next app
          </button>
        </div>
        <MotionToggle className="mt-5" />
      </div>
    </section>
  );
}
