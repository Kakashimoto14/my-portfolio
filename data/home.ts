/** Phone screens in the introduction, in order: project slug and screen index. */
export const heroApps = [
  { slug: "suweldopulse", screen: 0 },
  { slug: "classsync", screen: 6 },
  { slug: "klipzu", screen: 0 },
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
  "laine",
  "klipzu",
  "attendo",
  "dcart",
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
    proof: ["suweldopulse", "ironpulse", "laine", "klipzu"],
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

/** What someone hiring usually wants to know, answered with work they can open. */
export const evidence = [
  {
    question: "what was your part?",
    answer: "All of it. I made every project here on my own, from the first screen to the release.",
    links: [{ label: "All nine projects", href: "/work" }],
  },
  {
    question: "has anyone looked at it?",
    answer:
      "I showed ComPort and ClassSync to my teachers. They were impressed, and they think both could be used next semester because they deal with schedule conflicts.",
    links: [
      { label: "ComPort", href: "/work/comport" },
      { label: "ClassSync", href: "/work/classsync" },
    ],
  },
  {
    question: "does it ship?",
    answer: "Every product here has a live site or an Android release that you can open today.",
    links: [
      { label: "SuweldoPulse", href: "/work/suweldopulse" },
      { label: "IronPulse", href: "/work/ironpulse" },
    ],
  },
  {
    question: "is there a real backend?",
    answer: "ClassSync builds timetables with a constraint solver behind a FastAPI gateway. D'Cart runs on Express, Prisma and PostgreSQL.",
    links: [
      { label: "ClassSync", href: "/work/classsync" },
      { label: "D'Cart", href: "/work/dcart" },
    ],
  },
  {
    question: "is it tested?",
    answer: "Laine's build checks prediction ranges, accessibility and privacy rules. Klipzu's releases are built and signed by GitHub Actions.",
    links: [
      { label: "Laine", href: "/work/laine" },
      { label: "Klipzu", href: "/work/klipzu" },
    ],
  },
  {
    question: "can i read the code?",
    answer: "Yes. The source of every project here is public, and so is the source of this site.",
    links: [{ label: "GitHub", href: "https://github.com/Kakashimoto14" }],
  },
] as const;
