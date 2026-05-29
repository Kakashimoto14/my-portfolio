import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aaron-obasanga.vercel.app"),
  title: "Aaron Obasanga | Full-Stack Web Developer for Websites & Custom Systems",
  description:
    "Full-stack web developer building business websites, admin dashboards, e-commerce systems, POS platforms, reservation portals, and SEO-ready web solutions.",
  keywords: [
    "Full-stack developer",
    "web developer",
    "React developer",
    "Next.js developer",
    "business websites",
    "custom web systems",
    "e-commerce systems",
    "POS systems",
    "reservation systems",
    "SEO websites",
    "Philippines web developer",
  ],
  authors: [{ name: "Aaron Obasanga" }],
  creator: "Aaron Obasanga",
  openGraph: {
    title: "Aaron Obasanga | Full-Stack Web Developer for Websites & Custom Systems",
    description:
      "Business websites, admin dashboards, e-commerce systems, POS platforms, reservation portals, and SEO-ready web solutions.",
    url: "https://aaron-obasanga.vercel.app",
    siteName: "Aaron Obasanga Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Aaron Obasanga full-stack web developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaron Obasanga | Full-Stack Web Developer for Websites & Custom Systems",
    description:
      "Full-stack web developer building practical web solutions for businesses, schools, and organizations.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
