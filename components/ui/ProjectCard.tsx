import { ArrowUpRight, Github } from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { ProjectWorkflowVisual } from "@/components/visuals/ProjectWorkflowVisual";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reversed = index % 2 === 1;
  const features = project.verifiedFeatures.slice(0, 4);
  const isLive = Boolean(project.liveUrl) && project.status !== "Project preview";

  return (
    <article className="section-rule pt-5">
      <TiltCard className="rounded-[1.8rem]">
        <div
          className={`grid gap-8 rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.018),rgba(0,0,0,0.82))] p-5 sm:p-6 lg:grid-cols-[0.92fr_1.08fr] lg:p-7 ${
            reversed ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <ProjectWorkflowVisual project={project} />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-white/62">
                {project.type}
              </span>
              <span className="rounded-full border border-white/10 bg-white px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-black">
                {project.status}
              </span>
              {isLive ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/18 px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-emerald-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  LIVE
                </span>
              ) : null}
            </div>

            <h3 className="font-display mt-5 text-3xl font-semibold tracking-[-0.05em] text-white lg:text-[2.5rem]">
              {project.name}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/62">
              {project.businessValue}
            </p>

            <div className="mt-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.26em] text-white/36">
                Verified features
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-sm leading-6 text-white/66">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/70" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-[0.16em] text-white/40">
              {project.techStack.slice(0, 6).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
                  aria-label={`Open live site for ${project.name}`}
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/18"
                  aria-label={`Open GitHub repository for ${project.name}`}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </TiltCard>
    </article>
  );
}
