import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { siteUrlConfigured } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Until the production domain is configured, keep crawlers out of preview deployments.
    rules: siteUrlConfigured ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
