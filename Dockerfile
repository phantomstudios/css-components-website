FROM node:22-slim AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG SITE_URL
ARG VITE_DOMAIN
ENV SITE_URL=$SITE_URL
ENV VITE_DOMAIN=$VITE_DOMAIN

RUN npm run build

FROM node:22-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8080

COPY --from=builder --chown=node:node /app/.output ./.output

USER node

EXPOSE 8080

CMD ["node", ".output/server/index.mjs"]
