# Imagen del backend NestJS.
# Se construye con la carpeta raíz del repositorio como contexto:
#   docker build -f apps/api/Dockerfile .

FROM node:22-alpine AS deps
WORKDIR /app

# Prisma necesita OpenSSL para funcionar en Alpine.
RUN apk add --no-cache openssl

# Se copian todos los package.json porque npm instala todo el monorepo a la vez.
COPY package.json package-lock.json ./
COPY packages/types/package.json packages/types/package.json
COPY apps/web/package.json apps/web/package.json
COPY apps/api/package.json apps/api/package.json
RUN npm ci

FROM deps AS build
COPY packages/types packages/types
COPY apps/api apps/api
RUN npm run build -w @okisdl/types && npm run build -w @okisdl/api

# Etapa de desarrollo: código montado desde el ordenador y recarga automática.
FROM build AS dev
WORKDIR /app/apps/api
ENV NODE_ENV=development
CMD ["npx", "nest", "start", "--watch"]

FROM node:22-alpine AS runner
WORKDIR /app/apps/api
ENV NODE_ENV=production

# Prisma necesita OpenSSL también en la imagen final.
RUN apk add --no-cache openssl

COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/packages/types /app/packages/types
COPY --from=build /app/apps/api/dist ./dist
COPY --from=build /app/apps/api/prisma ./prisma

# Aplica las migraciones pendientes y arranca la API.
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
