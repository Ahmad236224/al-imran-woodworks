import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Project } from "@/types/catalogue";
import { cn } from "@/lib/cn";

function SampleBadge() {
  return <span className="eyebrow absolute left-3 top-3 z-10 bg-ivory/90 px-2.5 py-1.5 text-[0.5625rem] text-charcoal">Sample layout</span>;
}

/** 08 — Selected Projects. Sample projects are labelled; documented projects replace them as they are approved. */
export function SelectedProjects({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;
  const hasSamples = projects.some((p) => p.status === "sample");

  return (
    <section aria-labelledby="projects-title" className="section bg-ivory">
      <div className="shell">
        <div className="grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-7" data-reveal="up">
            <SectionLabel index="08" className="text-walnut">
              Selected Projects
            </SectionLabel>
            <h2 id="projects-title" className="display-l mt-8">
              Rooms, <em className="text-walnut">completed.</em>
            </h2>
          </div>
          {hasSamples && (
            <p className="meta col-span-4 self-end border-l border-walnut/40 pl-4 text-stone-ink md:col-span-4 md:col-start-9" data-reveal="fade">
              Project documentation is in progress. The entries below are sample layouts showing how completed projects will be presented.
            </p>
          )}
        </div>

        <div className="mt-14 grid-editorial gap-y-12">
          <Link href={`/projects/${lead.slug}`} className="group relative col-span-4 md:col-span-8" data-reveal="mask">
            {lead.status === "sample" && <SampleBadge />}
            <Plate media={lead.cover} aspect="aspect-[4/5] md:aspect-[16/11]" sizes="(min-width: 768px) 66vw, 100vw" zoom />
            <div className="mt-5 flex items-baseline justify-between gap-6">
              <h3 className="display-s">{lead.title}</h3>
              <p className="eyebrow shrink-0 text-stone-ink">{lead.type}</p>
            </div>
          </Link>
          <div className="col-span-4 flex flex-col gap-12 md:col-span-4">
            {rest.slice(0, 2).map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className={cn("group relative", i === 1 && "md:mt-auto")} data-reveal="mask">
                {p.status === "sample" && <SampleBadge />}
                <Plate media={p.cover} aspect="aspect-[3/2]" sizes="(min-width: 768px) 33vw, 100vw" zoom />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="title">{p.title}</h3>
                  <p className="eyebrow shrink-0 text-stone-ink">{p.type}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <Link href="/projects" className="btn btn-outline">
            All projects <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
