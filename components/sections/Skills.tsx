import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            title="Capability groups, kept simple."
            description="The stack is grouped by responsibility so employers and clients can read it quickly without digging through decorative UI."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04}>
              <div className="section-rule pt-5">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                    {group.title}
                  </p>
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-white/28">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-8 text-white/56">
                  {group.skills.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
