"use client";

import Link from "next/link";
import { useState } from "react";
import { Device } from "@/components/Stage";
import type { Screen } from "@/data/projects";

export type ServicePanel = {
  name: string;
  body: string;
  screen: Screen;
  proof: { slug: string; name: string }[];
};

/** Four panels that trade space. The open one shows a real screen; the rest stay as spines. */
export function Services({ panels }: { panels: ServicePanel[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="spines">
      {panels.map((panel, index) => {
        const active = index === open;
        return (
          <section key={panel.name} className="spine" data-open={active}>
            <h3>
              <button
                type="button"
                id={`service-${index}`}
                aria-expanded={active}
                aria-controls={`service-body-${index}`}
                onClick={() => setOpen(index)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
                className="spine-button"
              >
                <span className="display">{panel.name}</span>
              </button>
            </h3>
            <div id={`service-body-${index}`} role="region" aria-labelledby={`service-${index}`} className="spine-body" inert={!active}>
              <div className="spine-inner">
                <p className="max-w-[46ch] text-lg">{panel.body}</p>
                <p className="text-soft mt-3">
                  Already built:{" "}
                  {panel.proof.map((project, i) => (
                    <span key={project.slug}>
                      {i > 0 && ", "}
                      <Link href={`/work/${project.slug}`} className="text-paper underline decoration-edge underline-offset-4 hover:decoration-current">
                        {project.name}
                      </Link>
                    </span>
                  ))}
                </p>
                <div className={`spine-device is-${panel.screen.device}`}>
                  <Device screen={panel.screen} />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
