
# ==========================================
# STAGE 1: BUILD
# ==========================================
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    openssl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js dependencies
COPY package*.json ./

RUN npm ci --include=dev

# Copy application source
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build NestJS application
RUN npm run build

# Remove development dependencies
RUN npm prune --omit=dev

# ==========================================
# STAGE 2: PRODUCTION
# ==========================================
FROM node:22-bookworm-slim AS production

WORKDIR /app

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    openssl \
    ca-certificates \
    fontconfig \
    fonts-dejavu-core \
    && rm -rf /var/lib/apt/lists/*

# Environment configuration
ENV NODE_ENV=production
ENV PORT=3000

# Copy compiled application
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/prisma ./prisma

# Copy PDF resources
COPY --from=builder --chown=node:node /app/fonts ./fonts
COPY --from=builder --chown=node:node /app/queries ./queries

# Images, logos and static assets
COPY --from=builder --chown=node:node /app/src/assets ./src/assets

# Run as non-root user
USER node

# Application port
EXPOSE 3000

# Start NestJS
CMD ["node", "dist/main.js"]
