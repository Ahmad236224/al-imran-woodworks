import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SampleBadge } from "./SampleBadge";
import { isSample, projectHref } from "@/lib/content";
import type { Project } from "@/types/catalogue";
import { cn } from "@/lib/cn";

interface Props {
  project: Project;
  aspect: string;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  /** "l" for feature-scale titles. */
  size?: "m" | "l";
  showSummary?: boolean;
  tone?: "light" | "dark";
}

/** Project card: plate with sample badge, type, title and an optional summary. */
export function ProjectCard({ project, aspect, sizes, className, style, size = "m", showSummary = true, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <article className={className} style={style}>
      <Link href={projectHref(project.slug)} className="group block">
        <div className="relative">
          <Plate media={project.cover} aspect={aspect} sizes={sizes} zoom />
          {isSample(project) && <SampleBadge className="absolute left-3 top-3 md:left-4 md:top-4" />}
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <p className={cn("eyebrow", dark ? "text-bronze-light" : "text-walnut")}>{project.type}</p>
          {project.city && <p className={cn("meta", dark ? "text-mist" : "text-stone-ink")}>{project.city}</p>}
        </div>
        <h3 className={cn("mt-3", size === "l" ? "display-m" : "display-s")}>
          <span className="link-reveal">{project.title}</span>
        </h3>
        {showSummary && <p className={cn("mt-4 max-w-xl text-[0.9375rem]", dark ? "text-mist" : "text-stone-ink")}>{project.summary}</p>}
        <span className="eyebrow mt-4 inline-flex min-h-11 items-center gap-2">
          {isSample(project) ? "View sample layout" : "View project"}
          <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
