export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "UI Components",
      "Forms",
      "State Management",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "Authentication",
      "Authorization",
      "Validation",
      "Email Integration",
      "File Uploads",
    ],
  },
  {
    title: "Database",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "Database Design",
      "Relationships",
      "Queries",
      "Migrations",
    ],
  },
  {
    title: "Tools and Deployment",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "DigitalOcean",
      "Environment Variables",
      "Domain Setup",
      "API Testing",
    ],
  },
  {
    title: "Specialized Skills",
    skills: [
      "SEO Setup",
      "Admin Dashboards",
      "POS Systems",
      "E-Commerce Systems",
      "Reservation Systems",
      "Role-Based Systems",
      "AI Assistant Integration",
    ],
  },
];
