import { Download, Github, Mail } from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function Opportunity() {
  return (
    <section id="opportunities" className="premium-section pt-3">
      <div className="premium-container">
        <Reveal>
          <div className="section-rule pt-5">
            <div className="grid gap-8 border-y border-white/10 py-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/38">
                  Resume / Opportunities
                </p>
                <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:max-w-3xl">
                  Open to freelance projects and developer opportunities.
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-white/60">
                  I&apos;m open to building websites or custom systems for businesses, and I&apos;m
                  also open to junior or full-stack developer roles where I can contribute to
                  frontend, backend, database-backed systems, dashboards, and business web
                  applications.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
                  <PremiumButton
                    href={site.resumeReady ? site.resumePath : undefined}
                    disabled={!site.resumeReady}
                    download
                  >
                    <span className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      {site.resumeReady ? "Download Resume" : "Resume Coming Soon"}
                    </span>
                  </PremiumButton>
                  <PremiumButton href={site.github} variant="secondary" external>
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      View GitHub
                    </span>
                  </PremiumButton>
                  <PremiumButton href="#contact" variant="secondary">
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Contact Me
                    </span>
                  </PremiumButton>
                </div>
                {/* TODO: Add public/resume.pdf and set resumeReady to true in data/site.ts when the resume is finalized. */}
                {!site.resumeReady ? (
                  <p className="text-sm text-white/40">
                    Resume placeholder stays visible until a final PDF is added.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
