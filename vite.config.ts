import path from "node:path";
import fs from "node:fs";

import { defineConfig } from "vite";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import remarkFrontmatter from "remark-frontmatter";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import mdx from "@mdx-js/rollup";

const siteUrl = process.env.VITE_DOMAIN
  ? `https://${process.env.VITE_DOMAIN}`
  : process.env.NEXT_PUBLIC_DOMAIN
    ? `https://${process.env.NEXT_PUBLIC_DOMAIN}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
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
    nitro(),
    viteReact({
      include: /\.(jsx|js|mdx|md|tsx|ts)$/,
    }),
  ],
});
