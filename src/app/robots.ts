import type { MetadataRoute } from "next";
import { flags } from "@/content/site";

const origin = "https://slfireservices.vercel.app";

/**
 * Crawling stays allowed even while the demo is noindex (site.ts → flags.noindex): a crawler has to fetch the
 * page to see its noindex meta tag. Blocking it here could still leave the bare URL in search results.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(flags.noindex ? {} : { sitemap: `${origin}/sitemap.xml`, host: origin }),
  };
}
