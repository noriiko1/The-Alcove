import { type ReactNode, useLayoutEffect, useRef } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import archivo from "./assets/fonts/archivo-var.woff2?url";
import michroma from "./assets/fonts/michroma.woff2?url";
import { SiteHeader } from "./components/SiteHeader";
import { pageAt } from "./content/projects";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/turn.css";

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

/**
 * Runs after a page change is in the document but before the browser shows it.
 * It tells the CSS which way to turn, and moves focus to the new page: without a full
 * page load, a screen reader would otherwise say nothing and keep its old place.
 */
function usePageTurn() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    const back = pageAt(pathname) < pageAt(previous.current);
    document.documentElement.dataset.turn = back ? "back" : "forward";
    previous.current = pathname;
    const main = document.getElementById("main");
    if (!main) return;
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
  }, [pathname]);
}

export default function Root() {
  usePageTurn();
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

/** A real fault, such as a page's code failing to download. Unknown addresses never get here. */
export function ErrorBoundary() {
  return (
    <Shell>
      <main id="main" style={{ padding: "4rem var(--gutter)", minHeight: "70svh" }}>
        <h1>Something broke</h1>
        <p>
          This page failed to load. Reload it, or <a href="/">go back to the cover</a>.
        </p>
      </main>
    </Shell>
  );
}
