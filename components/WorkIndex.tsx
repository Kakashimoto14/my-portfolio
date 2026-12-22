"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { Stage } from "./Stage";

/**
 * Desktop: a list that drives one large preview. Small screens: each project carries its own preview.
 * Every row is a plain link, so it works without JavaScript and on touch.
 */
export function WorkIndex({ projects, intro, footer }: { projects: Project[]; intro: React.ReactNode; footer: React.ReactNode }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug);
  const active = projects.find((project) => project.slug === activeSlug) ?? projects[0];
  if (!active) return null;

  return (
    <div className="fit:min-h-0 grid flex-1 gap-8 lg:grid-cols-[minmax(22rem,5fr)_9fr] lg:gap-10">
      <div className="fit:min-h-0 fit:overflow-y-auto flex flex-col gap-7 lg:gap-5">
        {intro}

        <nav aria-label="Projects" className="fit:my-auto">
          <ul className="max-lg:grid max-lg:gap-10 md:max-lg:grid-cols-2 md:max-lg:gap-x-6">
            {projects.map((project, index) => {
              const selected = project.slug === active.slug;
              return (
                <li key={project.slug} style={{ "--accent": project.accent } as React.CSSProperties}>
                  <Link
                    href={`/work/${project.slug}`}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setActiveSlug(project.slug)}
                    onFocus={() => setActiveSlug(project.slug)}
                    className={`group border-line block lg:flex lg:min-h-11 lg:items-center lg:justify-between lg:gap-4 lg:border-b lg:px-3 lg:py-2 lg:transition-colors ${
                      selected ? "lg:bg-panel lg:border-accent" : "lg:hover:bg-panel"
                    }`}
                  >
                    <Stage project={project} eager={index === 0} className="mb-4 aspect-[4/3] lg:hidden" />
                    <span className="block text-xl font-semibold lg:text-base">{project.name}</span>
                    <span className={`block lg:text-[0.9375rem] ${selected ? "text-soft lg:text-accent" : "text-soft"}`}>
                      {project.kind}
                    </span>
                    <span className="text-soft mt-2 block max-w-[55ch] lg:hidden">{project.summary}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {footer}
      </div>

      <section
        aria-label={`${active.name} preview`}
        className="fit:min-h-0 hidden flex-col gap-4 lg:flex"
        style={{ "--accent": active.accent } as React.CSSProperties}
      >
        <Stage project={active} eager className="fit:min-h-0 fit:aspect-auto fit:flex-1 aspect-[16/11]" />
        <div className="flex items-center justify-between gap-8">
          <p className="text-soft max-w-[62ch]">
            <span className="text-paper font-semibold">{active.name}.</span> {active.summary}
          </p>
          <Link href={`/work/${active.slug}`} className="button button-solid shrink-0">
            See how it works
          </Link>
        </div>
      </section>
    </div>
  );
}
