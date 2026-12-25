FROM node:22-alpine AS build

WORKDIR /app

# Builda o workspace a partir da raiz do monorepo:
# docker build -f apps/web/Dockerfile -t meu-app-web .
COPY package*.json ./
COPY apps/web/package.json ./apps/web/package.json
COPY apps/mobile/package.json ./apps/mobile/package.json
COPY packages/design-system/package.json ./packages/design-system/package.json
RUN npm ci

COPY packages/design-system ./packages/design-system
COPY apps/web ./apps/web

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build -w @rn-app-template/web

FROM nginx:1.27-alpine

COPY --from=build /app/apps/web/dist /usr/share/nginx/html
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
