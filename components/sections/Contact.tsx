"use client";

import { Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  TODO_CONTACT_EMAIL,
  contactBudgetRanges,
  contactProjectTypes,
  contactTimelines,
  site,
} from "@/data/site";

type StatusMessage = {
  type: "idle" | "warning" | "success";
  text: string;
};

const fieldClassName =
  "mt-2 w-full rounded-[1.2rem] border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-white/28 transition focus:border-white/20";

export function Contact() {
  const [statusMessage, setStatusMessage] = useState<StatusMessage>({
    type: "idle",
    text: "Preview mode: a real backend endpoint is not connected yet.",
  });

  const canUseEmailFallback = useMemo(
    () => site.email.length > 0 && site.email !== TODO_CONTACT_EMAIL,
    [],
  );

  function handleSubmit(formData: FormData) {
    if (!canUseEmailFallback) {
      setStatusMessage({
        type: "warning",
        text: "Replace the placeholder email in data/site.ts to enable the mailto fallback for this form.",
      });
      return;
    }

    const subject = `[Portfolio Inquiry] ${String(formData.get("projectType") || "New project")}`;
    const body = [
      `Name: ${String(formData.get("name") || "")}`,
      `Email: ${String(formData.get("email") || "")}`,
      `Project Type: ${String(formData.get("projectType") || "")}`,
      `Budget Range: ${String(formData.get("budget") || "")}`,
      `Timeline: ${String(formData.get("timeline") || "")}`,
      "",
      `Message:`,
      `${String(formData.get("message") || "")}`,
    ].join("\n");

    const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setStatusMessage({
      type: "success",
      text: "Email draft opened. Replace the placeholder contact details with your real email before publishing.",
    });
  }

  return (
    <section id="contact" className="premium-section">
      <div className="premium-container">
        <div className="section-rule pt-5">
          <div className="grid gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-10">
            <Reveal>
              <div>
                <SectionHeader
                  eyebrow="Contact"
                  title="Have a website or system idea?"
                  description="Tell me what you need built, what problem it should solve, and your target timeline."
                />

                <div className="mt-7 grid gap-3">
                  <ContactLink
                    icon={<Mail className="h-4 w-4" />}
                    label="Email"
                    value={canUseEmailFallback ? site.email : "Add your email in data/site.ts"}
                    href={`mailto:${site.email}`}
                    placeholder={!canUseEmailFallback}
                  />
                  <ContactLink
                    icon={<Github className="h-4 w-4" />}
                    label="GitHub"
                    value="github.com/Kakashimoto14"
                    href={site.github}
                  />
                  <ContactLink
                    icon={<Linkedin className="h-4 w-4" />}
                    label="LinkedIn"
                    value={site.linkedin === "#" ? "Add LinkedIn profile URL" : site.linkedin}
                    href={site.linkedin}
                    placeholder={site.linkedin === "#"}
                  />
                  <ContactLink
                    icon={<MessageCircle className="h-4 w-4" />}
                    label="Facebook / Messenger"
                    value={site.facebook === "#" ? "Add Facebook or Messenger link" : site.facebook}
                    href={site.facebook}
                    placeholder={site.facebook === "#"}
                  />
                </div>

                <p className="mt-5 text-sm leading-7 text-white/44">
                  {/* TODO: Replace placeholder contact links in data/site.ts before production deployment. */}
                  If you want this form to open a real email draft today, replace the placeholder
                  email in <code>data/site.ts</code>.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <form className="rounded-[1.7rem] border border-white/10 bg-[#050505] p-5 sm:p-6" action={handleSubmit}>
                {/* TODO: Connect this form to Formspree, Resend, EmailJS, or a backend API route before production use. */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name">
                    <input
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={fieldClassName}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={fieldClassName}
                      placeholder="you@example.com"
                    />
                  </Field>
                  <Field label="Project Type">
                    <select name="projectType" className={fieldClassName} defaultValue="" required>
                      <option value="" disabled>
                        Select project type
                      </option>
                      {contactProjectTypes.map((projectType) => (
                        <option key={projectType}>{projectType}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Budget Range">
                    <select name="budget" className={fieldClassName} defaultValue="" required>
                      <option value="" disabled>
                        Select budget range
                      </option>
                      {contactBudgetRanges.map((budgetRange) => (
                        <option key={budgetRange}>{budgetRange}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Timeline" className="sm:col-span-2">
                    <select name="timeline" className={fieldClassName} defaultValue="" required>
                      <option value="" disabled>
                        Select target timeline
                      </option>
                      {contactTimelines.map((timeline) => (
                        <option key={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Message" className="mt-4">
                  <textarea
                    required
                    name="message"
                    rows={6}
                    className={`${fieldClassName} resize-y`}
                    placeholder="Tell me what you need built, what workflow it should support, and your target timeline."
                  />
                </Field>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" />
                    Open Email Draft
                  </button>
                  <p className="max-w-sm text-xs leading-6 text-white/38">
                    Honest preview mode: no fake success states, and no hidden backend yet.
                  </p>
                </div>

                <div
                  className={`mt-5 rounded-[1.4rem] border px-4 py-3 text-sm ${
                    statusMessage.type === "success"
                      ? "border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-100"
                      : statusMessage.type === "warning"
                        ? "border-amber-300/20 bg-amber-300/[0.08] text-amber-100"
                        : "border-white/10 bg-white/[0.03] text-white/50"
                  }`}
                >
                  {statusMessage.text}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

function Field({ label, children, className = "" }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-white/84">{label}</span>
      {children}
    </label>
  );
}

type ContactLinkProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  placeholder?: boolean;
};

function ContactLink({
  icon,
  label,
  value,
  href,
  placeholder = false,
}: ContactLinkProps) {
  const content = (
    <>
      <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/72">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-white">{label}</span>
        <span className="mt-1 block text-sm text-white/54">{value}</span>
      </span>
    </>
  );

  if (placeholder) {
    return (
      <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.025] p-4">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.025] p-4 transition hover:border-white/18 hover:bg-white/[0.04]"
    >
      {content}
    </a>
  );
}
