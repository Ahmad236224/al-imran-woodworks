import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { SocialLinks } from "@/components/editorial/SocialLinks";
import { business } from "@/config/site";
import { articleHref } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Discuss doors, kitchens, wardrobes or bespoke woodwork with Al-Imran Wood Works on WhatsApp. What to send us, and where to find us on Instagram and Facebook.",
  path: "/contact",
});

const CHECKLIST = [
  {
    title: "Measurements",
    text: "Rough is fine to begin with: width and height of the opening or wall, and the ceiling height. Measurements are checked properly before anything is made.",
    link: { href: articleHref("measuring-a-door-opening"), label: "How to measure an opening" },
  },
  {
    title: "Photographs of the space",
    text: "Each wall straight-on, in daylight, plus anything nearby the piece must work around — windows, switches, steps, services.",
  },
  {
    title: "References",
    text: "Images of doors, kitchens or rooms you like. Just as useful: anything you know you do not want.",
  },
  {
    title: "Your timeline",
    text: "When you would ideally like the work, and whether it is tied to a build, a renovation or a move.",
  },
  {
    title: "Your city",
    text: "Where the project is, so we can talk through what is possible for your location.",
  },
];

export default function ContactPage() {
  const place = [business.location.city, business.location.country].filter(Boolean).join(", ");

  return (
    <>
      {/* 1 — Enquire */}
      <section id="enquire" aria-labelledby="contact-title" className="shell pb-[var(--section-y)] pt-[calc(var(--header-h)+2rem)]">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
        <div className="grid-editorial mt-16 gap-y-14 md:mt-24">
          <div className="col-span-4 flex flex-col md:col-span-6">
            <p className="eyebrow fade-in flex items-center gap-3 text-walnut" style={{ ["--d" as string]: "0.1s" }}>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
              Contact
            </p>
            <h1 id="contact-title" className="display-xl mt-6">
              <span className="rise-line" style={{ ["--i" as string]: 0 }}>
                <span>Begin with</span>
              </span>
              <span className="rise-line" style={{ ["--i" as string]: 1 }}>
                <span className="italic text-walnut">a conversation.</span>
              </span>
            </h1>
            <p className="lead fade-in mt-10 max-w-lg text-stone-ink" style={{ ["--d" as string]: "0.6s" }}>
              The simplest way to start is a message on WhatsApp. Tell us what you have in mind — a door, a kitchen, a room — and share a few
              photographs if you can.
            </p>
            <div className="fade-in mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap" style={{ ["--d" as string]: "0.8s" }}>
              <EnquiryButton request={{ context: "general", path: "/contact" }} label="Message us on WhatsApp" />
              <a href="#what-to-send" className="btn btn-outline">
                What to send
              </a>
            </div>

            <dl className="fade-in mt-14 border-t border-charcoal/15 md:mt-auto md:pt-0" style={{ ["--d" as string]: "1s" }}>
              {place && (
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-charcoal/15 py-4">
                  <dt className="eyebrow pt-1 text-stone-ink">Based in</dt>
                  <dd>{place}</dd>
                </div>
              )}
              {[business.social.instagram, business.social.facebook].map((s) => (
                <div key={s.url} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-charcoal/15 py-4">
                  <dt className="eyebrow pt-1 text-stone-ink">{s.label}</dt>
                  <dd className="min-w-0">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line break-words">
                      {s.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <Plate media="contact-door" aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" priority />
          </div>
        </div>
      </section>

      {/* 2 — What to send */}
      <section id="what-to-send" aria-labelledby="send-title" className="section bg-parchment">
        <div className="shell grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <SectionLabel index="01" className="text-walnut">
                What to send us
              </SectionLabel>
              <h2 id="send-title" className="display-m mt-6" data-reveal="up">
                Five things <em className="text-walnut">that help.</em>
              </h2>
              <p className="mt-8 max-w-sm text-stone-ink" data-reveal="up">
                None of these are required to start. Each one simply makes the first conversation more useful.
              </p>
            </div>
          </div>
          <ol className="col-span-4 md:col-span-7 md:col-start-6">
            {CHECKLIST.map((c, i) => (
              <li key={c.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-charcoal/20 py-8 last:border-b md:grid-cols-[5rem_1fr] md:py-10" data-reveal="up">
                <span className="numeral display-s text-walnut">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display-s">{c.title}</h3>
                  <p className="mt-3 max-w-lg text-[0.9375rem] text-stone-ink">{c.text}</p>
                  {c.link && (
                    <Link href={c.link.href} className="link-line eyebrow mt-5 inline-flex min-h-11 items-center gap-2">
                      {c.link.label}
                      <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 — Elsewhere */}
      <section data-tone="dark" aria-labelledby="follow-title" className="on-dark section bg-ebony text-ivory">
        <div className="shell grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-5">
            <SectionLabel index="02" className="text-bronze-light">
              Follow the work
            </SectionLabel>
            <h2 id="follow-title" className="display-m mt-6" data-reveal="up">
              New pieces, <em className="text-bronze-light">as they leave the workshop.</em>
            </h2>
            <p className="mt-8 max-w-sm text-mist" data-reveal="up">
              You can also send us a message through Instagram or Facebook.
            </p>
          </div>
          <div className="col-span-4 self-end md:col-span-6 md:col-start-7">
            <SocialLinks tone="dark" />
          </div>
        </div>
      </section>

      {/* 4 — Next */}
      <section aria-labelledby="next-title" className="section-tight shell">
        <div className="grid-editorial gap-y-8">
          <h2 id="next-title" className="display-s col-span-4 md:col-span-5 md:col-start-2">
            Planning something larger? <em className="text-walnut">See how bespoke works.</em>
          </h2>
          <div className="col-span-4 flex flex-col gap-3 self-end xs:flex-row md:col-span-5 md:col-start-8 md:justify-end">
            <Link href="/bespoke" className="btn btn-outline">
              The bespoke service
              <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
            </Link>
            <Link href="/collections" className="btn btn-outline">
              Collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
