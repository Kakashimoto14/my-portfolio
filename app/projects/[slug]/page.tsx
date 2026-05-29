import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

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
      title: "Case Study Coming Soon | Aaron Obasanga",
    };
  }

  return {
    title: `${project.name} | Case Study Coming Soon`,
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
    <main className="min-h-screen bg-ink-950 px-6 py-24 text-ink-100">
      <div className="mx-auto max-w-3xl rounded-lg border border-ink-700/70 bg-ink-850/70 p-8 shadow-card">
        <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent-blue">
          Case Study
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {project.name}
        </h1>
        <p className="mt-4 text-ink-400">
          {project.businessValue}
        </p>
        <p className="mt-4 text-ink-400">
          A detailed case study for this project is coming soon, including the
          problem, architecture, core workflows, security considerations, and
          deployment notes.
        </p>
        <div className="mt-6 grid gap-4">
          <div>
            <p className="text-sm font-semibold text-ink-100">Problem</p>
            <p className="mt-2 text-sm leading-6 text-ink-400">{project.problem}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink-100">Solution</p>
            <p className="mt-2 text-sm leading-6 text-ink-400">{project.solution}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tag) => (
            <span key={tag} className="rounded-full border border-ink-700 px-3 py-1 text-sm text-ink-300">
              {tag}
            </span>
          ))}
        </div>
        <Link
          href="/#projects"
          className="mt-8 inline-flex rounded-md border border-ink-700 px-4 py-2 text-sm font-semibold text-ink-100 transition hover:border-accent-blue hover:text-accent-blue"
        >
          Back to projects
        </Link>
      </div>
    </main>
  );
}
