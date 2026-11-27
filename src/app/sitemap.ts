import type { MetadataRoute } from "next";

/** One page. robots.ts only points crawlers here once the demo stops being noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://slfireservices.vercel.app/", changeFrequency: "monthly", priority: 1 }];
}
