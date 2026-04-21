FROM node:20-slim
RUN npm install -g pnpm
WORKDIR /app
# Copia TUDO da raiz (incluindo pnpm-workspace.yaml)
COPY . .
# Remove node_modules possivelmente copiados do Windows para não quebrar a instalação
RUN rm -rf node_modules apps/*/node_modules packages/*/node_modules
# Instala as dependências usando o contexto do workspace
RUN pnpm install --no-frozen-lockfile
EXPOSE 5173
# Comando focado no app web
CMD ["pnpm", "--filter", "web", "run", "dev", "--", "--host"]