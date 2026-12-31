import type { MetaDescriptor } from "react-router";
import { site } from "./content/site";

const cards = import.meta.glob<string>("./assets/social/*.jpg", { eager: true, import: "default", query: "?url" });

/**
 * Everything a search result or a pasted link shows for one page. `card` names a
 * picture in assets/social, made by `npm run social`; without one, the cover's is used.
 */
export function pageMeta(page: { title: string; description: string; path: string; card: string }): MetaDescriptor[] {
  const { title, description, path } = page;
  // Link previews need full addresses. Only Vercel knows the domain, at build time.
  const origin = import.meta.env.SITE_ORIGIN;
  const url = origin + path;
  const image = cards[`./assets/social/${page.card}.jpg`] ?? cards["./assets/social/cover.jpg"];
  return [
    { title },
    { name: "description", content: description },
    ...(origin ? [{ tagName: "link", rel: "canonical", href: url }] : []),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.title },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    ...(image
      ? [
          { property: "og:image", content: origin + image },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { property: "og:image:alt", content: title },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : []),
  ];
}
