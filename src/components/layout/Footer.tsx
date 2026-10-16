import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { primaryNav, contactNav } from "@/config/navigation";
import { business } from "@/config/site";
import { getCategories, categoryHref } from "@/lib/catalogue";

export function Footer() {
  const categories = getCategories();
  const year = new Date().getFullYear();
  const place = [business.location.city, business.location.country].filter(Boolean).join(", ");

  return (
    <footer id="site-footer" data-tone="dark" className="on-dark bg-ebony text-ivory">
      <div className="shell pb-10 pt-[clamp(4.5rem,3rem+6vw,8rem)]">
        <div className="grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-5">
            <Link href="/" aria-label="Al-Imran Wood Works — home" className="inline-block">
              <Wordmark className="[&>span:first-child]:text-[2.4rem]" />
            </Link>
            <p className="mt-8 max-w-sm text-[0.9375rem] leading-relaxed text-mist">
              Architectural doors, kitchens, wardrobes and interior woodwork, designed around the spaces they belong to.
            </p>
            <div className="mt-8">
              <EnquiryButton request={{ context: "general", path: "/contact" }} variant="ghost" label="Start a conversation" />
            </div>
          </div>

          <nav aria-label="Footer — explore" className="col-span-2 md:col-span-2 md:col-start-7">
            <p className="eyebrow text-bronze-light">Explore</p>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              {[...primaryNav, contactNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-reveal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — collections" className="col-span-2 md:col-span-2">
            <p className="eyebrow text-bronze-light">Collections</p>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={categoryHref(c.slug)} className="link-reveal">
                    {c.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-4 md:col-span-2">
            <p className="eyebrow text-bronze-light">Studio</p>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              {place && <li className="text-mist">{place}</li>}
              {[business.social.instagram, business.social.facebook].map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-reveal inline-flex items-center gap-1.5">
                    {s.label}
                    <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 overflow-hidden" aria-hidden="true">
          {/* Decorative watermark drawn as generated content so it isn't page text (no contrast requirement). */}
          <div
            data-wordmark="Al-Imran Wood Works"
            className="select-none whitespace-nowrap font-serif text-[clamp(3.5rem,1rem+13vw,15rem)] leading-[0.8] tracking-[-0.03em] text-ivory/[0.07] before:content-[attr(data-wordmark)]"
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Doors · Kitchens · Wardrobes · Furniture · Interior woodwork</p>
        </div>
      </div>
    </footer>
  );
}
