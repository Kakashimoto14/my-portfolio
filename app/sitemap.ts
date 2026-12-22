import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/about", "/contact", ...projects.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
