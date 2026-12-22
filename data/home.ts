/** Projects shown on the home page, most relevant to clients first. */
export const featured = ["comport", "suweldopulse", "cafe-pos", "classsync"] as const;

export const services = [
  {
    name: "Business systems",
    body: "Bookings, point of sale, inventory, payroll and reports in one place, with the right access for each person on your team.",
    proof: ["comport", "cafe-pos", "dcart"],
  },
  {
    name: "Websites and web apps",
    body: "Fast, responsive sites and customer portals that work on any phone, from a landing page to a full online store.",
    proof: ["dcart", "attendo"],
  },
  {
    name: "Android and offline apps",
    body: "Installable apps that keep working without a signal and keep their data on the phone.",
    proof: ["suweldopulse", "ironpulse", "laine"],
  },
  {
    name: "APIs and automation",
    body: "The part nobody sees: databases, sign-in, notifications, scheduling logic and the rules that stop bad data getting in.",
    proof: ["classsync", "attendo"],
  },
] as const;

export const steps = [
  { name: "Tell me the problem", body: "Send a few lines about what slows you down today. No technical brief needed." },
  { name: "Agree on the scope", body: "We settle what gets built, the price and the timeline before any code." },
  { name: "Watch it take shape", body: "You get a working preview link early, so changes happen while they are cheap." },
  { name: "Launch and hand over", body: "It goes live on your domain, and you get the source and a walkthrough." },
] as const;
