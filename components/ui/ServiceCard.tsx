import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
};

export function ServiceCard({ service, icon: Icon, index }: ServiceCardProps) {
  return (
    <article className="section-rule pt-5">
      <div className="grid gap-4 lg:grid-cols-[0.26fr_0.74fr] lg:gap-6">
        <div className="flex items-start gap-4">
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.26em] text-white/34">
            0{index + 1}
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10">
            <Icon className="h-4 w-4 text-white/68" />
          </span>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
            {service.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/58">{service.description}</p>
          <p className="mt-4 text-sm leading-7 text-white/44">{service.includes.join(" · ")}</p>
        </div>
      </div>
    </article>
  );
}
