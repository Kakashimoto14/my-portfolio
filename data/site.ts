export const TODO_CONTACT_EMAIL = "obsangayuleen@gmail.com";

type SiteConfig = {
  name: string;
  role: string;
  title: string;
  description: string;
  email: string;
  github: string;
  linkedin: string;
  facebook: string;
  location: string;
  availability: string;
  resumePath: string;
  resumeReady: boolean;
  heroHeadline: string;
  heroAlternateHeadline: string;
  heroDescription: string;
  heroCaption: string;
};

export const site: SiteConfig = {
  name: "Aaron Obsanga",
  role: "Full-Stack Web Developer",
  title: "Aaron Obsanga | Full-Stack Web Developer for Websites & Custom Systems",
  description:
    "Full-stack web developer building business websites, admin dashboards, e-commerce systems, POS platforms, reservation portals, and SEO-ready web solutions.",
  email: "obsangayuleen@gmail.com",
  github: "https://github.com/Kakashimoto14",
  linkedin: "#",
  facebook: "https://www.facebook.com/aarnobs/",
  location: "Rizal, Philippines",
  availability: "Available for freelance projects and developer opportunities",
  resumePath: "/resume.pdf",
  resumeReady: false,
  heroHeadline: "Full-stack web developer for business websites and custom web systems.",
  heroAlternateHeadline: "I build websites and systems that help businesses work smarter.",
  heroDescription:
    "I create responsive websites, admin dashboards, e-commerce systems, POS platforms, reservation portals, and SEO-ready web solutions built around real workflows.",
  heroCaption: "Built for real workflows, not scattered spreadsheets and manual handoffs.",
};

export const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Services", href: "#services", id: "services" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
  { label: "Resume", href: "#opportunities", id: "opportunities" },
] as const;

export const proofItems = [
  {
    value: "4+",
    label: "Full-Stack Projects",
    detail: "Systems for reservations, commerce, POS, and business websites",
  },
  {
    value: "3+",
    label: "Deployed Web Apps",
    detail: "Live products built around real workflows",
  },
  {
    value: "Business Websites + Custom Systems",
    label: "Delivery Focus",
    detail: "Frontend, backend, database, and launch support",
  },
  {
    value: "Employer and Client Ready",
    label: "Positioning",
    detail: "Clear communication, practical systems, and production-minded UI",
  },
] as const;

export const contactProjectTypes = [
  "Business Website",
  "SEO Website",
  "Custom System",
  "E-Commerce",
  "POS System",
  "Reservation System",
  "Maintenance",
  "Developer Opportunity",
] as const;

export const contactBudgetRanges = [
  "Not sure yet",
  "PHP 5,000-PHP 10,000",
  "PHP 10,000-PHP 25,000",
  "PHP 25,000-PHP 50,000",
  "PHP 50,000+",
] as const;

export const contactTimelines = [
  "Not sure yet",
  "As soon as possible",
  "Within 2-4 weeks",
  "Within 1-2 months",
  "Flexible timeline",
] as const;
