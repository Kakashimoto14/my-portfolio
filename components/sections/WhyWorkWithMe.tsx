import { CheckCircle2 } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  "I build around real workflows, not just pages.",
  "I can handle frontend, backend, database, and deployment.",
  "I understand business websites and custom systems.",
  "I care about responsive design, usability, and SEO basics.",
  "I document systems clearly.",
  "I improve based on testing and user feedback.",
];

export function WhyWorkWithMe() {
  return (
    <section className="premium-section">
      <div className="premium-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Why Work With Me"
            title="Practical delivery, not just a polished screen."
            description="I approach websites and systems as tools that should make a business or organization easier to understand, manage, and improve."
          />
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason} delay={index * 0.035}>
              <SpotlightCard className="h-full p-5" spotlightColor="rgba(34, 197, 94, 0.11)">
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-300" aria-hidden="true" />
                  <p className="text-sm leading-6 text-ink-200">{reason}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
