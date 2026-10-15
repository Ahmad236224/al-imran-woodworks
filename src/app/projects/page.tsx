import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ClosingCta } from "@/components/editorial/ClosingCta";
import { ProjectsIndex } from "@/components/projects/ProjectsIndex";
import { SampleBadge } from "@/components/projects/SampleBadge";
import { getProjects, getProjectTypes, projectHref } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "How Al-Imran Wood Works will present finished entrances, kitchens, bedrooms and living rooms. Project documentation is in progress; the layouts shown are samples.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects();
  const types = getProjectTypes();
  const allSamples = projects.every((p) => p.status === "sample");

  // A detail trio drawn from across the sample galleries, each linking back to its layout.
  const details = projects
    .map((p) => ({ project: p, media: p.gallery[0] }))
    .filter((d): d is { project: (typeof projects)[number]; media: NonNullable<typeof d.media> } => Boolean(d.media))
    .slice(0, 3);

  return (
    <>
      {/* 1 — Hero */}
      <section data-tone="dark" aria-labelledby="projects-title" className="on-dark relative isolate overflow-hidden bg-ebony text-ivory">
        <div className="absolute inset-0 -z-10">
          <Plate media="projects-hero" fill sizes="100vw" priority hideLabel drawingClassName="opacity-50" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(22,17,14,.72) 0%, rgba(22,17,14,.35) 45%, rgba(22,17,14,.92) 100%)" }}
          />
        </div>
        <div className="shell flex min-h-[88svh] flex-col justify-between pb-10 pt-[calc(var(--header-h)+2rem)] md:pb-14">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }]} tone="dark" />
          <div className="grid-editorial mt-24 gap-y-10">
            <div className="col-span-4 md:col-span-8">
              <p className="eyebrow fade-in flex items-center gap-3 text-bronze-light" style={{ ["--d" as string]: "0.1s" }}>
                <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
                Projects
              </p>
              <h1 id="projects-title" className="display-xl mt-6">
                <span className="rise-line" style={{ ["--i" as string]: 0 }}>
                  <span>Rooms, seen</span>
                </span>
                <span className="rise-line" style={{ ["--i" as string]: 1 }}>
                  <span className="italic text-bronze-light">in detail.</span>
                </span>
              </h1>
            </div>
            <div className="fade-in col-span-4 self-end md:col-span-4 md:col-start-9" style={{ ["--d" as string]: "0.7s" }}>
              <p className="lead text-mist">Entrances, kitchens, bedrooms and living rooms — each told from the whole room down to the joint.</p>
            </div>
          </div>
          {allSamples && (
            <div
              className="fade-in mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:gap-6"
              style={{ ["--d" as string]: "0.9s" }}
              role="note"
            >
              <SampleBadge tone="dark" className="self-start" />
              <p className="meta max-w-2xl text-mist">
                Project documentation in progress — the layouts below are samples. They show how finished work will be presented once it has been
                photographed and approved by our clients. No completed commission is depicted.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 2 — Gallery */}
      <section aria-labelledby="gallery-title" className="section-tight shell">
        <div className="grid-editorial mb-12 gap-y-6 md:mb-16">
          <div className="col-span-4 md:col-span-6">
            <SectionLabel index="01" className="text-walnut">
              The work
            </SectionLabel>
            <h2 id="gallery-title" className="display-m mt-6" data-reveal="up">
              Every room, <em className="text-walnut">its own story.</em>
            </h2>
          </div>
          <p className="col-span-4 self-end text-stone-ink md:col-span-4 md:col-start-9" data-reveal="up">
            Filter by the kind of room. Each layout opens into a full page: the brief, the pieces, and the details that make them work.
          </p>
        </div>
        <ProjectsIndex projects={projects} types={types} />
      </section>

      {/* 3 — Details trio */}
      {details.length === 3 && (
        <section aria-labelledby="details-title" className="section bg-parchment">
          <div className="shell">
            <div className="grid-editorial gap-y-6">
              <div className="col-span-4 md:col-span-5">
                <SectionLabel index="02" className="text-walnut">
                  Details
                </SectionLabel>
                <h2 id="details-title" className="display-m mt-6" data-reveal="up">
                  The joint, the edge, <em className="text-walnut">the line.</em>
                </h2>
              </div>
              <p className="col-span-4 self-end text-stone-ink md:col-span-4 md:col-start-8" data-reveal="up">
                Close studies from the sample layouts. When real work is documented, this is where the craft will be seen up close.
              </p>
            </div>
            <ul className="grid-editorial mt-14 gap-y-12 md:mt-20">
              {details.map((d, i) => (
                <li
                  key={d.project.slug}
                  className={i === 0 ? "col-span-4 md:col-span-5" : i === 1 ? "col-span-4 md:col-span-3 md:col-start-7 md:mt-24" : "col-span-4 md:col-span-3 md:col-start-10"}
                  data-reveal="up"
                  data-reveal-delay={String(i * 0.08)}
                >
                  <Link href={projectHref(d.project.slug)} className="group block">
                    <Plate
                      media={d.media}
                      aspect={i === 0 ? "aspect-[4/5]" : i === 1 ? "aspect-[3/4]" : "aspect-square"}
                      sizes="(min-width: 768px) 32vw, 100vw"
                      zoom
                    />
                    <p className="meta mt-4 flex items-center justify-between gap-4 text-stone-ink">
                      <span className="link-reveal">{d.project.title}</span>
                      <span className="eyebrow shrink-0 text-walnut">Sample</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ClosingCta
        index="03"
        eyebrow="Your project"
        heading={
          <>
            The next room here <em className="text-bronze-light">could be yours.</em>
          </>
        }
        body="Tell us about the space — a door, a kitchen, a whole floor. Send a few photographs and rough measurements and we will talk it through."
        request={{ context: "general", path: "/projects" }}
        label="Discuss your project"
        secondary={{ href: "/bespoke", label: "How bespoke works" }}
      />
    </>
  );
}
