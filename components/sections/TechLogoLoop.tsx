import {
  SiDigitalocean,
  SiExpress,
  SiGithub,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";
import { LogoLoop } from "@/components/reactbits/LogoLoop";

const techLogos = [
  { name: "React", icon: <SiReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Supabase", icon: <SiSupabase /> },
  { name: "Prisma", icon: <SiPrisma /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Vercel", icon: <SiVercel /> },
  { name: "DigitalOcean", icon: <SiDigitalocean /> },
  { name: "GitHub", icon: <SiGithub /> },
] as const;

export function TechLogoLoop() {
  return (
    <section className="pb-2">
      <div className="premium-container">
        <AnimatedContent>
          <div className="section-rule pt-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-white/36">
              Core Stack
            </p>
            <LogoLoop
              logos={techLogos.map((logo) => ({
                name: logo.name,
                icon: logo.icon,
              }))}
              className="mt-5"
              direction="left"
              speed={96}
              logoHeight={48}
              gap={56}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor="#000000"
              ariaLabel="Technology stack"
            />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
