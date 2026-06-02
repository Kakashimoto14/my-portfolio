import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectWorkflowVisual } from "@/components/visuals/ProjectWorkflowVisual";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

type ProjectCaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectCaseStudyPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found | ${site.name}`,
    };
  }

  return {
    title: `${project.name} | ${site.name}`,
    description: project.businessValue,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="page-shell min-h-screen pt-28 pb-16">
      <div className="premium-container">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-white/56 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <section className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/42">
              Verified Project Brief
            </p>
            <h1 className="font-display mt-4 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-[4.1rem] lg:leading-[0.98]">
              {project.name}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/62">
              {project.businessValue}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/68">
                {project.type}
              </span>
              <span className="rounded-full border border-white/10 bg-white px-3 py-1.5 text-sm font-medium text-black">
                {project.status}
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.26em] text-white/38">
                  Problem
                </p>
                <p className="mt-3 text-sm leading-7 text-white/62">{project.problem}</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.26em] text-white/38">
                  Solution
                </p>
                <p className="mt-3 text-sm leading-7 text-white/62">{project.solution}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
                >
                  Open Live Site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.06]"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
              ) : null}
            </div>
          </div>

          <ProjectWorkflowVisual project={project} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[1.8rem] border border-white/10 bg-[#050505] p-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/42">
              Verified features
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.verifiedFeatures.map((feature) => (
                <div
                  key={feature}
                  className="border-b border-white/10 pb-3 text-sm leading-6 text-white/66"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[1.8rem] border border-white/10 bg-[#050505] p-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/42">
                Stack
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/62"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-white/10 bg-[#050505] p-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/42">
                Role and focus
              </p>
              <p className="mt-4 text-sm leading-7 text-white/64">
                <span className="text-white/38">Role:</span> {project.myRole}
              </p>
              {project.improvementFocus ? (
                <p className="mt-2 text-sm leading-7 text-white/64">
                  <span className="text-white/38">Current focus:</span>{" "}
                  {project.improvementFocus}
                </p>
              ) : null}
              <p className="mt-4 text-xs leading-6 text-white/38">{project.evidenceNotes}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
