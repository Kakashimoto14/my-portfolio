import { ArrowUp, Github } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";

const footerLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 lg:px-8">
      <div className="premium-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink-100">{site.name}</p>
          <p className="mt-1 max-w-xl text-sm text-ink-400">
            Full-stack web developer building practical websites and custom systems for real workflows.
          </p>
          <p className="mt-2 text-xs text-ink-500">Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-ink-400 transition hover:text-ink-100">
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-300 transition hover:border-sky-200/[0.35] hover:text-sky-100"
            aria-label="Open Aaron Obasanga GitHub profile"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <Link
            href="#home"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-300 transition hover:border-sky-200/[0.35] hover:text-sky-100"
            aria-label="Back to top"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
