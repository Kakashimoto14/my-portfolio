import { ArrowUpRight, Github, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 shadow-[0_24px_70px_rgba(2,6,23,0.22)] transition hover:-translate-y-1 hover:border-sky-200/20 hover:bg-white/[0.06] sm:p-5">
      <div
        className={`grid gap-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-center ${
          isReversed ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <ProjectVisual project={project} />

        <div className="p-1 sm:p-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs font-medium text-sky-100">
              {project.type}
            </span>
            <span className="rounded-full border border-emerald-200/15 bg-emerald-200/[0.08] px-3 py-1 text-xs font-medium text-emerald-100">
              {project.status}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink-100 sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink-300">
            {project.businessValue}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-ink-100">Problem</p>
              <p className="mt-2 text-sm leading-6 text-ink-400">{project.problem}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-100">Solution</p>
              <p className="mt-2 text-sm leading-6 text-ink-400">{project.solution}</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink-100">
              <ShieldCheck size={16} className="text-emerald-200" aria-hidden="true" />
              Verified features
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.verifiedFeatures.map((feature) => (
                <div key={feature} className="flex gap-2 text-sm leading-6 text-ink-300">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sky-200" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-xs text-ink-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <p className="text-sm text-ink-300">
              <span className="text-ink-500">My role:</span> {project.myRole}
            </p>
            {project.improvementFocus ? (
              <p className="mt-2 text-sm text-ink-300">
                <span className="text-ink-500">Current improvement focus:</span>{" "}
                {project.improvementFocus}
              </p>
            ) : null}
            <p className="mt-2 text-xs leading-5 text-ink-500">{project.evidenceNotes}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-200 px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-white"
                aria-label={`Open live demo for ${project.name}`}
              >
                Live Demo
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-ink-500">
                Live Demo Pending
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-200/35 hover:bg-white/[0.07]"
                aria-label={`Open GitHub repository for ${project.name}`}
              >
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            ) : (
              <span className="inline-flex rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-ink-500">
                GitHub Pending
              </span>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-200/35 hover:bg-white/[0.07]"
            >
              Case Study Coming Soon
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
