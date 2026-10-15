"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { MediaRef } from "@/data/assets";
import { cn } from "@/lib/cn";

export interface EntranceStep {
  title: string;
  kicker: string;
  body: string;
  href: string;
  media: MediaRef;
}

/**
 * Sticky storytelling for entrance doors. The image column holds while the text steps scroll;
 * the active step's photograph wipes in. On small screens each step carries its own image.
 */
export function Entrances({ steps }: { steps: EntranceStep[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section data-tone="dark" aria-labelledby="entrances-title" className="on-dark relative bg-ebony text-ivory">
      <div className="shell section-tight pb-0">
        <div className="grid-editorial gap-y-8">
          <div className="col-span-4 md:col-span-7" data-reveal="up">
            <SectionLabel index="04" className="text-bronze-light">
              Architectural Entrances
            </SectionLabel>
            <h2 id="entrances-title" className="display-l mt-8">
              The first thing <em className="text-bronze-light">anyone touches.</em>
            </h2>
          </div>
          <p className="lead col-span-4 self-end text-mist md:col-span-4 md:col-start-9" data-reveal="fade">
            An entrance sets the scale of a house before a single room is seen. Our doors are drawn to the façade, from statement pairs to quiet interior leaves.
          </p>
        </div>
      </div>

      <div className="shell grid-editorial pb-[var(--section-y)]">
        {/* sticky image column (lg+) */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[calc(var(--header-h)+4vh)] h-[calc(100svh-var(--header-h)-8vh)] py-[4vh]">
            <div className="relative h-full">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className={cn(
                    "absolute inset-0 transition-[clip-path,opacity] duration-[1100ms] ease-[var(--ease-craft)]",
                    i === active ? "opacity-100 [clip-path:inset(0_0_0_0)]" : i < active ? "opacity-0 [clip-path:inset(0_0_100%_0)]" : "opacity-0 [clip-path:inset(100%_0_0_0)]",
                  )}
                  aria-hidden={i !== active}
                >
                  <Plate media={s.media} fill sizes="(min-width: 1024px) 45vw, 1px" />
                </div>
              ))}
              <div className="absolute -bottom-1 left-0 right-0 flex translate-y-full items-center gap-3 pt-4" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.title} className={cn("h-px flex-1 transition-colors duration-700", i === active ? "bg-bronze-light" : "bg-ivory/15")} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* steps */}
        <ol className="col-span-4 md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-8">
          {steps.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              className="flex flex-col justify-center border-t border-ivory/10 py-14 lg:min-h-[78svh] lg:border-t-0 lg:py-0"
            >
              <div className="mb-8 lg:hidden">
                <Plate media={s.media} aspect="aspect-[4/5]" sizes="(min-width: 768px) 66vw, 100vw" />
              </div>
              <p className="numeral text-sm text-bronze-light">
                {String(i + 1).padStart(2, "0")} <span className="text-mist">/ {String(steps.length).padStart(2, "0")}</span>
              </p>
              <p className="eyebrow mt-6 text-mist">{s.kicker}</p>
              <h3 className={cn("display-m mt-4 transition-opacity duration-700", "lg:opacity-40", i === active && "lg:opacity-100")}>{s.title}</h3>
              <p className="mt-6 max-w-md text-mist">{s.body}</p>
              <Link href={s.href} className="eyebrow link-line mt-8 inline-flex items-center gap-2 self-start text-ivory">
                View designs <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
