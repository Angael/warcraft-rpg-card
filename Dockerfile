FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/handbook/package.json packages/handbook/package.json
RUN corepack enable && corepack prepare pnpm@10.33.2 --activate && pnpm --filter @wrpg/web... install --frozen-lockfile

COPY . .
ARG VITE_GOOGLE_CLIENT_ID
ENV VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID
RUN pnpm build

FROM nginx:stable-alpine AS final

WORKDIR /usr/share/nginx/html

COPY --from=builder /app/apps/web/dist ./
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
