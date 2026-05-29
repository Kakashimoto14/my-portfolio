import { CheckCircle2, Code2, Database, FileText, MonitorSmartphone, Workflow } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const whyPoints = [
  "I build around real workflows, not just pages",
  "I can handle frontend, backend, database, and deployment",
  "I understand business websites and custom systems",
  "I care about responsive design, usability, and SEO basics",
  "I document systems clearly",
  "I improve based on testing and user feedback",
];

const strengths = [
  { title: "Workflow thinking", text: "I map the actual steps users need to finish.", icon: Workflow },
  { title: "Full-stack delivery", text: "Frontend, backend, database, and deployment stay connected.", icon: Code2 },
  { title: "Usable systems", text: "Clean interfaces, secure access, records, and reports.", icon: Database },
  { title: "Website basics", text: "Responsive layout, SEO structure, and clear contact paths.", icon: MonitorSmartphone },
];

export function About() {
  return (
    <section id="about" className="premium-section">
      <div className="premium-container grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <Reveal>
          <div>
            <SectionHeading
              eyebrow="About"
              title="A practical developer for real websites and systems."
              description="I focus on the work behind the interface: users, records, roles, content, reports, and deployment."
            />

            <div className="mt-7 rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6">
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-14 flex-none place-items-center rounded-full border border-sky-200/20 bg-sky-200/[0.08] text-lg font-bold text-sky-100">
                  AO
                </div>
                <div>
                  <p className="text-lg font-semibold text-ink-100">Aaron Obasanga</p>
                  <p className="mt-1 text-sm leading-6 text-ink-400">
                    Full-stack web developer focused on business websites, custom systems, dashboards,
                    e-commerce, POS, reservations, and SEO-ready web solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="space-y-5">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6">
              <div className="flex gap-4">
                <FileText className="mt-1 h-5 w-5 flex-none text-sky-200" aria-hidden="true" />
                <div className="space-y-4 text-base leading-8 text-ink-300">
                  <p>
                    I&apos;m a full-stack web developer focused on building practical web solutions
                    for businesses, schools, and organizations. My experience includes reservation
                    systems, e-commerce management systems, POS systems, admin dashboards, and
                    SEO-ready business websites.
                  </p>
                  <p>
                    I enjoy turning manual or messy workflows into organized digital systems with
                    clean interfaces, secure access, database-backed features, and reliable deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item.title} className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-5">
                  <item.icon className="h-5 w-5 text-sky-200" aria-hidden="true" />
                  <h3 className="mt-4 text-sm font-semibold text-ink-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-400">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6">
              <h3 className="text-lg font-semibold text-ink-100">Why work with me?</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {whyPoints.map((point) => (
                  <div key={point} className="flex gap-2 text-sm leading-6 text-ink-300">
                    <CheckCircle2 size={16} className="mt-1 flex-none text-emerald-200" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
