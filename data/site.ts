export const site = {
  url: "https://kashimoto.xyz",
  name: "Aaron Obsanga",
  fullName: "Yuleen Aaron M. Obsanga",
  alias: "Kakashimoto",
  title: "Aaron Obsanga, web, systems and app developer",
  description:
    "Portfolio of Aaron Obsanga (Kakashimoto), a web, systems and app developer in Rizal, Philippines. Payroll, scheduling, reservation and offline Android apps.",
  location: "Rizal, Philippines",
  email: "obsangayuleen@gmail.com",
  github: "https://github.com/Kakashimoto14",
  facebook: "https://www.facebook.com/aarnobs/",
  /** Set to "/resume.pdf" once the file is in public/. The link stays hidden until then. */
  resume: null as string | null,
  /** Set to your profile URL. The link stays hidden until then. */
  linkedin: null as string | null,
} as const;

export const tabs = [
  { label: "Work", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
