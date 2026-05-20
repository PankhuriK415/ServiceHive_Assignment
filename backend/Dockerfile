# ==========================================
# STAGE 1: Build & Transpile TypeScript
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package config files
COPY package*.json ./
COPY tsconfig.json ./

# Install all dependencies (including devDependencies for tsc compiler)
RUN npm ci

# Copy backend source directory
COPY src ./src

# Transpile TypeScript to production JavaScript in /dist
RUN npm run build

# ==========================================
# STAGE 2: Lightweight Production Execution
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

# Copy package configurations
COPY package*.json ./

# Install production dependencies only (no devDependencies, very secure and lightweight)
RUN npm ci --only=production

# Copy transpiled output from builder stage
COPY --from=builder /usr/src/app/dist ./dist

# Expose backend service port
EXPOSE 5000

# Start HTTP backend server
CMD ["node", "dist/server.js"]
