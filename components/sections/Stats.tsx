import { BarChart3, Boxes, Rocket, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: "4+", label: "Full-Stack Projects", icon: Boxes },
  { value: "3+", label: "Deployed Web Apps", icon: Rocket },
  { value: "Business", label: "Websites + Custom Systems", icon: BarChart3 },
  { value: "Full Stack", label: "Frontend, Backend, Database, Deployment", icon: ShieldCheck },
];

export function Stats() {
  return (
    <section aria-label="Portfolio proof" className="px-5 py-8 lg:px-8">
      <Reveal>
        <div className="premium-container rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 rounded-2xl bg-white/[0.035] p-4">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-sky-200/15 bg-sky-200/[0.08] text-sky-100">
                  <stat.icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xl font-semibold tracking-tight text-ink-100">{stat.value}</p>
                  <p className="mt-1 text-sm text-ink-400">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
