export type Service = {
  title: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: "Business Website Development",
    description:
      "For local businesses that need a professional online presence.",
    includes: [
      "Responsive website",
      "Services/products section",
      "Gallery",
      "Contact form",
      "Google Maps",
      "Basic SEO setup",
      "Deployment",
    ],
  },
  {
    title: "SEO-Ready Website Setup",
    description:
      "For businesses that want a website structured for search visibility.",
    includes: [
      "Page titles",
      "Meta descriptions",
      "Heading structure",
      "Image optimization",
      "Sitemap",
      "Robots.txt",
      "Google Search Console guidance",
      "Local SEO basics",
    ],
  },
  {
    title: "Custom Web Systems",
    description:
      "For businesses and organizations that need more than a website.",
    includes: [
      "Login/authentication",
      "Admin dashboards",
      "User roles",
      "CRUD management",
      "Database",
      "Reports",
      "Notifications if needed",
      "Deployment",
    ],
  },
  {
    title: "Maintenance and Support",
    description:
      "For keeping the website or system updated after launch.",
    includes: [
      "Content updates",
      "Bug fixes",
      "Minor improvements",
      "Performance checks",
      "Security checks",
      "Deployment support",
    ],
  },
];
