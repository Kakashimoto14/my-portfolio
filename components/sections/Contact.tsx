"use client";

import { Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const projectTypes = [
  "Business Website",
  "SEO Website",
  "Custom System",
  "E-Commerce",
  "POS System",
  "Reservation System",
  "Maintenance",
  "Developer Opportunity",
];

const budgetRanges = [
  "Not sure yet",
  "\u20B15,000 - \u20B110,000",
  "\u20B110,000 - \u20B125,000",
  "\u20B125,000 - \u20B150,000",
  "\u20B150,000+",
];

const timelines = [
  "Not sure yet",
  "As soon as possible",
  "Within 2-4 weeks",
  "Within 1-2 months",
  "Flexible timeline",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="px-5 py-16 lg:px-8 lg:py-20">
      <div className="premium-container">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Contact"
                  title="Have a website or system idea?"
                  description="Tell me what you need built, what problem it should solve, and your target timeline."
                />

                <div className="mt-7 grid gap-3">
                  <ContactLink
                    icon={<Mail size={18} aria-hidden="true" />}
                    label="Email"
                    value={site.email}
                    href={`mailto:${site.email}`}
                  />
                  <ContactLink
                    icon={<Github size={18} aria-hidden="true" />}
                    label="GitHub"
                    value="github.com/Kakashimoto14"
                    href={site.github}
                  />
                  <ContactLink
                    icon={<Linkedin size={18} aria-hidden="true" />}
                    label="LinkedIn"
                    value="Add LinkedIn profile URL"
                    href={site.linkedin}
                    placeholder
                  />
                  <ContactLink
                    icon={<MessageCircle size={18} aria-hidden="true" />}
                    label="Facebook / Messenger"
                    value="Add Facebook or Messenger link"
                    href={site.facebook}
                    placeholder
                  />
                </div>

                <a
                  href={`mailto:${site.email}`}
                  className="mt-5 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink-100 transition hover:border-sky-200/[0.35] hover:bg-white/[0.07]"
                >
                  Email fallback
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <form
                className="rounded-[1.75rem] border border-white/10 bg-[#0d1a2b] p-5 sm:p-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                }}
              >
                {/* TODO: Connect this form to Formspree, Resend, EmailJS, or a backend API route before production use. */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name">
                    <input name="name" type="text" autoComplete="name" className={fieldClassName} placeholder="Your name" />
                  </Field>
                  <Field label="Email">
                    <input name="email" type="email" autoComplete="email" className={fieldClassName} placeholder="you@example.com" />
                  </Field>
                  <Field label="Project Type">
                    <select name="projectType" className={fieldClassName} defaultValue="">
                      <option value="" disabled>
                        Select project type
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Budget Range">
                    <select name="budget" className={fieldClassName} defaultValue="">
                      <option value="" disabled>
                        Select budget range
                      </option>
                      {budgetRanges.map((range) => (
                        <option key={range}>{range}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Timeline" className="sm:col-span-2">
                    <select name="timeline" className={fieldClassName} defaultValue="">
                      <option value="" disabled>
                        Select target timeline
                      </option>
                      {timelines.map((timeline) => (
                        <option key={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Message" className="mt-4">
                  <textarea
                    name="message"
                    rows={6}
                    className={`${fieldClassName} resize-y`}
                    placeholder="Tell me about the website, system, role, or workflow you want to build."
                  />
                </Field>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-200 px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-white sm:w-auto"
                  >
                    <Send size={17} aria-hidden="true" />
                    Send Inquiry
                  </button>
                  <p className="text-xs leading-5 text-ink-500">
                    Preview mode: this form does not send yet. Use email fallback for now.
                  </p>
                </div>

                {submitted ? (
                  <p className="mt-4 rounded-2xl border border-emerald-200/20 bg-emerald-200/[0.08] px-4 py-3 text-sm text-emerald-100">
                    Form preview submitted locally. Connect a form service or backend API before production use.
                  </p>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const fieldClassName =
  "mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition focus:border-sky-200";

type FieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

function Field({ label, children, className = "" }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-ink-200">{label}</span>
      {children}
    </label>
  );
}

type ContactLinkProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  placeholder?: boolean;
};

function ContactLink({ icon, label, value, href, placeholder = false }: ContactLinkProps) {
  const content = (
    <>
      <span className="grid h-11 w-11 place-items-center rounded-full border border-sky-200/15 bg-sky-200/[0.08] text-sky-100">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-ink-100">{label}</span>
        <span className="block text-sm text-ink-400">{value}</span>
      </span>
    </>
  );

  if (placeholder) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-sky-200/[0.35] hover:bg-white/[0.055]"
    >
      {content}
    </a>
  );
}
