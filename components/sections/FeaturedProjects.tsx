import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section id="projects" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Projects"
            title="Systems and websites built for real use"
            description="Selected projects with real screenshots, live links, and clear workflow value."
          />
        </Reveal>

        <div className="mt-10 space-y-8">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
