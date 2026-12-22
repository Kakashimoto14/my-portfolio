"use client";

import { useId, useRef, useState } from "react";

export type TabItem = { label: string; content: React.ReactNode };

/** WAI-ARIA tabs with arrow, Home and End keys. All panels are in the HTML. */
export function Tabs({ label, items }: { label: string; items: TabItem[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: React.KeyboardEvent) {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="fit:min-h-0 fit:flex-1 flex flex-col">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="border-line flex border-b">
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.label}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`-mb-px min-h-11 flex-1 cursor-pointer border-b-2 px-2 font-medium transition-colors ${
                selected ? "border-accent text-paper" : "text-soft hover:text-paper border-transparent"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <div
          key={item.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== active}
          className="fit:min-h-0 fit:overflow-y-auto pt-5 fit:pr-2"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
