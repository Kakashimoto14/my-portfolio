import type { Metadata } from "next";
import { WorkIndex } from "@/components/WorkIndex";
import { alsoBuilt, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Nine web, systems and Android projects by Aaron Obsanga, with interfaces, architecture and source.",
  path: "/work",
});

export default function WorkPage() {
  return (
      <WorkIndex
        projects={projects}
        intro={
          <div>
            <h1 className="display text-[clamp(2.125rem,1.6rem+2vw,2.75rem)] lg:text-[clamp(2.25rem,1.1rem+2vw,3.25rem)]">
              nine products, <span className="lit">built end to end.</span>
            </h1>
            <p className="text-soft mt-4 max-w-[52ch] lg:mt-3">
              I made every one of these on my own. Open a project to see its interface, how it is put together, and its source.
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
  );
}
