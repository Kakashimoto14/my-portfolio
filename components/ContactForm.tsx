"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { buildMailto, type ContactResponse, type FieldErrors, inquiryKinds, isInquiryKind, LIMITS, validateContact } from "@/lib/contact";

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "failed"; message: string; mailto: string };

const failureText: Record<string, string> = {
  bad_request: "The form could not be sent from this page.",
  rate_limited: "Too many messages from this connection. Wait 10 minutes, or email me directly.",
  not_configured: "This form can't deliver messages yet.",
  delivery_failed: "The message didn't go through.",
  offline: "You're offline. Your message is still here, so you can send it when you reconnect.",
};

export function ContactForm() {
  const requested = useSearchParams().get("for");
  const initialKind = isInquiryKind(requested) ? requested : "project";
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function showErrors(fields: FieldErrors) {
    setErrors(fields);
    const first = (["kind", "name", "email", "message"] as const).find((key) => fields[key]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;

    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const result = validateContact(values);
    if (!result.success) {
      setStatus({ state: "idle" });
      showErrors(result.fields);
      return;
    }

    setErrors({});
    setStatus({ state: "sending" });
    const fail = (code: string) =>
      setStatus({
        state: "failed",
        message: failureText[code] ?? "The message didn't go through.",
        mailto: buildMailto(site.email, result.data),
      });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: values.website }),
        signal: AbortSignal.timeout(20_000),
      });
      const body = (await response.json()) as ContactResponse;
      if (body.ok) {
        formRef.current?.reset();
        setStatus({ state: "sent" });
      } else if (body.code === "invalid") {
        setStatus({ state: "idle" });
        showErrors(body.fields);
      } else {
        fail(body.code);
      }
    } catch {
      fail(navigator.onLine ? "delivery_failed" : "offline");
    }
  }

  const describe = (key: keyof FieldErrors) =>
    errors[key] ? { "aria-invalid": true as const, "aria-describedby": `${key}-error` } : {};

  const errorFor = (key: keyof FieldErrors) =>
    errors[key] && (
      <p id={`${key}-error`} className="text-danger mt-1.5">
        {errors[key]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
      <fieldset>
        <legend className="mb-1.5 font-medium">What is this about?</legend>
        <div className="flex flex-wrap gap-2">
          {inquiryKinds.map((kind) => (
            <label
              key={kind.value}
              className="border-edge text-soft hover:text-paper has-checked:border-accent has-checked:bg-raised has-checked:text-paper has-focus-visible:outline-accent inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3"
            >
              <input
                type="radio"
                name="kind"
                value={kind.value}
                defaultChecked={kind.value === initialKind}
                className="accent-accent size-4 outline-none"
              />
              {kind.label}
            </label>
          ))}
        </div>
        {errorFor("kind")}
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-medium">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required maxLength={LIMITS.name} className="field" {...describe("name")} />
          {errorFor("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            className="field"
            {...describe("email")}
          />
          {errorFor("email")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block font-medium">
          What do you need, and by when?
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          maxLength={LIMITS.message}
          className="field block resize-y"
          {...describe("message")}
        />
        {errorFor("message")}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.state === "sending"} className="button button-solid min-w-36 cursor-pointer">
          {status.state === "sending" ? "Sending" : "Send message"}
        </button>
        <div role="status" className="min-w-0 flex-1 basis-64">
          {status.state === "sent" && <p>Message sent. I&rsquo;ll reply to your email.</p>}
          {status.state === "failed" && (
            <p>
              {status.message}{" "}
              <a href={status.mailto} className="underline underline-offset-4">
                Open it in your email app
              </a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
