import { projects } from "@/data/projects";
import { articles } from "@/data/journal";
import type { JournalArticle, Project } from "@/types/catalogue";

/**
 * Editorial queries. Pages read projects and journal articles only through these helpers so that
 * drafts can never leak into rendered pages, links or the sitemap.
 */

const isPublished = <T extends { publication: string }>(x: T) => x.publication === "published";

// Projects ---------------------------------------------------------------------------------------

export function getProjects(): Project[] {
  return projects.filter(isPublished);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Distinct project types in data order, for filters. */
export function getProjectTypes(): string[] {
  return [...new Set(getProjects().map((p) => p.type))];
}

/** Explicit related projects first, then projects sharing a category. Max `limit`. */
export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const all = getProjects().filter((p) => p.slug !== project.slug);
  const picked: Project[] = [];
  const add = (p: Project | undefined) => {
    if (p && !picked.some((x) => x.slug === p.slug) && picked.length < limit) picked.push(p);
  };
  project.related.forEach((slug) => add(all.find((p) => p.slug === slug)));
  all.filter((p) => p.categories.some((c) => project.categories.includes(c))).forEach(add);
  all.forEach(add);
  return picked;
}

export function isSample(p: Pick<Project, "status">): boolean {
  return p.status === "sample";
}

export function projectHref(slug: string) {
  return `/projects/${slug}`;
}

// Journal ----------------------------------------------------------------------------------------

/** Newest first; data order breaks ties. */
export function getArticles(): JournalArticle[] {
  return articles
    .filter(isPublished)
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.date.localeCompare(x.a.date) || x.i - y.i)
    .map(({ a }) => a);
}

export function getArticle(slug: string): JournalArticle | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function getRelatedArticles(article: JournalArticle, limit = 3): JournalArticle[] {
  const all = getArticles().filter((a) => a.slug !== article.slug);
  const picked: JournalArticle[] = [];
  const add = (a: JournalArticle | undefined) => {
    if (a && !picked.some((x) => x.slug === a.slug) && picked.length < limit) picked.push(a);
  };
  article.related.forEach((slug) => add(all.find((a) => a.slug === slug)));
  all.filter((a) => a.category === article.category).forEach(add);
  all.forEach(add);
  return picked;
}

export function articleHref(slug: string) {
  return `/journal/${slug}`;
}

/** "15 October 2026" — fixed locale and UTC so server and client agree. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
