# ==========================================
# STAGE 1: Vite React Asset Compilation
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Copy package config files
COPY package*.json ./
COPY tsconfig*.json ./
COPY vite.config.ts ./
COPY tailwind.config.js ./
COPY postcss.config.js ./

# Install packages
RUN npm ci

# Copy index, assets, and source code
COPY index.html ./
COPY src ./src

# Build production optimized client static bundle (outputs /dist)
RUN npm run build

# ==========================================
# STAGE 2: High Performance Static Hosting
# ==========================================
FROM nginx:1.25-alpine AS runner

# Remove default Nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom Nginx proxy configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static assets from builder stage
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html

# Expose web server port
EXPOSE 80

# Boot Nginx
CMD ["nginx", "-g", "daemon off;"]
