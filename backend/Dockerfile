# --- Estágio 1: Base (Dependências) ---
FROM node:22-alpine AS base

RUN apk add --no-cache openssl libc6-compat

WORKDIR /usr/src/app

RUN mkdir -p dist && chmod -R 777 dist

COPY package*.json ./
COPY prisma ./prisma/
RUN npm install
RUN npx prisma generate

# --- Estágio 2: Builder (Compilação) ---
FROM base AS builder
COPY . .
RUN npm run build

# --- Estágio 3: Development (Para o seu dia a dia) ---
FROM base AS development
RUN npm install -g @nestjs/cli

COPY . .
# Copia o script e garante permissão
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh
EXPOSE 3000
ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["npm", "run", "start:dev"]

# --- Estágio 4: Production (Otimizado) ---
FROM node:22-alpine AS production
RUN apk add --no-cache openssl libc6-compat
WORKDIR /usr/src/app
# Copiamos apenas o necessário para rodar
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/prisma ./prisma
COPY --from=builder /usr/src/app/docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["npm", "run", "start:prod"]