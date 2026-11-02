import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { captureUtm } from "@/lib/tracking";
import { applySiteTexts } from "@/lib/site-text";
import { getSiteTexts } from "@/lib/site-text.functions";

function NotFoundComponent() {
  return (
    <section className="section">
      <div className="section-inner">
        <p className="section-eyebrow">404</p>
        <h1 style={{ fontSize: 34, margin: 0 }}>{content.ui.notFoundTitle}</h1>
        <p className="section-text">{content.ui.notFoundText}</p>
        <div className="calc-actions">
          <Button asChild variant="hero" size="cta">
            <Link to="/">{content.ui.notFoundLink}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="section" style={{ minHeight: "60vh" }}>
      <div className="section-inner">
        <h1 style={{ fontSize: 30, margin: 0 }}>{content.ui.errorTitle}</h1>
        <p className="section-text">{content.ui.errorText}</p>
        <div className="calc-actions">
          <Button
            variant="hero"
            size="cta"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            {content.ui.errorRetry}
          </Button>
          <Button asChild variant="outlineLight" size="cta">
            <a href="/">{content.ui.notFoundLink}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    const siteTexts = await getSiteTexts();
    applySiteTexts(siteTexts);
    return { siteTexts };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0B3D33" },
      { property: "og:site_name", content: "CONTÍNUA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    // Metricool (análise do site). Carrega de forma assíncrona.
    scripts: [
      {
        children:
          'function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"c72ecb38672534242449d7dff5020a3c"})});',
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // Edições de texto salvas pelo agente valem antes de as páginas renderizarem.
  applySiteTexts(Route.useLoaderData()?.siteTexts ?? []);
  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteShell>
        <Outlet />
      </SiteShell>
    </QueryClientProvider>
  );
}
