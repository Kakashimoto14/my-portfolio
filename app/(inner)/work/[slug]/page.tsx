import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Tabs } from "@/components/Tabs";
import { site } from "@/data/site";
import { getNeighbors, getProject, getShareImage, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.summary,
      type: "article",
      locale: "en_PH",
      siteName: site.name,
      url: `/work/${project.slug}`,
      images: [getShareImage(project)],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const { previous, next } = getNeighbors(project.slug);

  const work = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    image: `${site.url}${getShareImage(project).url}`,
    keywords: project.stack.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  const overview = (
    <div className="grid gap-5">
      <div>
        <h2 className="font-semibold">The problem</h2>
        <p className="text-soft mt-1">{project.problem}</p>
      </div>
      <div>
        <h2 className="font-semibold">What it does</h2>
        <p className="text-soft mt-1">{project.solution}</p>
      </div>
      {project.feedback && (
        <div>
          <h2 className="font-semibold">What my teachers thought</h2>
          <p className="text-soft mt-1">{project.feedback}</p>
        </div>
      )}
      <div>
        <h2 className="font-semibold">Built with</h2>
        <p className="text-soft mt-1">{project.stack.join(", ")}</p>
      </div>
    </div>
  );

  const engineering = (
    <div className="grid gap-5">
      {project.engineering.map((item) => (
        <div key={item.title}>
          <h2 className="font-semibold">{item.title}</h2>
          <p className="text-soft mt-1">{item.body}</p>
        </div>
      ))}
    </div>
  );

  const system = (
    <ol aria-label="From the person using it to the data">
      {project.system.map((node, index) => (
        <li key={node.name}>
          {index > 0 && <div aria-hidden="true" className="bg-accent ml-6 h-5 w-px" />}
          <div className="border-line bg-panel rounded-lg border px-4 py-3">
            <h2 className="font-semibold">{node.name}</h2>
            <p className="text-soft">{node.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <article
      data-fit
      className="fit:min-h-0 fit:grid-rows-[auto_minmax(0,1fr)_auto] grid flex-1 content-start gap-x-10 gap-y-7 lg:grid-cols-[9fr_minmax(24rem,6fr)] lg:gap-y-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(work) }} />
      <div className="flex flex-col gap-5 lg:col-start-2 lg:row-start-1">
        <div>
          <p className="text-accent">{project.kind}</p>
          <h1 className="display mt-1 text-[clamp(2.5rem,1.6rem+2.4vw,3.75rem)]">{project.name}</h1>
          <p className="text-dim mt-2">Solo project. {project.status}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`button ${index === 0 ? "button-solid" : ""}`}
            >
              {link.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>

      </div>

      <div className="fit:min-h-0 fit:grid min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <Gallery name={project.name} screens={project.screens} />
      </div>

      <div className="fit:min-h-0 fit:flex fit:flex-col min-w-0 lg:col-start-2 lg:row-start-2">
        <Tabs
          label={`About ${project.name}`}
          items={[
            { label: "Overview", content: overview },
            { label: "Engineering", content: engineering },
            { label: "System", content: system },
          ]}
        />
      </div>

      <nav
        aria-label="Other projects"
        className="border-line flex justify-between gap-4 border-t pt-3 lg:col-span-2"
      >
        <Link href={`/work/${previous.slug}`} className="text-soft hover:text-paper inline-flex min-h-11 items-center">
          <span className="sr-only">Previous project: </span>
          <span aria-hidden="true" className="mr-2">&larr;</span>
          {previous.name}
        </Link>
        <Link href={`/work/${next.slug}`} className="text-soft hover:text-paper inline-flex min-h-11 items-center">
          <span className="sr-only">Next project: </span>
          {next.name}
          <span aria-hidden="true" className="ml-2">&rarr;</span>
        </Link>
      </nav>
    </article>
  );
}
