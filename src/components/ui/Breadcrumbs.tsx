import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl } from "@/lib/seo";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items, className, tone = "light" }: { items: Crumb[]; className?: string; tone?: "light" | "dark" }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("meta", className)}>
        <ol className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", tone === "dark" ? "text-mist" : "text-stone-ink")}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={tone === "dark" ? "text-ivory" : "text-charcoal"}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="link-reveal">
                      {c.label}
                    </Link>
                    <span aria-hidden="true" className="opacity-50">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}
