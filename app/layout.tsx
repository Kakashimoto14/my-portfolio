import type { Metadata } from "next";
import { site } from "@/data/site";
import "./globals.css";
import "../components/reactbits/LogoLoop.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aaron-obsanga.vercel.app"),
  title: site.title,
  description: site.description,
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
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    title: site.title,
    description: site.description,
    url: "https://aaron-obsanga.vercel.app",
    siteName: `${site.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${site.name} full-stack web developer portfolio preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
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
