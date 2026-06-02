import { Reveal } from "@/components/ui/Reveal";
import { proofItems } from "@/data/site";

export function Stats() {
  return (
    <section className="pb-2">
      <div className="premium-container">
        <Reveal>
          <div className="section-rule pt-5">
            <div className="grid gap-6 border-y border-white/10 py-6 lg:grid-cols-4 lg:gap-8">
              {proofItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`space-y-2 lg:pl-0 ${index > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""}`}
                >
                  <p className="font-display text-xl font-semibold tracking-[-0.05em] text-white">
                    {item.value}
                  </p>
                  <p className="text-sm font-medium text-white/88">{item.label}</p>
                  <p className="text-sm leading-6 text-white/48">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
