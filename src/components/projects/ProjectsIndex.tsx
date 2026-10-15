"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { ProjectCard } from "./ProjectCard";
import { SampleBadge } from "./SampleBadge";
import type { Project } from "@/types/catalogue";
import { cn } from "@/lib/cn";

/** Group sizes cycle 1 → 2 → 3 so the rhythm alternates: full-bleed feature, asymmetric pair, trio. */
const PATTERN = [1, 2, 3] as const;

interface Group {
  items: Project[];
  start: number;
  /** Index among pair groups, used to alternate their direction. */
  pairIndex: number;
}

function group(items: Project[]): Group[] {
  const groups: Group[] = [];
  let i = 0;
  let p = 0;
  let pairs = 0;
  while (i < items.length) {
    const size = PATTERN[p % PATTERN.length] ?? 1;
    const slice = items.slice(i, i + size);
    groups.push({ items: slice, start: i, pairIndex: slice.length === 2 ? pairs++ : -1 });
    i += size;
    p += 1;
  }
  return groups;
}

const enter = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

function Feature({ project, index }: { project: Project; index: number }) {
  return (
    <article className="card-enter" style={enter(index)}>
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="relative -mx-[var(--gutter)]">
          <Plate media={project.cover} aspect="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" sizes="100vw" zoom />
          {project.status === "sample" && <SampleBadge className="absolute left-[var(--gutter)] top-4 md:top-6" />}
        </div>
        <div className="grid-editorial mt-8 gap-y-4 md:mt-10">
          <p className="eyebrow col-span-4 pt-3 text-walnut md:col-span-2">{project.type}</p>
          <h3 className="display-m col-span-4 md:col-span-5">
            <span className="link-reveal">{project.title}</span>
          </h3>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:pt-2">
            <p className="text-[0.9375rem] text-stone-ink">{project.summary}</p>
            <span className="eyebrow mt-4 inline-flex min-h-11 items-center gap-2">
              {project.status === "sample" ? "View sample layout" : "View project"}
              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

/** A single project after the first group: wide plate to the right, copy anchored low on the left. */
function Offset({ project, index }: { project: Project; index: number }) {
  return (
    <article className="card-enter" style={enter(index)}>
      <Link href={`/projects/${project.slug}`} className="group grid-editorial gap-y-8">
        <div className="relative col-span-4 md:col-span-8 md:col-start-5">
          <Plate media={project.cover} aspect="aspect-[3/2]" sizes="(min-width: 768px) 64vw, 100vw" zoom />
          {project.status === "sample" && <SampleBadge className="absolute left-3 top-3 md:left-4 md:top-4" />}
        </div>
        <div className="col-span-4 self-end md:col-span-3 md:col-start-1 md:row-start-1">
          <p className="eyebrow text-walnut">{project.type}</p>
          <h3 className="display-s mt-3">
            <span className="link-reveal">{project.title}</span>
          </h3>
          <p className="mt-4 text-[0.9375rem] text-stone-ink">{project.summary}</p>
          <span className="eyebrow mt-4 inline-flex min-h-11 items-center gap-2">
            {project.status === "sample" ? "View sample layout" : "View project"}
            <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

function Pair({ items, reverse, start }: { items: Project[]; reverse: boolean; start: number }) {
  const [a, b] = items;
  return (
    <div className="grid-editorial gap-y-16">
      {a && (
        <ProjectCard
          project={a}
          aspect="aspect-[4/5]"
          sizes="(min-width: 768px) 42vw, 100vw"
          style={enter(start)}
          className={cn("card-enter col-span-4 md:col-span-5", reverse ? "md:col-start-8 md:row-start-1" : "md:col-start-1")}
        />
      )}
      {b && (
        <ProjectCard
          project={b}
          aspect="aspect-[3/2]"
          sizes="(min-width: 768px) 50vw, 100vw"
          style={enter(start + 1)}
          className={cn("card-enter col-span-4 md:col-span-6 md:row-start-1 md:mt-[24%]", reverse ? "md:col-start-1" : "md:col-start-7")}
        />
      )}
    </div>
  );
}

function Trio({ items, start }: { items: Project[]; start: number }) {
  const layout = [
    { aspect: "aspect-[3/4]", cls: "md:col-span-4" },
    { aspect: "aspect-square", cls: "md:col-span-4 md:mt-32" },
    { aspect: "aspect-[4/5]", cls: "md:col-span-4 md:mt-14" },
  ];
  return (
    <div className="grid-editorial gap-y-16">
      {items.map((p, i) => (
        <ProjectCard
          key={p.slug}
          project={p}
          aspect={layout[i]?.aspect ?? "aspect-[4/5]"}
          sizes="(min-width: 768px) 30vw, 100vw"
          showSummary={false}
          style={enter(start + i)}
          className={cn("card-enter col-span-4", layout[i]?.cls)}
        />
      ))}
    </div>
  );
}

/** Filterable project gallery. Rendered from client state, so it uses card-enter rather than data-reveal. */
export function ProjectsIndex({ projects, types }: { projects: Project[]; types: string[] }) {
  const [type, setType] = useState<string | null>(null);
  const shown = useMemo(() => (type ? projects.filter((p) => p.type === type) : projects), [projects, type]);
  const groups = useMemo(() => group(shown), [shown]);

  const options: { label: string; value: string | null; count: number }[] = [
    { label: "All", value: null, count: projects.length },
    ...types.map((t) => ({ label: t, value: t, count: projects.filter((p) => p.type === t).length })),
  ];

  const allSamples = projects.every((p) => p.status === "sample");

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-charcoal/15 pb-6 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects by type"
          className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] md:mx-0 md:flex-wrap md:px-0"
        >
          {options.map((o) => (
            <button key={o.label} type="button" className="chip shrink-0" aria-pressed={type === o.value} onClick={() => setType(o.value)}>
              {o.label}
              <span className="numeral text-[0.8rem] opacity-60">{o.count}</span>
            </button>
          ))}
        </div>
        <p className="meta text-stone-ink" aria-live="polite">
          Showing {shown.length} {allSamples ? "sample " : ""}{shown.length === 1 ? "layout" : "layouts"}
          {type ? ` · ${type}` : ""}
        </p>
      </div>

      <div key={type ?? "all"} className="mt-12 space-y-[clamp(5rem,3rem+6vw,9rem)] md:mt-16">
        {groups.map(({ items: g, start, pairIndex }) => {
          const key = g.map((p) => p.slug).join("+");
          const first = g[0];
          if (g.length === 1 && first)
            return start === 0 ? <Feature key={key} project={first} index={start} /> : <Offset key={key} project={first} index={start} />;
          if (g.length === 2) return <Pair key={key} items={g} reverse={pairIndex % 2 === 1} start={start} />;
          return <Trio key={key} items={g} start={start} />;
        })}
      </div>
    </div>
  );
}
