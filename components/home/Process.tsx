"use client";

import { useEffect, useRef, useState } from "react";

export function Process({ steps }: { steps: readonly { name: string; body: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // The step crossing the middle of the window is the current one.
  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={listRef} className="steps" style={{ "--done": (active + 0.5) / steps.length } as React.CSSProperties}>
      {steps.map((step, index) => (
        <li key={step.name} data-active={index === active}>
          <span aria-hidden="true" className="numeral">
            {index + 1}
          </span>
          <div>
            <h3 className="display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]">{step.name}</h3>
            <p className="mt-3 max-w-[42ch] text-lg text-[#564c6b]">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
