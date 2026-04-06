# Build stage
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

# Production stage
FROM node:20-alpine

WORKDIR /app

# Only install production dependencies for a smaller footprint
COPY package*.json ./
RUN npm install --omit=dev

# Copy built artifacts/src from builder
COPY --from=builder /app/src ./src
COPY --from=builder /app/migrations ./migrations

# Expose port and run server
EXPOSE 5000
CMD ["node", "src/server.js"]
