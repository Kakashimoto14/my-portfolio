"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Stage } from "@/components/Stage";
import type { Project } from "@/data/projects";

/** Every project in one folder. Tiles lean toward the pointer and carry their own light. */
export function Archive({ projects }: { projects: Project[] }) {
  const cursor = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  function onTileMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const tile = event.currentTarget;
    const box = tile.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    tile.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
    tile.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
    tile.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    tile.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    if (cursor.current) cursor.current.style.translate = `${event.clientX}px ${event.clientY}px`;
  }

  return (
    <div className="folder">
      <p className="folder-tab">
        all projects <span>{projects.length} inside</span>
      </p>
      <ul className="folder-body">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="tile"
              onPointerMove={onTileMove}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
              onPointerLeave={(event) => {
                setHovering(false);
                event.currentTarget.style.setProperty("--rx", "0deg");
                event.currentTarget.style.setProperty("--ry", "0deg");
              }}
            >
              <Stage project={project} className={index < 2 ? "aspect-[16/11]" : "aspect-[5/4]"} />
              <span className="tile-label">
                <span className="display text-2xl lg:text-[1.75rem]">{project.name}</span>
                <span className="text-soft">{project.kind}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={cursor} aria-hidden="true" className="cursor-pill" data-on={hovering}>
        <span>open project</span>
      </div>
    </div>
  );
}
