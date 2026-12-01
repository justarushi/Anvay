FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docker-entrypoint-env.sh /docker-entrypoint.d/40-anvay-env.sh
RUN sed -i 's/\r$//' /docker-entrypoint.d/40-anvay-env.sh && chmod +x /docker-entrypoint.d/40-anvay-env.sh
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
