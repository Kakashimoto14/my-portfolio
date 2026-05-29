import { CheckCircle2, Code2, Search, Settings, Wrench } from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Code2, Search, Settings, Wrench];

export function Services() {
  return (
    <section id="services" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Services for businesses that need clean, useful web solutions."
            description="Clear options for local businesses, stores, schools, organizations, and teams that need a practical website or custom system."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Code2;

            return (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-sky-200/20 hover:bg-white/[0.06]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-sky-200/15 bg-sky-200/[0.08] text-sky-100">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-ink-500">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink-100">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-400">{service.description}</p>
                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <div key={item} className="flex gap-2 text-sm text-ink-300">
                        <CheckCircle2 size={16} className="mt-0.5 flex-none text-emerald-200" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-sky-200/[0.16] bg-sky-200/[0.07] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-semibold text-ink-100">Need a website or system? Let&apos;s discuss your project.</p>
              <p className="mt-1 text-sm text-ink-400">We can scope the pages, features, database, and launch path together.</p>
            </div>
            <Link className="inline-flex rounded-full bg-sky-200 px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-white" href="#contact">
              Start a Project
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
