import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/cover.tsx"),
  route("contents", "routes/contents.tsx"),
  route("features/:slug", "routes/feature.tsx"),
  route("profile", "routes/profile.tsx"),
  route("contact", "routes/contact.tsx"),
  ...(process.env.NODE_ENV === "development"
    ? [route("dev/halftone", "dev/halftone.tsx"), route("dev/social/:card", "dev/social.tsx")]
    : []),
  route("*", "routes/missing.tsx"),
] satisfies RouteConfig;
