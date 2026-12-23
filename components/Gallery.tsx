"use client";

import { useState } from "react";
import type { Screen } from "@/data/projects";
import { Device, Ghost } from "./Stage";

export function Gallery({ name, screens }: { name: string; screens: Screen[] }) {
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  if (!screen) return null;

  return (
    <div className="fit:min-h-0 flex flex-col gap-3">
      <a
        href={screen.src}
        target="_blank"
        rel="noreferrer"
        className={`stage fit:aspect-auto fit:min-h-0 fit:flex-1 block ${
          screen.device === "phone" ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3]"
        }`}
      >
        <Ghost name={name} />
        <div key={screen.src} className="stage-scene enter">
          <Device screen={screen} eager />
        </div>
        <span className="sr-only">Open full size image in a new tab</span>
      </a>

      {screens.length > 1 && (
        <div role="group" aria-label="Screens" className="flex flex-wrap gap-2">
          {screens.map((item, itemIndex) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={`min-h-11 cursor-pointer rounded-lg border px-4 transition-colors ${
                itemIndex === index
                  ? "border-accent bg-raised text-paper"
                  : "border-line text-soft hover:border-edge hover:text-paper"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
