import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import archivo from "./assets/fonts/archivo-var.woff2?url";
import michroma from "./assets/fonts/michroma.woff2?url";
import { MissingPage } from "./components/MissingPage";
import { SiteHeader } from "./components/SiteHeader";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/global.css";
import type { Route } from "./+types/root";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0b0e14" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        {[michroma, archivo].map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={href} />
        ))}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      {children}
    </>
  );
}

export default function Root() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

/** An unknown article gets the missing page. Anything else is a real fault, and says so. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return (
    <Shell>
      {isRouteErrorResponse(error) && error.status === 404 ? (
        <MissingPage />
      ) : (
        <main id="main" style={{ padding: "4rem var(--gutter)", minHeight: "70svh" }}>
          <h1>Something broke</h1>
          <p>
            This page failed to load. Reload it, or <a href="/">go back to the cover</a>.
          </p>
        </main>
      )}
    </Shell>
  );
}
