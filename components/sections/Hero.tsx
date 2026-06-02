import { ArrowRight, Github } from "lucide-react";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { RotatingText } from "@/components/ui/RotatingText";
import { site } from "@/data/site";
import { HeroBackground } from "@/components/visuals/HeroBackground";
import { HeroShowcase } from "@/components/visuals/HeroShowcase";

const rotatingItems = [
  "Business Websites",
  "Custom Web Systems",
  "E-Commerce Platforms",
  "POS Systems",
  "Reservation Portals",
  "SEO-Ready Websites",
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-10 pt-24 sm:pt-28 lg:pb-14">
      <HeroBackground />
      <div className="premium-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <AnimatedContent>
            <div className="max-w-[34rem]">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/68">
                <span className="h-2 w-2 rounded-full bg-white/70" />
                {site.availability}
              </div>

              <h1 className="font-display mt-6 max-w-[12ch] text-[2.9rem] font-semibold tracking-[-0.07em] text-white sm:text-[4.15rem] sm:leading-[0.96] lg:text-[4.5rem]">
                <span className="block">I build</span>
                <RotatingText items={rotatingItems} className="mt-2 block text-white/82" />
                <span className="mt-2 block">for real business workflows.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
                Full-stack web developer for business websites, custom systems, e-commerce, POS,
                reservations, and SEO-ready websites.
              </p>
              <p className="ambient-line mt-5 max-w-xl text-sm leading-7 text-white/42">
                {site.heroCaption}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PremiumButton href="#contact">
                  <span className="flex items-center gap-2">
                    Work With Me
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </PremiumButton>
                <PremiumButton href="#projects" variant="secondary">
                  View Projects
                </PremiumButton>
                <PremiumButton href={site.github} variant="ghost" external>
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    GitHub
                  </span>
                </PremiumButton>
              </div>

              <p className="mt-4 text-sm text-white/38">Resume available soon</p>
            </div>
          </AnimatedContent>

          <AnimatedContent delay={0.08}>
            <HeroShowcase />
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
