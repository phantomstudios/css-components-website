import path from "node:path";
import fs from "node:fs";

import { defineConfig } from "vite";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import remarkFrontmatter from "remark-frontmatter";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import mdx from "@mdx-js/rollup";

const siteUrl = process.env.SITE_URL
  ? process.env.SITE_URL
  : process.env.VITE_DOMAIN
    ? `https://${process.env.VITE_DOMAIN}`
    : "https://www.css-components.net";

const docSlugs = fs
  .readdirSync(path.resolve("data/docs"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

const pages = [
  { path: "/" },
  ...docSlugs.map((slug) => ({ path: `/docs/${slug}` })),
];

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    noExternal: ["react-syntax-highlighter"],
  },
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          [remarkMdxFrontmatter, { name: "frontmatter" }],
        ],
      }),
    },
    tanstackStart({
      pages,
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        failOnError: true,
      },
      sitemap: {
        enabled: true,
        host: siteUrl,
      },
    }),
    nitro({
      routeRules: {
        "/**": {
          headers: {
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "X-XSS-Protection": "1; mode=block",
            "Strict-Transport-Security":
              "max-age=63072000; includeSubDomains; preload",
          },
        },
      },
    }),
    viteReact({
      include: /\.(jsx|js|mdx|md|tsx|ts)$/,
    }),
  ],
});
