/** Phone screens in the introduction, in order: a project's slug and screen index, or an app without a project page. */
export const heroApps = [
  { slug: "suweldopulse", screen: 0 },
  { slug: "classsync", screen: 6 },
  {
    name: "Klipzu",
    kind: "Video, music and photo saver",
    src: "/projects/klipzu-android.webp",
    href: "https://github.com/Kakashimoto14/Klipzu/releases/latest",
  },
  { slug: "ironpulse", screen: 1 },
  { slug: "attendo", screen: 3 },
  { slug: "laine", screen: 0 },
] as const;

/** The first two are the large tiles. */
export const archiveOrder = [
  "classsync",
  "suweldopulse",
  "comport",
  "ironpulse",
  "cafe-pos",
  "attendo",
  "dcart",
  "laine",
] as const;

export const services = [
  {
    name: "business systems",
    body: "Bookings, point of sale, inventory, payroll and reports in one place, with the right access for each person on your team.",
    proof: ["cafe-pos", "comport", "dcart"],
    screen: { slug: "cafe-pos", index: 0 },
  },
  {
    name: "sites & web apps",
    body: "Fast, responsive sites and customer portals that work on any phone, from a landing page to a full online store.",
    proof: ["dcart", "attendo"],
    screen: { slug: "dcart", index: 0 },
  },
  {
    name: "android apps",
    body: "Installable apps that keep working without a signal and keep their data on the phone.",
    proof: ["suweldopulse", "ironpulse", "laine"],
    screen: { slug: "ironpulse", index: 0 },
  },
  {
    name: "apis & automation",
    body: "The part nobody sees: databases, sign-in, notifications, scheduling logic and the rules that keep bad data out.",
    proof: ["classsync", "attendo"],
    screen: { slug: "classsync", index: 3 },
  },
] as const;

export const steps = [
  { name: "tell me the problem", body: "Send a few lines about what slows you down today. No technical brief needed." },
  { name: "agree on the scope", body: "We settle what gets built, the price and the timeline before any code." },
  { name: "watch it take shape", body: "You get a working preview link early, so changes happen while they are cheap." },
  { name: "launch and hand over", body: "It goes live on your domain, and you get the source and a walkthrough." },
] as const;
