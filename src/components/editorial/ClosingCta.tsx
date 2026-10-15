import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import type { EnquiryRequest } from "@/components/enquiry/EnquiryProvider";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface Props {
  index?: string;
  eyebrow: string;
  heading: React.ReactNode;
  body: string;
  request: EnquiryRequest;
  label?: string;
  secondary?: { href: string; label: string };
}

/** Closing dark band with one WhatsApp enquiry and an optional quiet secondary link. */
export function ClosingCta({ index, eyebrow, heading, body, request, label = "Enquire on WhatsApp", secondary }: Props) {
  return (
    <section data-tone="dark" className="on-dark section relative overflow-hidden bg-ebony text-ivory">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-bronze/30" />
      <div className="shell grid-editorial gap-y-10">
        <div className="col-span-4 md:col-span-7">
          <SectionLabel index={index} className="text-bronze-light">
            {eyebrow}
          </SectionLabel>
          <h2 className="display-l mt-8" data-reveal="up">
            {heading}
          </h2>
        </div>
        <div className="col-span-4 self-end md:col-span-4 md:col-start-9">
          <p className="text-mist" data-reveal="up">
            {body}
          </p>
          <div className="mt-8 flex flex-col gap-3" data-reveal="up" data-reveal-delay="0.1">
            <EnquiryButton request={request} label={label} variant="light" />
            {secondary && (
              <Link href={secondary.href} className="btn btn-ghost">
                {secondary.label}
                <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
