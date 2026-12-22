"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, tabs } from "@/data/site";

function isCurrent(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" || pathname.startsWith("/work") : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-line md:glass border-b md:sticky md:top-0 md:z-20">
      <div className="mx-auto flex h-14 max-w-[96rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-semibold">
          {site.name}
          <span className="text-dim hidden font-normal lg:inline">{site.alias}</span>
        </Link>

        {/* One navigation: a bar at the bottom on phones, inline from tablet up. */}
        <nav
          aria-label="Main"
          className="border-line max-md:glass max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-20 max-md:border-t max-md:px-4 max-md:pt-2 max-md:pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
        >
          <ul className="flex gap-1">
            {tabs.map((tab) => {
              const current = isCurrent(pathname, tab.href);
              return (
                <li key={tab.href} className="max-md:flex-1">
                  <Link
                    href={tab.href}
                    aria-current={current ? (pathname === tab.href ? "page" : "true") : undefined}
                    className={`flex min-h-11 items-center justify-center rounded-lg px-4 font-medium transition-colors ${
                      current ? "bg-raised text-paper" : "text-soft hover:text-paper"
                    }`}
                  >
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={site.github}
          className="text-soft hover:text-paper inline-flex min-h-11 items-center underline decoration-[var(--color-edge)] underline-offset-4 transition-colors"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
