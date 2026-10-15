import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { HeroMotion } from "./HeroMotion";
import { TEXTURES } from "@/data/assets";
import { getCategories, categoryHref } from "@/lib/catalogue";
import { business, labelPlaceholders } from "@/config/site";

const GROOVES = "linear-gradient(180deg, transparent 0 94%, rgba(8,5,3,.6) 94% 95.5%, rgba(255,222,176,.09) 95.5% 97%, transparent 97%)";

function Leaf({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div className="threshold-leaf absolute inset-y-0 w-1/2" data-side={side} style={{ [isLeft ? "left" : "right"]: 0 }}>
      <div data-door-scrub className="absolute inset-0" style={{ transformOrigin: isLeft ? "0% 50%" : "100% 50%", transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 overflow-hidden bg-espresso">
          <Image
            src={TEXTURES["walnut-leaf"].src}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="object-cover"
            style={isLeft ? undefined : { transform: "scaleX(-1)" }}
          />
          {/* horizontal grooves: 12 courses */}
          <div className="absolute inset-0" style={{ backgroundImage: GROOVES, backgroundSize: "100% calc(100% / 12)" }} />
          {/* raking light from the upper left and fall-off toward the meeting stiles */}
          <div
            className="absolute inset-0"
            style={{
              background: isLeft
                ? "linear-gradient(100deg, rgba(255,230,190,.10) 0%, transparent 40%, rgba(0,0,0,.38) 100%), linear-gradient(180deg, rgba(255,230,190,.06), transparent 30%, rgba(0,0,0,.35))"
                : "linear-gradient(260deg, rgba(0,0,0,.05) 0%, transparent 35%, rgba(0,0,0,.5) 100%), linear-gradient(180deg, rgba(255,230,190,.04), transparent 30%, rgba(0,0,0,.4))",
            }}
          />
          <div className="absolute inset-[5%] border border-bronze/20" />
        </div>
        {/* pull handle */}
        <div
          className="absolute top-[34%] h-[32%] w-[3.2%] min-w-[3px] shadow-[2px_6px_10px_rgba(0,0,0,.45)]"
          style={{
            [isLeft ? "right" : "left"]: "9%",
            background: "linear-gradient(90deg, #5d4730 0%, #e2caa1 42%, #a88b66 60%, #6d553a 100%)",
          }}
        />
      </div>
    </div>
  );
}

/** The Threshold — an illustrated pair of entrance leaves that ease open. */
function Threshold() {
  return (
    <div className="relative mx-auto aspect-[0.68] h-full max-h-full max-w-full" data-hero-door>
      {/* warm spill on the floor */}
      <div
        data-door-glow
        className="threshold-light pointer-events-none absolute -bottom-[6%] left-1/2 h-[16%] w-[140%] -translate-x-1/2"
        style={{ background: "radial-gradient(50% 50% at 50% 30%, rgba(240,196,128,.28), transparent 70%)" }}
      />
      {/* architrave */}
      <div className="absolute inset-0 border border-bronze/35 bg-[#120d0a] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
        <div className="absolute inset-[2.6%] border border-bronze/15" />
        {/* opening */}
        <div className="threshold absolute inset-x-[5%] bottom-0 top-[4%] overflow-hidden">
          <div
            data-door-light
            className="threshold-light absolute inset-0"
            style={{
              background:
                "radial-gradient(28% 60% at 50% 55%, rgba(255,232,190,.95), rgba(236,184,112,.55) 35%, rgba(120,72,36,.25) 70%, rgba(20,12,8,.9) 100%)",
            }}
          />
          <Leaf side="left" />
          <Leaf side="right" />
        </div>
      </div>
      {/* floor line */}
      <div className="absolute -left-[18%] -right-[18%] bottom-0 h-px bg-bronze/30" />
    </div>
  );
}

export function Hero() {
  const categories = getCategories();
  const surface = TEXTURES["ebony-wide"];

  return (
    <section data-tone="dark" aria-labelledby="hero-title" className="hero on-dark relative isolate overflow-hidden bg-ebony text-ivory" data-hero>
      <Image src={surface.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 70% at 72% 55%, rgba(120,78,44,.28), transparent 70%), linear-gradient(180deg, rgba(22,17,14,.55), rgba(22,17,14,.2) 40%, rgba(22,17,14,.85))" }}
      />

      <div className="shell grid min-h-[100svh] grid-cols-1 content-end gap-y-10 pb-8 pt-[calc(var(--header-h)+2rem)] lg:grid-cols-12 lg:content-stretch lg:gap-x-8 lg:pb-10">
        {/* Door */}
        <div className="order-1 h-[42svh] min-h-[16rem] lg:order-2 lg:col-span-5 lg:col-start-8 lg:h-auto lg:min-h-0 lg:py-[6vh]">
          <div className="h-full" data-hero-door-wrap>
            <Threshold />
          </div>
        </div>

        {/* Copy */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-7 lg:pb-[8vh]" data-hero-copy>
          <p className="eyebrow fade-in flex items-center gap-3 text-bronze-light" style={{ ["--d" as string]: "0.1s" }}>
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
            Architectural woodwork{business.location.city ? ` · ${business.location.city}` : ""}
          </p>
          <h1 id="hero-title" className="display-xl mt-6">
            <span className="rise-line" style={{ ["--i" as string]: 0 }}>
              <span>Crafted to endure.</span>
            </span>
            <span className="rise-line" style={{ ["--i" as string]: 1 }}>
              <span className="italic text-bronze-light">Designed to inspire.</span>
            </span>
          </h1>
          <p className="lead fade-in mt-8 max-w-[34rem] text-mist" style={{ ["--d" as string]: "0.7s" }}>
            Considered woodwork for extraordinary spaces. From architectural entrances to bespoke interiors, every detail is shaped by craftsmanship.
          </p>
          <div className="fade-in mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap" style={{ ["--d" as string]: "0.9s" }}>
            <Link href="/collections" className="btn btn-light">
              Explore Collections
              <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
            </Link>
            <EnquiryButton request={{ context: "general", path: "/" }} label="Discuss Your Project" variant="ghost" icon="none" />
          </div>
        </div>

        {/* Collection index + scroll cue */}
        <div className="fade-in order-3 hidden items-end justify-between gap-8 border-t border-ivory/10 pt-5 lg:col-span-12 lg:flex" style={{ ["--d" as string]: "1.2s" }}>
          <nav aria-label="Collections" className="flex flex-wrap gap-x-8 gap-y-2">
            {categories.map((c) => (
              <Link key={c.slug} href={categoryHref(c.slug)} className="eyebrow link-reveal text-mist transition-colors hover:text-ivory">
                <span className="numeral mr-2 text-bronze-light">{c.letter}</span>
                {c.navLabel}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 text-mist">
            {labelPlaceholders && <span className="text-[0.625rem] font-semibold uppercase tracking-[0.2em]">Illustration — entrance photography to follow</span>}
            <span className="eyebrow">Scroll</span>
            <span aria-hidden="true" className="scroll-cue relative block h-10 w-px overflow-hidden bg-ivory/15" />
          </div>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
