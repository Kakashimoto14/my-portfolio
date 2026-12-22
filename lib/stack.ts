import type { Project } from "../data/projects";

/** Rows of the skills table. Marks come from each project's own stack, so the table cannot overclaim. */
export const stackGroups: { group: string; items: string[] }[] = [
  { group: "Interface", items: ["React", "TypeScript", "Tailwind CSS", "Flutter"] },
  { group: "Server", items: ["FastAPI", "Express", "OR-Tools"] },
  { group: "Data", items: ["PostgreSQL", "Prisma", "Firebase", "Supabase"] },
  { group: "Delivery", items: ["Android", "Docker", "GitHub Actions"] },
];

export function projectsUsing(tool: string, projects: Project[]): string[] {
  return projects.filter((project) => project.stack.includes(tool)).map((project) => project.slug);
}
