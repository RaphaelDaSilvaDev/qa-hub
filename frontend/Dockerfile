# --- Estágio 1: Dependências ---
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install

# --- Estágio 2: Build (Aqui é onde a mágica acontece) ---
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Isso garante que a pasta /app/dist seja criada DENTRO da imagem
RUN npm run build

# --- Estágio 3: Desenvolvimento (Para você usar no dia a dia) ---
FROM node:22-alpine AS development
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]

# --- Estágio 4: Produção (Para quem só quer rodar o app pronto) ---
FROM nginx:stable-alpine AS production
# Copiamos do estágio 'builder', que garantidamente executou o build
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]