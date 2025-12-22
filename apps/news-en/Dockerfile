FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile --ignore-scripts

COPY . .
RUN cd packages/prisma && npx prisma generate --config=./prisma.config.ts
RUN pnpm --filter news-en build

FROM node:20-alpine
WORKDIR /app

# Install pnpm in production stage
RUN corepack enable

# Copy standalone output
COPY --from=builder /app/apps/news-en/.next/standalone ./
COPY --from=builder /app/apps/news-en/.next/static ./.next/static
COPY --from=builder /app/apps/news-en/public ./public

EXPOSE 3000
CMD ["node", "apps/news-en/server.js"]