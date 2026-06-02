import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const reasons = [
  "I build around real workflows, not just pages.",
  "I can handle frontend, backend, database, and deployment.",
  "I understand business websites and custom systems.",
  "I care about responsive design, usability, and SEO basics.",
  "I document systems clearly.",
  "I improve based on testing and user feedback.",
];

export function About() {
  return (
    <section id="about" className="premium-section">
      <div className="premium-container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div>
              <SectionHeader
                eyebrow="About"
                title="Practical web systems, shaped for the people who actually use them."
                description="I&apos;m a full-stack web developer focused on building practical web solutions for businesses, schools, and organizations. My experience includes reservation systems, e-commerce management systems, POS systems, admin dashboards, and SEO-ready business websites."
              />
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
                I enjoy turning manual or messy workflows into organized digital systems with
                clean interfaces, secure access, database-backed features, and reliable deployment.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="section-rule pt-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/38">
                Why work with me
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {reasons.map((reason) => (
                  <div key={reason} className="flex gap-3 text-sm leading-7 text-white/62">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/72" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
