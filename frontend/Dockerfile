# Build stage
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
# We must build explicitly mapping the API URL to the relative server path using environment variables. 
# Our nginx proxy maps /api directly to the backend container.
ENV VITE_API_BASE_URL=/api
RUN npm run build

# Production stage
FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy Vite build output to nginx document root
COPY --from=builder /app/dist /usr/share/nginx/html

# Overwrite default nginx config with our tailored config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
