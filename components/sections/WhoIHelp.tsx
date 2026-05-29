import { Building2, GraduationCap, Store, Workflow } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const audiences = [
  {
    icon: Building2,
    title: "Small Businesses",
    items: ["Business websites", "Local SEO setup", "Contact and inquiry pages"],
  },
  {
    icon: Store,
    title: "Stores and Food Businesses",
    items: ["E-commerce systems", "POS workflows", "Inventory and order tracking"],
  },
  {
    icon: GraduationCap,
    title: "Schools and Organizations",
    items: ["Reservation systems", "Admin dashboards", "Role-based portals"],
  },
  {
    icon: Workflow,
    title: "Custom Workflow Systems",
    items: ["CRUD dashboards", "Reports", "User roles", "Database-backed records"],
  },
];

export function WhoIHelp() {
  return (
    <section className="premium-section">
      <div className="premium-container">
        <Reveal>
          <SectionHeading
            eyebrow="Who I Help"
            title="Web solutions for businesses, schools, and organizations."
            description="The portfolio is built around practical use cases: visibility, ordering, reservations, dashboards, records, and reports."
            align="center"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {audiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 0.04}>
              <SpotlightCard className="h-full p-5" spotlightColor="rgba(56, 189, 248, 0.12)">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200">
                  <audience.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-100">{audience.title}</h3>
                <ul className="mt-4 space-y-2">
                  {audience.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-ink-300">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-sky-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
