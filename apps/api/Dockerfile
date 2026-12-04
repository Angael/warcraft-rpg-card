# Cloud saves API. Build with the repo root as context: docker build -f apps/api/Dockerfile .
# Node runs the TypeScript sources directly (type stripping); SQLite is node:sqlite, so no native modules.
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
RUN corepack enable && corepack prepare pnpm@10.33.2 --activate \
  && pnpm --filter @wrpg/api install --frozen-lockfile --prod

FROM node:24-alpine
ENV NODE_ENV=production PORT=8787 DATABASE_PATH=/data/wrpg.sqlite
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/api/node_modules ./apps/api/node_modules
COPY apps/api/package.json apps/api/package.json
COPY apps/api/src apps/api/src
COPY apps/api/scripts apps/api/scripts
RUN mkdir /data && chown node:node /data
VOLUME /data
USER node
WORKDIR /app/apps/api
EXPOSE 8787
CMD ["node", "src/server.ts"]
