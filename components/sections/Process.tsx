import { processSteps } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="A simple path from idea to launched work."
            description="The process keeps the project grounded in the business problem, the users, the data, and the launch plan."
            align="center"
          />
        </Reveal>

        <div className="relative mt-10">
          <div className="absolute bottom-0 left-6 top-0 hidden w-px bg-white/10 md:block" aria-hidden="true" />
          <div className="grid gap-3">
            {processSteps.map((step, index) => (
              <Reveal key={step} delay={index * 0.035}>
                <div className="relative rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-5 md:ml-16">
                  <span className="absolute -left-[4.7rem] top-5 hidden h-9 w-9 place-items-center rounded-full border border-sky-200/15 bg-[#0b1626] text-sm font-semibold text-sky-100 md:grid">
                    {index + 1}
                  </span>
                  <p className="text-sm font-semibold text-sky-100 md:hidden">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink-100 md:mt-0">{step}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
