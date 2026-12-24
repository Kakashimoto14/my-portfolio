import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { archiveOrder, evidence, heroApps, services } from "../data/home";
import { getNeighbors, getProject, getShareImage, projects } from "../data/projects";
import { buildMailto, validateContact } from "../lib/contact";
import { calculatePay } from "../lib/pay";
import { homeShareImage } from "../lib/metadata";
import { createRateLimiter } from "../lib/rate-limit";
import { classes, clashingIds, solve } from "../lib/solver";
import { projectsUsing, stackGroups } from "../lib/stack";

describe("project data", () => {
  it("has unique slugs, real images and valid covers", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const project of projects) {
      for (const screen of project.screens) expect(existsSync(`public${screen.src}`), screen.src).toBe(true);
      for (const index of project.cover) expect(project.screens[index], project.slug).toBeDefined();
      for (const link of project.links) expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it("has a link preview image for every project", () => {
    for (const { url } of [homeShareImage, ...projects.map(getShareImage)]) expect(existsSync(`public${url}`), url).toBe(true);
  });

  it("only points the home page at projects that exist", () => {
    for (const slug of services.flatMap((s) => [...s.proof])) expect(getProject(slug), slug).toBeDefined();
    for (const app of heroApps) {
      expect(getProject(app.slug)?.screens[app.screen]?.device, app.slug).toBe("phone");
    }
    for (const { href } of evidence.flatMap((item) => [...item.links])) {
      if (href.startsWith("/work/")) expect(getProject(href.slice(6)), href).toBeDefined();
    }
    for (const { screen } of services) expect(getProject(screen.slug)?.screens[screen.index]).toBeDefined();
    expect([...archiveOrder].sort()).toEqual(projects.map((p) => p.slug).sort());
  });

  it("wraps previous and next at both ends", () => {
    expect(getNeighbors(projects[0]!.slug).previous).toBe(projects.at(-1));
    expect(getNeighbors(projects.at(-1)!.slug).next).toBe(projects[0]);
  });

  it("only lists tools that a project uses", () => {
    for (const tool of stackGroups.flatMap((g) => g.items)) expect(projectsUsing(tool, projects), tool).not.toHaveLength(0);
  });
});

describe("contact validation", () => {
  const valid = { name: " Ana ", email: "ana@example.com", kind: "project", message: "Hello there, Aaron." };

  it("trims and accepts a valid message", () => {
    expect(validateContact(valid)).toEqual({ success: true, data: { ...valid, name: "Ana" } });
  });

  it("reports each bad field", () => {
    const result = validateContact({ name: "", email: "nope", message: "short" });
    expect(result.success === false && Object.keys(result.fields).sort()).toEqual(["email", "kind", "message", "name"]);
  });

  it("rejects line breaks in the name and non-object input", () => {
    expect(validateContact({ ...valid, name: "Ana\r\nBcc: x@example.com" }).success).toBe(false);
    expect(validateContact(null).success).toBe(false);
  });

  it("encodes the email fallback", () => {
    expect(buildMailto("a@b.co", { name: "Ana", kind: "internship", message: "Hi & bye" })).toBe(
      "mailto:a@b.co?subject=Internship%3A%20Ana&body=Hi%20%26%20bye",
    );
  });
});

describe("rate limiter", () => {
  it("blocks after the limit and frees up after the window", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(check("a", 0).allowed).toBe(true);
    expect(check("a", 100).allowed).toBe(true);
    expect(check("a", 200)).toEqual({ allowed: false, retryAfterSeconds: 1 });
    expect(check("b", 200).allowed).toBe(true);
    expect(check("a", 1001).allowed).toBe(true);
  });
});

/** Expected values come from SuweldoPulse's own engine tests. */
describe("pay demo", () => {
  const shift = (startHour: number, hours: number, rate: number, multiplier = 1, nextDayMultiplier = multiplier) =>
    calculatePay({ start: startHour * 60, length: hours * 60, rate, multiplier, nextDayMultiplier });

  it("adds night differential across midnight", () => {
    expect(shift(22, 6, 73.75)).toMatchObject({ night: 44.25, total: 486.75, nightMinutes: 360 });
  });

  it("changes the holiday rate at midnight", () => {
    expect(shift(22, 6, 100, 1.3, 2)).toMatchObject({ night: 106, total: 1166 });
  });

  it("uses different overtime rates on regular days and holidays", () => {
    expect(shift(8, 10, 100).total).toBe(1050);
    expect(shift(8, 10, 100, 2).total).toBe(2120);
  });
});

describe("timetable demo", () => {
  it("always finds a timetable without clashes", () => {
    for (let run = 0; run < 200; run++) {
      const result = solve();
      expect(result).not.toBeNull();
      expect(Object.keys(result!.timetable)).toHaveLength(classes.length);
      expect(clashingIds(result!.timetable).size).toBe(0);
    }
  });
});
