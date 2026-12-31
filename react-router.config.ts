import { rename } from "node:fs/promises";
import type { Config } from "@react-router/dev/config";
import { isFeature, projects } from "./src/content/projects";

export default {
  appDirectory: "src",
  // No server at runtime: each route is rendered to real HTML at build time.
  ssr: false,
  // Article pages come from the same list the site uses, so adding a project
  // file is enough to get its page prerendered.
  prerender: [
    "/",
    "/contents",
    ...projects.filter(isFeature).map(({ slug }) => `/features/${slug}`),
    "/profile",
    "/contact",
    "/404",
  ],
  // Vercel serves /404.html, with a real 404 status, for any address it cannot find.
  buildEnd: () => rename("build/client/404/index.html", "build/client/404.html"),
} satisfies Config;
