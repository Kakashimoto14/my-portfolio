import type { Metadata } from "next";
import { site } from "../data/site";

export const homeShareImage = { url: "/og/home.jpg", width: 1200, height: 630, alt: site.title };

/** Title, description and link preview for one page. A page's openGraph replaces the parent's, so it must be complete. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_PH",
      siteName: site.name,
      title: `${title}, ${site.name}`,
      description,
      url: path,
      images: [homeShareImage],
    },
  };
}
