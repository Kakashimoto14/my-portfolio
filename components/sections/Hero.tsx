import {
  ArrowRight,
  BriefcaseBusiness,
  Github,
  Laptop,
  Layers3,
  ReceiptText,
  SearchCheck,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const techBadges = ["React", "Next.js", "Node.js", "Supabase", "PostgreSQL", "Tailwind CSS"];

const buildItems = [
  { title: "Business Websites", icon: BriefcaseBusiness },
  { title: "Custom Systems", icon: Layers3 },
  { title: "E-Commerce", icon: ShoppingCart },
  { title: "POS", icon: ReceiptText },
  { title: "Reservations", icon: Laptop },
  { title: "SEO Setup", icon: SearchCheck },
];

export function Hero() {
  return (
    <section id="home" className="relative px-5 pb-14 pt-28 sm:pt-32 lg:px-8 lg:pb-16">
      <div className="premium-container relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.82fr]">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-white/[0.045] px-3 py-1.5 text-sm text-sky-100">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Available for freelance projects and developer opportunities
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-ink-100 sm:text-6xl lg:text-[4.65rem] lg:leading-[0.98]">
              Full-stack web developer for business websites and{" "}
              <span className="text-gradient">custom web systems.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-ink-300 sm:text-lg">
              I create responsive websites, admin dashboards, e-commerce systems, POS platforms,
              reservation portals, and SEO-ready web solutions built around real workflows.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-200 px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-white"
              >
                View Projects
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.045] px-5 py-3 text-sm font-semibold text-ink-100 transition hover:border-sky-200/40 hover:bg-white/[0.075]"
              >
                Work With Me
              </Link>
              <span className="inline-flex items-center justify-center rounded-full border border-white/[0.12] px-5 py-3 text-sm font-semibold text-ink-500">
                Resume Coming Soon
              </span>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.045] px-5 py-3 text-sm font-semibold text-ink-100 transition hover:border-sky-200/40 hover:bg-white/[0.075]"
              >
                <Github size={17} aria-hidden="true" />
                GitHub
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-ink-300 backdrop-blur transition hover:border-sky-200/30 hover:text-sky-100"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink-100">What I build</p>
                <p className="mt-1 text-sm text-ink-400">
                  Websites and systems for real business workflows.
                </p>
              </div>
              <Sparkles className="h-5 w-5 text-sky-200" aria-hidden="true" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {buildItems.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:-translate-y-0.5 hover:border-sky-200/25 hover:bg-white/[0.065]"
                >
                  <item.icon className="h-5 w-5 text-sky-200" aria-hidden="true" />
                  <p className="mt-4 text-sm font-semibold text-ink-100">{item.title}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-200/15 bg-emerald-200/[0.06] p-4">
              <p className="text-sm font-semibold text-emerald-100">
                Frontend, backend, database, deployment
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-400">
                I can help shape the pages, data, user roles, and launch path so the result is
                practical, usable, and maintainable.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
