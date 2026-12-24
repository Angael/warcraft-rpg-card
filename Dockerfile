# One image for the whole app: the Vite SPA + the API (Hono on Bun, SQLite), compiled to a single binary.
# Build context: repo root. Data: mount a volume at /data.

FROM node:24-alpine AS web
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY apps/api/package.json apps/api/package.json
COPY packages/campaign/package.json packages/campaign/package.json
COPY packages/handbook/package.json packages/handbook/package.json
RUN corepack enable && corepack prepare pnpm@10.33.2 --activate \
  && pnpm --filter @wrpg/web... --filter @wrpg/api install --frozen-lockfile
COPY . .
RUN pnpm build

FROM oven/bun:1-alpine AS api
WORKDIR /app
COPY --from=web /app /app
RUN cd apps/api && bun build src/server.ts --compile --minify --outfile /server

FROM alpine:3.22
RUN apk add --no-cache libstdc++ libgcc \
  && adduser -D -H app && mkdir /data && chown app:app /data
COPY --from=api /server /app/server
COPY --from=web /app/apps/web/dist /app/public
ENV NODE_ENV=production PORT=3000 DATABASE_PATH=/data/wrpg.sqlite STATIC_DIR=/app/public
VOLUME /data
USER app
EXPOSE 3000
CMD ["/app/server"]
