# Imagen de la web.
# Se construye con la carpeta raíz del repositorio como contexto:
#   docker build -f apps/web/Dockerfile .

FROM node:22-alpine AS deps
WORKDIR /app

# Se copian todos los package.json porque npm instala todo el monorepo a la vez.
COPY package.json package-lock.json ./
COPY packages/types/package.json packages/types/package.json
COPY apps/web/package.json apps/web/package.json
COPY apps/api/package.json apps/api/package.json
RUN npm ci

# Etapa de desarrollo: servidor Vite con recarga automática.
FROM deps AS dev
COPY . .
# Los tipos compartidos se compilan una vez al construir la imagen.
RUN npm run build -w @okisdl/types
EXPOSE 5173
CMD ["npm", "run", "dev", "-w", "@okisdl/web", "--", "--host", "0.0.0.0"]

FROM deps AS build
COPY packages/types packages/types
COPY apps/web apps/web
RUN npm run build -w @okisdl/types && npm run build -w @okisdl/web

# Etapa de producción: archivos estáticos servidos por Nginx.
FROM nginx:1.27-alpine AS prod
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
