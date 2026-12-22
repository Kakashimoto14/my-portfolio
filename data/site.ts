export const site = {
  url: "https://kashimoto.xyz",
  name: "Aaron Obsanga",
  fullName: "Yuleen Aaron M. Obsanga",
  alias: "Kakashimoto",
  title: "Aaron Obsanga, web, systems and app developer",
  description:
    "Freelance web, systems and app developer in Rizal, Philippines. Booking, payroll, point of sale and scheduling software for web and Android. Open to projects and internships.",
  location: "Rizal, Philippines",
  email: "obsangayuleen@gmail.com",
  phone: { display: "0967 854 8292", href: "tel:+639678548292" },
  github: "https://github.com/Kakashimoto14",
  facebook: "https://www.facebook.com/aarnobs/",
  /** Set to "/resume.pdf" once the file is in public/. The link stays hidden until then. */
  resume: null as string | null,
  /** Set to your profile URL. The link stays hidden until then. */
  linkedin: null as string | null,
} as const;

export const tabs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
