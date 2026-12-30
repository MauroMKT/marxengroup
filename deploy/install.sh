#!/usr/bin/env bash
# Install/update Marxen Group on Ubuntu (22.04 → 26.04). Run as root from /var/www/marxen.
set -euo pipefail
APP=/var/www/marxen

rm -f /etc/apt/sources.list.d/mongodb-org-8.0.list
apt-get update
apt-get install -y nginx git curl certbot python3-certbot-nginx
if ! docker compose version >/dev/null 2>&1; then
  apt-get install -y docker.io docker-compose-v2 || curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker nginx

[ -f "$APP/backend/.env" ] || { echo "Manca $APP/backend/.env (copia deploy/backend.env.example e compilalo)"; exit 1; }

echo "REACT_APP_BACKEND_URL=https://marxengroup.com" > "$APP/frontend/.env"
docker run --rm -v "$APP/frontend":/src -w /src node:22 \
  sh -c "yarn install --network-timeout 600000 && yarn build"

cd "$APP/deploy"
docker compose up -d --build

[ -f /etc/nginx/sites-available/marxen ] || cp "$APP/deploy/nginx-marxen.conf" /etc/nginx/sites-available/marxen
ln -sf /etc/nginx/sites-available/marxen /etc/nginx/sites-enabled/marxen
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
if [ -d /etc/letsencrypt/live/marxengroup.com ] && ! grep -q "listen 443" /etc/nginx/sites-available/marxen; then
  certbot --nginx -d marxengroup.com -d www.marxengroup.com --reinstall --redirect -n
fi
echo "OK. Prima installazione? Esegui: certbot --nginx -d marxengroup.com -d www.marxengroup.com"
