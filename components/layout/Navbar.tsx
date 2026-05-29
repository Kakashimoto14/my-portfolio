"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Services", href: "#services", id: "services" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.16, 0.32, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[3.75rem] max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#091524]/80 px-4 shadow-[0_16px_45px_rgba(2,6,23,0.22)] backdrop-blur-2xl lg:px-5"
      >
        <Link href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-sky-200/25 bg-sky-200/10 text-sm font-bold text-sky-100">
            AO
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-ink-100">Aaron Obasanga</span>
            <span className="block text-xs text-ink-400">Full-stack developer</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                active === item.id ? "bg-white/[0.08] text-sky-100" : "text-ink-400 hover:bg-white/[0.045] hover:text-ink-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            href="#contact"
            className="inline-flex rounded-full bg-sky-200 px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-white"
          >
            Work With Me
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-100 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/10 bg-[#091524]/95 p-3 shadow-card backdrop-blur-2xl lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-2xl px-3 py-3 text-sm font-medium transition ${
                active === item.id ? "bg-white/[0.08] text-sky-100" : "text-ink-300 hover:bg-white/5 hover:text-ink-100"
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="mt-2 block rounded-2xl bg-sky-200 px-4 py-3 text-center text-sm font-semibold text-ink-950"
            onClick={() => setOpen(false)}
          >
            Work With Me
          </Link>
        </div>
      ) : null}
    </header>
  );
}
