import Image from "next/image";
import { CalendarDays, Coffee, Globe2, ShoppingCart } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectWorkflowVisualProps = {
  project: Project;
};

const iconMap = {
  comport: CalendarDays,
  dcart: ShoppingCart,
  "cafe-pos": Coffee,
  catering: Globe2,
} satisfies Record<Project["visualTheme"], typeof CalendarDays>;

export function ProjectWorkflowVisual({ project }: ProjectWorkflowVisualProps) {
  const Icon = iconMap[project.visualTheme];
  const visualLabel =
    project.visualType === "screenshot"
      ? "Project screenshot"
      : project.visualType === "concept"
        ? "Project preview"
        : "Workflow preview";

  return (
    <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#050505]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-white/38">
            {visualLabel}
          </p>
          <p className="mt-1 text-xs text-white/40">
            {project.visualType === "screenshot"
              ? "Real local asset"
              : "Clearly labeled, not a fake screenshot"}
          </p>
        </div>
        <Icon className="h-4.5 w-4.5 text-white/58" />
      </div>

      {project.visualType === "screenshot" && project.screenshotPath ? (
        <div className="bg-black">
          <Image
            src={project.screenshotPath}
            alt={`${project.name} project screenshot`}
            width={1400}
            height={900}
            className="h-auto min-h-[18rem] w-full object-cover object-top"
            priority={project.visualTheme === "comport"}
          />
        </div>
      ) : (
        <div className="px-4 py-5 sm:px-5">
          <div className="grid gap-4">
            {project.workflowSteps.map((step, index) => (
              <div key={step} className="flex items-center gap-4">
                <span className="font-mono text-xs text-white/34">0{index + 1}</span>
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-sm text-white/70">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
