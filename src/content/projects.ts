import type { Feature, Project } from "./types";

// Vite collects every file in ./projects at build time. The filename is the URL
// slug, so adding a project means adding one file and touching nothing else.
const files = import.meta.glob<Project>("./projects/*.ts", { eager: true, import: "default" });

export type Entry<P extends Project = Project> = P & { slug: string };

export const projects: Entry[] = Object.entries(files)
  .map(([path, project]) => ({
    ...project,
    slug: path.replace("./projects/", "").replace(/\.ts$/, ""),
  }))
  .toSorted((a, b) => a.page - b.page);

export function isFeature(entry: Entry): entry is Entry<Feature> {
  return entry.kind !== "teaser";
}

export function findFeature(slug: string): Entry<Feature> | undefined {
  return projects.filter(isFeature).find((entry) => entry.slug === slug);
}

/** Pages that follow the articles, so they move back when a project is added. */
const lastArticle = Math.max(...projects.filter(isFeature).map(({ page }) => page));
export const pages = { contents: 2, profile: lastArticle + 4, contact: lastArticle + 6 };

/** Where an address falls in the issue, so a page turn knows which way to go. */
export function pageAt(pathname: string): number {
  const [section = "", slug = ""] = pathname.split("/").filter(Boolean);
  if (section === "features") return findFeature(slug)?.page ?? Infinity;
  if (section in pages) return pages[section as keyof typeof pages];
  return section ? Infinity : 0; // the cover is 0, a missing page is past the end
}

/** The article after this one, looping back to the first. */
export function nextFeature(current: Entry<Feature>): Entry<Feature> {
  const features = projects.filter(isFeature);
  const at = features.findIndex((entry) => entry.slug === current.slug);
  return features[(at + 1) % features.length] ?? current;
}
