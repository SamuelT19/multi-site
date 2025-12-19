FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter news-ar build

FROM node:20-alpine
WORKDIR /app

COPY --from=builder /app/apps/news-ar/.next ./.next
COPY --from=builder /app/apps/news-ar/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["pnpm", "--filter", "news-ar", "start"]