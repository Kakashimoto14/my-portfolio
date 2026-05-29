type AuroraProps = {
  className?: string;
};

export function Aurora({ className = "" }: AuroraProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan-400/[0.18] blur-3xl motion-safe:animate-[auroraDrift_14s_ease-in-out_infinite]" />
      <div className="absolute left-1/3 top-16 h-80 w-80 rounded-full bg-blue-500/[0.12] blur-3xl motion-safe:animate-[auroraDrift_18s_ease-in-out_infinite_reverse]" />
      <div className="absolute right-0 top-6 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl motion-safe:animate-[auroraPulse_12s_ease-in-out_infinite]" />
      <div className="noise-overlay absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
