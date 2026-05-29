import { Github, Mail } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function Opportunity() {
  const resumeReady = false;

  return (
    <section className="premium-section">
      <div className="premium-container">
        <Reveal>
          <div className="rounded-[2rem] border border-sky-200/[0.16] bg-sky-200/[0.07] p-6 lg:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-100">
                  Resume / Opportunities
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">
                  Open to freelance projects and developer opportunities.
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-ink-300">
                  I&apos;m open to building websites or custom systems for businesses, and I&apos;m
                  also open to junior/full-stack developer roles where I can contribute to frontend,
                  backend, database-backed systems, dashboards, and business web applications.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                {resumeReady ? (
                  <a
                    href="/resume.pdf"
                    className="inline-flex items-center justify-center rounded-full bg-sky-200 px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-white"
                  >
                    Download Resume
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-ink-500">
                    Resume Coming Soon
                  </span>
                )}
                {/* TODO: Add public/resume.pdf and set resumeReady to true when the resume is finalized. */}
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-200/35 hover:bg-white/[0.07]"
                >
                  <Github size={16} aria-hidden="true" />
                  View GitHub
                </a>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-200/35 hover:bg-white/[0.07]"
                >
                  <Mail size={16} aria-hidden="true" />
                  Contact Me
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
