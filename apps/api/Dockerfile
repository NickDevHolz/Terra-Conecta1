FROM node:20-slim

# Instala openssl, requisito para a engine do Prisma rodar corretamente no Linux
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

RUN npm install -g pnpm
WORKDIR /app
COPY . .
RUN rm -rf node_modules apps/*/node_modules packages/*/node_modules
RUN pnpm install --no-frozen-lockfile
EXPOSE 3000
CMD ["pnpm", "--filter", "api", "run", "start:dev"]