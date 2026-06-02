type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignmentClassName =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignmentClassName}>
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-white/45">
        {eyebrow}
      </p>
      <h2 className="font-display mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.02]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-white/62 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
