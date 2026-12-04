import type { ReactNode } from "react";

import {
  Scripts,
  Outlet,
  HeadContent,
  createRootRoute,
} from "@tanstack/react-router";

import appCss from "@/styles/app.css?url";
import NotFoundComponent from "@/components/404";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CSS Components" },
      {
        name: "description",
        content:
          "Not another styling system, but a lightweight utility to compose CSS styles into standard React.JS components.",
      },
      { name: "keywords", content: "css, component, utility" },
      { property: "og:title", content: "CSS Components" },
      {
        property: "og:description",
        content:
          "Not another styling system, but a lightweight utility to compose CSS styles into standard React.JS components.",
      },
      { property: "og:url", content: "https://www.css-components.net" },
      {
        property: "og:image",
        content: "https://www.css-components.net/banner.png",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CSS Components" },
      { name: "twitter:creator", content: "@phntmLDN" },
      {
        name: "twitter:image",
        content: "https://www.css-components.net/banner.png",
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <NotFoundComponent text="Uh oh! This page couldn't be found. 🤷‍♂️" />
  ),
});

function RootComponent() {
  return <Outlet />;
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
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
