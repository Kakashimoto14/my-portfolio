import { Cloud, Code2, Database, Layers3, ServerCog } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Code2, ServerCog, Database, Cloud, Layers3];

export function Skills() {
  return (
    <section id="skills" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical capability without the noise."
            description="A clear view of the tools and patterns I use to build responsive websites, APIs, databases, and workflow systems."
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Code2;

            return (
              <Reveal key={group.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full border border-sky-200/15 bg-sky-200/[0.08] text-sky-100">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-ink-100">{group.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-ink-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
