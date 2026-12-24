import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { LightWord } from "@/components/motion/LightWord";
import { MotionToggle } from "@/components/motion/MotionToggle";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Start a freelance project or talk about an internship with ${site.name}.`,
  path: "/contact",
});

const links = [
  { label: "Email", text: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", text: "Kakashimoto14", href: site.github },
  { label: "Facebook", text: "aarnobs", href: site.facebook },
  ...(site.linkedin ? [{ label: "LinkedIn", text: site.name, href: site.linkedin }] : []),
];

export default function ContactPage() {
  return (
    <div className="contact grid flex-1 content-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <LightWord word="HELLO" />
      <div className="flex flex-col gap-6">
        <h1 className="display text-[clamp(2.5rem,1.6rem+3vw,4.25rem)]">Tell me what you need.</h1>
        <p className="text-soft max-w-[52ch]">
          I&rsquo;m open to freelance projects and internships. A few lines about the problem and your deadline is
          enough to start, and I&rsquo;ll reply by email.
        </p>
        <dl className="border-line border-t">
          {links.map((link) => (
            <div key={link.label} className="border-line grid grid-cols-[4.75rem_1fr] sm:grid-cols-[6.5rem_1fr] items-center gap-4 border-b">
              <dt className="text-dim">{link.label}</dt>
              <dd className="min-w-0">
                <a
                  href={link.href}
                  className="inline-flex min-h-11 max-w-full items-center underline decoration-[var(--color-edge)] underline-offset-4 [overflow-wrap:anywhere] hover:decoration-current"
                >
                  {link.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <MotionToggle className="self-start" />
      </div>
      {/* The form reads ?for= from the address, which is only known in the browser. */}
      <Suspense fallback={<div className="min-h-[32rem]" />}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
