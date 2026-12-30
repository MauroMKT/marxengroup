#!/usr/bin/env bash
# Install/update Marxen Group on Ubuntu (22.04 → 26.04). Run as root from /var/www/marxen.
set -euo pipefail
APP=/var/www/marxen

if ! command -v docker >/dev/null; then
  apt-get update
  apt-get install -y nginx git certbot python3-certbot-nginx docker.io docker-compose-v2
  systemctl enable --now docker nginx
fi

[ -f "$APP/backend/.env" ] || { echo "Manca $APP/backend/.env (copia deploy/backend.env.example e compilalo)"; exit 1; }

echo "REACT_APP_BACKEND_URL=https://marxengroup.com" > "$APP/frontend/.env"
docker run --rm -v "$APP/frontend":/src -w /src node:20 \
  sh -c "yarn install --frozen-lockfile --network-timeout 600000 && yarn build"

cd "$APP/deploy"
docker compose up -d --build

cp "$APP/deploy/nginx-marxen.conf" /etc/nginx/sites-available/marxen
ln -sf /etc/nginx/sites-available/marxen /etc/nginx/sites-enabled/marxen
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
echo "OK. Prima installazione? Esegui: certbot --nginx -d marxengroup.com -d www.marxengroup.com"
