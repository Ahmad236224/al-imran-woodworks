import type { Metadata } from "next";
import { business, siteUrl } from "@/config/site";

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Absolute title (skips the template), e.g. for the home page. */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article";
}

/** Consistent metadata: unique title/description, canonical, Open Graph and Twitter. */
export function pageMetadata({ title, description, path, absoluteTitle, noindex, type = "website" }: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} — ${business.name}`,
      description,
      url: path,
      siteName: business.name,
      type,
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title: absoluteTitle ? title : `${title} — ${business.name}`, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/** Organization schema with verified fields only (name, social profiles, city from the public profile). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: siteUrl,
    sameAs: [business.social.instagram.url, business.social.facebook.url],
  };
}
