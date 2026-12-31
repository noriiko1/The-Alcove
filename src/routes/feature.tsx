import type { ComponentType } from "react";
import { MissingPage } from "../components/MissingPage";
import { findFeature } from "../content/projects";
import { site } from "../content/site";
import { type Feature, isTodo } from "../content/types";
import { Panorama } from "../layouts/Panorama";
import type { LayoutProps } from "../layouts/parts";
import { Portrait } from "../layouts/Portrait";
import { Versus } from "../layouts/Versus";
import { pageMeta } from "../seo";
import type { Route } from "./+types/feature";

const layouts: Record<Feature["layout"], ComponentType<LayoutProps>> = {
  portrait: Portrait,
  versus: Versus,
  panorama: Panorama,
};

export function meta({ params }: Route.MetaArgs) {
  const feature = findFeature(params.slug);
  if (!feature) return [{ title: `Missing page | ${site.title}` }, { name: "robots", content: "noindex" }];
  const { title, summary } = feature;
  return pageMeta({
    title: `${title} | ${site.title}`,
    // A placeholder must never leak into a search result.
    description: isTodo(summary) ? `${title}, by ${site.owner}.` : summary,
    path: `/features/${params.slug}`,
    card: params.slug,
  });
}

export default function FeatureRoute({ params }: Route.ComponentProps) {
  const feature = findFeature(params.slug);
  if (!feature) return <MissingPage />;
  const Layout = layouts[feature.layout];
  return (
    <main id="main">
      <article>
        <Layout feature={feature} />
      </article>
    </main>
  );
}
