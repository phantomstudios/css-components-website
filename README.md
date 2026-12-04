## CSS Components Site

This is the source code of the [CSS Components documentation](https://css-components.net) website.

---

This project is built with [TanStack Start](https://tanstack.com/start) and [Vite](https://vite.dev/).

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/routes/index.tsx`. The page auto-updates as you edit the file.

## Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm run build` — Build and prerender the application (including `sitemap.xml`)
- `npm run start` — Start the production Nitro server (`node .output/server/index.mjs`, respects `PORT` and `HOST`)
- `npm run lint` — Run TypeScript typechecking and ESLint
- `npm run generate:css` — Regenerate CSS Components `styles.ts` files

## Environment Variables & Container Deployment

- `SITE_URL` (optional) — Full canonical URL for sitemap generation (e.g. `https://www.css-components.net`)
- `VITE_DOMAIN` (optional) — Domain name fallback if `SITE_URL` is not set (prefixed with `https://`)
- `PORT` / `HOST` — Server listen address for Cloud Run / container deployments (the included `Dockerfile` defaults to `0.0.0.0:8080`)

## Learn More

- [TanStack Start Documentation](https://tanstack.com/start/latest)
- [TanStack Router Documentation](https://tanstack.com/router/latest)
