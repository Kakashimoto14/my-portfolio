import type { LucideIcon } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

export type BentoItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  accent?: string;
};

type MagicBentoProps = {
  items: BentoItem[];
  className?: string;
};

export function MagicBento({ items, className = "" }: MagicBentoProps) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <SpotlightCard
          key={item.title}
          className={`min-h-32 p-4 ${item.className ?? ""}`}
          spotlightColor={item.accent ?? "rgba(56, 189, 248, 0.16)"}
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg border border-sky-300/20 bg-sky-300/10 text-sky-200">
              <item.icon size={18} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-100">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-ink-400">{item.description}</p>
            </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
