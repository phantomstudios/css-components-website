import { createFileRoute } from "@tanstack/react-router";

import { getAllFrontmatter } from "@/content";

function getSiteUrl(request: Request) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL;
  }
  if (process.env.VITE_DOMAIN) {
    return `https://${process.env.VITE_DOMAIN}`;
  }
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  const { origin } = new URL(request.url);
  return origin.includes("localhost") || origin.includes("127.0.0.1")
    ? "https://www.css-components.net"
    : origin;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const host = getSiteUrl(request).replace(/\/+$/, "");
        const docs = getAllFrontmatter();
        const urls = [
          `${host}/`,
          ...docs.map((doc) => `${host}/docs/${doc.slug}`),
        ];

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n")}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
