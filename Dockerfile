FROM node:24-alpine@sha256:da569d43a16b0fb87cfd57abdbf55e8bf7175a19683ebca4328bbddb68061a4c AS build
WORKDIR /mani
COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/package.json
RUN npm ci --no-audit --no-fund
COPY apps/web ./apps/web
COPY data ./data
COPY scripts/preparar_web.mjs ./scripts/preparar_web.mjs
COPY LICENSE NOTICE THIRD_PARTY_NOTICES.txt ./
RUN npm run build

FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
ARG MANI_REVISAO=local
LABEL org.opencontainers.image.title="Mani web" \
      org.opencontainers.image.source="https://github.com/ruanalvesbuilder/mani" \
      org.opencontainers.image.revision=$MANI_REVISAO
ENV XDG_CONFIG_HOME=/tmp/caddy-config XDG_DATA_HOME=/tmp/caddy-data
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY deploy/rotas-mani.caddy /etc/caddy/rotas-mani.caddy
COPY --from=build --chown=10001:10001 /mani/apps/web/dist /srv
USER 10001:10001
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
