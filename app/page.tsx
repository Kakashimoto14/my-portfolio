import type { Metadata } from "next";
import { WorkIndex } from "@/components/WorkIndex";
import { alsoBuilt, projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: [site.name, site.alias],
  url: site.url,
  jobTitle: "Web, systems and app developer",
  sameAs: [site.github],
};

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <WorkIndex
        projects={projects}
        intro={
          <div>
            <h1 className="display text-[clamp(2.125rem,1.6rem+2vw,2.75rem)] lg:text-[clamp(1.75rem,0.9rem+1.35vw,2.5rem)]">
              Software built end to end, from database to phone screen.
            </h1>
            <p className="text-soft mt-4 max-w-[52ch] lg:mt-3">
              I&rsquo;m Aaron Obsanga, a web, systems and app developer studying IT in {site.location}. Open a project
              to see its interface, its architecture and its source.
            </p>
          </div>
        }
        footer={
          <p className="text-dim max-w-[60ch] text-[0.9375rem]">
            Also built:{" "}
            {alsoBuilt.map((item, index) => (
              <span key={item.name}>
                <a href={item.href} title={item.note} className="text-soft hover:text-paper underline underline-offset-4">
                  {item.name}
                </a>
                {index < alsoBuilt.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        }
      />
    </>
  );
}
