import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProjects() {
  return (
    <section id="projects" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeading
            eyebrow="Selected Projects"
            title="Case-study previews built around real problems."
            description="No fake dashboards here. Each project uses verified content and workflow previews unless a real screenshot is added later."
          />
        </Reveal>

        <div className="mt-10 space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
