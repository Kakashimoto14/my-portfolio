import { Globe, LayoutTemplate, Settings2, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

const iconMap = [LayoutTemplate, Globe, Settings2, Wrench] as const;

export function Services() {
  return (
    <section id="services" className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeader
            eyebrow="Services"
            title="Minimal delivery structure, built around business goals instead of feature bloat."
            description="The offer stays simple: clear business websites, SEO-ready structure, practical systems, and support after launch."
          />
        </Reveal>

        <div className="mt-10 space-y-6">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <ServiceCard service={service} icon={iconMap[index]} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-10 text-sm text-white/52">
            Need a website or system? Let&apos;s discuss your project.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
