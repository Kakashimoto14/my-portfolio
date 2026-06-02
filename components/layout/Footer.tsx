import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="premium-container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
            {site.name}
          </p>
          <p className="mt-3 text-sm leading-7 text-white/54">
            Full-stack web developer building clean websites and custom systems with practical,
            business-ready thinking.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
            {navigation
              .filter((item) => item.id !== "home")
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/48 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
          </nav>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium text-white/72 transition hover:border-white/18 hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium text-white/72 transition hover:border-white/18 hover:text-white"
            >
              Back to top
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
