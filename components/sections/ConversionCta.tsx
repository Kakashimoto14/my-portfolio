import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

type ConversionCtaProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function ConversionCta({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: ConversionCtaProps) {
  return (
    <section className="px-6 py-8 lg:px-8">
      <Reveal>
        <div className="premium-container flex flex-col justify-between gap-5 rounded-3xl border border-sky-300/[0.18] bg-sky-300/[0.08] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink-100">{title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-400">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <MagneticButton className="inline-flex rounded-xl bg-accent-blue px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-sky-300">
              <Link href={primaryHref} className="inline-flex items-center gap-2">
                {primaryLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </MagneticButton>
            {secondaryLabel && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-300/35"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
