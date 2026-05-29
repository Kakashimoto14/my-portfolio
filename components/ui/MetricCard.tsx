import type { LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

type MetricCardProps = {
  icon: LucideIcon;
  value: string;
  label: string;
  detail: string;
};

export function MetricCard({ icon: Icon, value, label, detail }: MetricCardProps) {
  return (
    <SpotlightCard className="h-full p-5" spotlightColor="rgba(56, 189, 248, 0.14)">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-semibold tracking-tight text-ink-100">{value}</p>
          <p className="mt-2 text-sm font-semibold text-ink-200">{label}</p>
          <p className="mt-2 text-sm leading-6 text-ink-400">{detail}</p>
        </div>
        <div className="grid h-10 w-10 flex-none place-items-center rounded-lg border border-sky-300/20 bg-sky-300/10 text-sky-200">
          <Icon size={18} aria-hidden="true" />
        </div>
      </div>
    </SpotlightCard>
  );
}
