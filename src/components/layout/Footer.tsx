import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui/Wordmark";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { primaryNav, contactNav, secondaryNav } from "@/config/navigation";
import { business } from "@/config/site";
import { getCategories, categoryHref } from "@/lib/catalogue";

export function Footer() {
  const categories = getCategories();
  const year = new Date().getFullYear();
  const place = [business.location.city, business.location.country].filter(Boolean).join(", ");

  return (
    <footer id="site-footer" data-tone="dark" className="on-dark bg-ink text-bone">
      <div className="shell pb-8 pt-[clamp(4rem,3rem+5vw,7rem)]">
        <div className="grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-3">
            <Link href="/" aria-label="Al-Imran Wood Works — home" className="inline-block">
              <Wordmark />
            </Link>
            <div className="mt-8">
              <EnquiryButton request={{ context: "general", path: "/contact" }} variant="ghost" label="Enquire on WhatsApp" />
            </div>
          </div>

          <nav aria-label="Footer — collections" className="col-span-4 md:col-span-4 md:col-start-5">
            <p className="index text-blush">(Collections)</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.9375rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={categoryHref(c.slug)} className="link-reveal">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — explore" className="col-span-2 md:col-span-2 md:col-start-9">
            <p className="index text-blush">(Explore)</p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
              {[...primaryNav.filter((n) => n.href !== "/collections/doors" && n.href !== "/collections/sofas"), contactNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-reveal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-2">
            <p className="index text-blush">(Studio)</p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
              {place && <li className="text-ash">{place}</li>}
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

        <div className="mt-16 overflow-hidden" aria-hidden="true">
          {/* Decorative watermark drawn as generated content so it isn't page text (no contrast requirement). */}
          <div
            data-wordmark="The Art of Wood."
            className="select-none whitespace-nowrap text-[min(10.4vw,10.5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.06em] text-bone/[0.08] before:content-[attr(data-wordmark)]"
          />
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-bone/10 pt-5 text-[0.75rem] text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}
            {business.ceo && <> · CEO {business.ceo}</>}
          </p>
          <p>
            Photography is representative until project photographs are approved ·{" "}
            <Link href="/credits" className="link-line">
              Photography credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
