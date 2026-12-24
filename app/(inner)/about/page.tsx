import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { projectsUsing, stackGroups } from "@/lib/stack";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `${site.fullName}, BSIT student at Colegio de Montalban and TESDA CSS NC II certified.`,
  path: "/about",
});

const facts = [
  { term: "Studying", detail: "BS Information Technology, third year, Colegio de Montalban" },
  { term: "Certified", detail: "TESDA Computer Systems Servicing NC II" },
  { term: "Based in", detail: site.location },
  { term: "Open to", detail: "Freelance projects and internships" },
];

export default function AboutPage() {
  return (
    <div data-fit className="fit:min-h-0 grid flex-1 gap-10 lg:grid-cols-[5fr_8fr] lg:gap-14">
      <div className="fit:min-h-0 fit:overflow-y-auto fit:justify-center-safe flex flex-col gap-6">
        <h1 className="display text-[clamp(2.25rem,0.5rem+2.4vw,3.5rem)]">
          I like the parts where the rules are messy.
        </h1>
        <div className="text-soft grid max-w-[58ch] gap-4">
          <p>
            Night shifts that cross into a holiday. Two sections that need the same room. A delivery address one street
            outside the zone. Most of my projects start with a rule like that, and the work is making it reliable
            without making the screen complicated.
          </p>
          <p>
            I&rsquo;m {site.fullName}, and I publish as {site.alias}. I work across the interface, the API, the database
            and the Android build. My systems servicing training covers the hardware and networks underneath.
          </p>
        </div>
        <dl className="border-line border-t">
          {facts.map((fact) => (
            <div key={fact.term} className="border-line grid grid-cols-[6.5rem_1fr] gap-4 border-b py-3">
              <dt className="text-dim">{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="button button-solid">
            Get in touch
          </Link>
          {site.resume && (
            <a href={site.resume} className="button">
              Resume, PDF
            </a>
          )}
        </div>
      </div>

      <section aria-labelledby="stack-title" className="fit:min-h-0 fit:justify-center-safe flex flex-col">
        <h2 id="stack-title" className="text-xl font-semibold">
          What I use, and where
        </h2>

        {/* Tablet and up: tools against projects. */}
        <div className="fit:min-h-0 fit:overflow-y-auto mt-4 hidden md:block">
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">Tools used in each project</caption>
            <thead>
              <tr className="border-edge border-b align-bottom">
                <th scope="col" className="w-36 pb-2 text-left font-medium">
                  Tool
                </th>
                {projects.map((project) => (
                  <th key={project.slug} scope="col" className="pb-2 text-sm font-medium">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-paper text-soft mx-auto flex w-full rotate-180 items-center justify-start whitespace-nowrap underline-offset-4 [writing-mode:vertical-rl] hover:underline"
                    >
                      {project.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            {stackGroups.map(({ group, items }) => (
              <tbody key={group} className="border-edge border-b last:border-0">
                {items.map((tool) => {
                  const used = projectsUsing(tool, projects);
                  return (
                    <tr key={tool} className="border-line hover:bg-panel border-b last:border-0">
                      <th scope="row" className="py-1.5 text-left font-normal">
                        {tool}
                      </th>
                      {projects.map((project) => (
                        <td key={project.slug} className="text-center">
                          {used.includes(project.slug) ? (
                            <>
                              <span
                                aria-hidden="true"
                                className="bg-accent inline-block size-3 rounded-[3px] align-middle"
                              />
                              <span className="sr-only">Yes</span>
                            </>
                          ) : (
                            <span className="sr-only">No</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>

        {/* Phones: the same data as a list. */}
        <dl className="border-line mt-4 border-t md:hidden">
          {stackGroups
            .flatMap(({ items }) => items)
            .map((tool) => (
              <div key={tool} className="border-line border-b py-3">
                <dt className="font-medium">{tool}</dt>
                <dd className="text-soft">
                  {projects
                    .filter((project) => project.stack.includes(tool))
                    .map((project) => project.name)
                    .join(", ")}
                </dd>
              </div>
            ))}
        </dl>
      </section>
    </div>
  );
}
