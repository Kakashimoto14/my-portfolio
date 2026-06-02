import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollTimeline } from "@/components/visuals/ScrollTimeline";

export function Process() {
  return (
    <section className="premium-section" id="process">
      <div className="premium-container">
        <Reveal>
          <SectionHeader
            eyebrow="Process"
            title="A cleaner path from business problem to launched product."
            description="The workflow stays intentional: understand the process, shape the pages and data, build the system, test the core flows, deploy cleanly, and support what ships."
            align="center"
          />
        </Reveal>

        <div className="mt-12">
          <ScrollTimeline />
        </div>
      </div>
    </section>
  );
}
