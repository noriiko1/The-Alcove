/** A value that may still be missing. Missing values render as a visible [TODO: ...]. */
export type Fill<T> = T | { todo: string };

/** Either a working link, or a plain statement of why there isn't one. */
export type Link = { href: string } | { unavailable: string };

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type ProjectBase = {
  title: string;
  /** Page number in the issue. Also sets the running order. */
  page: number;
  status?: "in-progress" | "planned";
  /** One line for the cover and contents page. */
  coverLine: Fill<string>;
};

export type Feature = ProjectBase & {
  kind: "cover-story" | "feature";
  /** Which page design the article uses. See src/layouts. */
  layout: "portrait" | "versus" | "panorama";
  headline: Fill<string>;
  summary: Fill<string>;
  credit: Fill<string>;
  problem: Fill<string[]>;
  decision: { title: Fill<string>; body: Fill<string[]> };
  result: Fill<string[]>;
  pullQuote: Fill<string>;
  screenshots: Fill<Screenshot[]>;
  specs: { label: string; value: Fill<string> }[];
  /** What Jason used here. Listed under this project on the profile page. */
  skills: Fill<string[]>;
  links: { demo: Fill<Link>; code: Fill<Link> };
};

/** A project with no article yet. It has no links or body to point at. */
export type Teaser = ProjectBase & { kind: "teaser"; detail: Fill<string> };

export type Project = Feature | Teaser;

export function isTodo(value: unknown): value is { todo: string } {
  return typeof value === "object" && value !== null && "todo" in value;
}
