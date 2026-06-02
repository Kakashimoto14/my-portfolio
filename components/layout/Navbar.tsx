"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { navigation, site } from "@/data/site";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.16, 0.4, 0.72],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[3.75rem] max-w-[78rem] items-center justify-between rounded-full border border-white/10 bg-black/78 px-4 backdrop-blur-xl sm:px-5"
        >
          <a href="#home" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[0.7rem] font-semibold text-white">
              AO
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-white">{site.name}</span>
              <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-white/35">
                {site.role}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                    isActive
                      ? "bg-white/[0.08] text-white"
                      : "text-white/46 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <PremiumButton href="#contact" variant="primary" className="min-h-10 px-4 py-2 text-xs uppercase tracking-[0.12em]">
              Work With Me
            </PremiumButton>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            {isMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </nav>

        {isMenuOpen ? (
          <div className="mx-auto mt-3 max-w-[78rem] rounded-[1.6rem] border border-white/10 bg-black/92 p-3 backdrop-blur-xl lg:hidden">
            <div className="grid gap-1">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-white/[0.08] text-white"
                        : "text-white/62 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <PremiumButton href="#contact" variant="primary" className="mt-3 w-full">
              Work With Me
            </PremiumButton>
          </div>
        ) : null}
      </header>
    </>
  );
}
