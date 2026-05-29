import {
  CalendarDays,
  Coffee,
  Globe2,
  ShoppingCart,
} from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  project: Project;
};

export function ProjectVisual({ project }: ProjectVisualProps) {
  const iconMap = {
    comport: CalendarDays,
    dcart: ShoppingCart,
    "cafe-pos": Coffee,
    catering: Globe2,
  } satisfies Record<Project["visualTheme"], typeof CalendarDays>;

  const Icon = iconMap[project.visualTheme];

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d1a2b] p-5">
      <div
        className="absolute inset-x-0 top-0 h-36 opacity-70"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(${project.accent}, 0.24), transparent 70%)`,
        }}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-100">
              {project.visualType === "screenshot" ? "Project screenshot" : "Workflow preview"}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-ink-400">
              {project.visualType === "screenshot"
                ? project.screenshotPath
                : "Conceptual project summary, not a fake screenshot."}
            </p>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-sky-100">
            <Icon size={20} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-8 grid gap-3">
          {project.workflowSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-3">
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-sky-100 text-xs font-semibold text-ink-950">
                {index + 1}
              </span>
              <p className="text-sm font-medium text-ink-100">{step}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
          <p className="text-sm font-semibold text-ink-100">{project.type}</p>
          <p className="mt-2 text-sm leading-6 text-ink-400">{project.businessValue}</p>
        </div>
      </div>
    </div>
  );
}
