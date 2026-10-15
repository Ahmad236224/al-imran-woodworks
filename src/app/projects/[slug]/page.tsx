import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { SampleBadge } from "@/components/projects/SampleBadge";
import { getProject, getProjects, getRelatedProjects, isSample } from "@/lib/content";
import { getCategory, categoryHref } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    noindex: isSample(project),
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sample = isSample(project);
  const related = getRelatedProjects(project, 2);
  const categories = project.categories.map((c) => getCategory(c)).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Type", value: project.type },
    ...(project.city ? [{ label: "City", value: project.city }] : []),
    ...(project.materials.length ? [{ label: "Materials", value: project.materials.join(", ") }] : []),
    ...(categories.length
      ? [
          {
            label: categories.length > 1 ? "Collections" : "Collection",
            value: (
              <span className="flex flex-col gap-1">
                {categories.map((c) => (
                  <Link key={c.slug} href={categoryHref(c.slug)} className="link-line self-start">
                    {c.name}
                  </Link>
                ))}
              </span>
            ),
          },
        ]
      : []),
    { label: "Status", value: sample ? "Sample layout — documentation in progress" : "Documented project" },
  ];

  return (
    <>
      {/* 1 — Hero */}
      <section data-tone="dark" aria-labelledby="project-title" className="on-dark bg-ebony text-ivory">
        <div className="shell pt-[calc(var(--header-h)+2rem)]">
          <Breadcrumbs
            items={[
              { label: "Projects", href: "/projects" },
              { label: project.title, href: `/projects/${project.slug}` },
            ]}
            tone="dark"
          />
          <div className="grid-editorial mt-16 gap-y-8 pb-12 md:mt-24 md:pb-16">
            <div className="col-span-4 md:col-span-8">
              <div className="fade-in flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "0.1s" }}>
                <p className="eyebrow text-bronze-light">{project.type}</p>
                {sample && <SampleBadge tone="dark" />}
              </div>
              <h1 id="project-title" className="display-l mt-6">
                <span className="rise-line" style={{ ["--i" as string]: 0 }}>
                  <span>{project.title}</span>
                </span>
              </h1>
            </div>
            <p className="lead fade-in col-span-4 self-end text-mist md:col-span-4 md:col-start-9" style={{ ["--d" as string]: "0.6s" }}>
              {project.summary}
            </p>
          </div>
        </div>
        <div className="relative md:shell">
          <Plate media={project.cover} aspect="aspect-[4/5] sm:aspect-[16/9]" sizes="(min-width: 1440px) 1340px, 100vw" priority />
        </div>
        <div className="h-[clamp(3rem,2rem+4vw,6rem)]" />
      </section>

      {/* 2 — Sample notice */}
      {sample && (
        <aside aria-label="About this page" className="border-b border-charcoal/15 bg-parchment">
          <div className="shell flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10">
            <SampleBadge className="self-start bg-charcoal text-ivory md:self-center" />
            <p className="max-w-3xl text-[0.9375rem] text-charcoal">
              <strong className="font-semibold">This is a sample layout.</strong> It demonstrates how a documented project will be presented and does
              not depict a completed Al-Imran commission. Drawings are illustrative elevations; photographs will follow with client approval.
            </p>
          </div>
        </aside>
      )}

      {/* 3 — Facts + story */}
      <section aria-labelledby="story-title" className="section shell">
        <div className="grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <SectionLabel index="01" className="text-walnut">
                The project
              </SectionLabel>
              <dl className="mt-8 border-t border-charcoal/15">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-charcoal/15 py-4">
                    <dt className="eyebrow pt-1 text-stone-ink">{f.label}</dt>
                    <dd className="text-[0.9375rem]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="col-span-4 md:col-span-6 md:col-start-6">
            <h2 id="story-title" className="display-s" data-reveal="up">
              {sample ? "How this page will tell a real project." : "The story"}
            </h2>
            <div className="prose-craft mt-8 measure">
              {project.body.map((p, i) => (
                <p key={i} data-reveal="up" className={i === 0 ? "lead text-charcoal" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Gallery */}
      {project.gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="section-tight bg-gallery">
          <div className="shell">
            <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel index="02" className="text-walnut">
                  Gallery
                </SectionLabel>
                <h2 id="gallery-title" className="display-m mt-6" data-reveal="up">
                  From the room <em className="text-walnut">to the detail.</em>
                </h2>
              </div>
              {sample && <p className="meta max-w-xs text-stone-ink">Illustrative elevations. Approved photography will replace them.</p>}
            </div>
            <ProjectGallery media={project.gallery} />
          </div>
        </section>
      )}

      {/* 5 — Enquiry */}
      <section data-tone="dark" aria-labelledby="enquire-title" className="on-dark section bg-espresso text-ivory">
        <div className="shell grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-6 md:col-start-2">
            <SectionLabel index="03" className="text-bronze-light">
              Something similar
            </SectionLabel>
            <h2 id="enquire-title" className="display-m mt-6" data-reveal="up">
              Planning a {project.type.toLowerCase()} <em className="text-bronze-light">of your own?</em>
            </h2>
          </div>
          <div className="col-span-4 self-end md:col-span-4 md:col-start-8">
            <p className="text-mist" data-reveal="up">
              Share photographs of the space, rough measurements and a few references. We will talk through what is possible.
            </p>
            <div className="mt-8" data-reveal="up">
              <EnquiryButton request={{ context: "project", path: `/projects/${project.slug}`, projectTitle: project.title }} variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 6 — Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section shell">
          <div className="flex items-end justify-between gap-6">
            <div>
              <SectionLabel index="04" className="text-walnut">
                Continue
              </SectionLabel>
              <h2 id="related-title" className="display-m mt-6">
                More layouts
              </h2>
            </div>
            <Link href="/projects" className="link-line eyebrow hidden min-h-11 items-center sm:inline-flex">
              All projects
            </Link>
          </div>
          <div className="grid-editorial mt-12 gap-y-14 md:mt-16">
            {related.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                aspect={i === 0 ? "aspect-[3/2]" : "aspect-[4/5]"}
                sizes="(min-width: 768px) 45vw, 100vw"
                className={i === 0 ? "col-span-4 md:col-span-7" : "col-span-4 md:col-span-4 md:col-start-9 md:mt-24"}
              />
            ))}
          </div>
          <Link href="/projects" className="link-line eyebrow mt-12 inline-flex min-h-11 items-center sm:hidden">
            All projects
          </Link>
        </section>
      )}
    </>
  );
}
