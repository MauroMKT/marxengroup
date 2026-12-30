#!/usr/bin/env bash
# Install/update Marxen Group on Ubuntu 22.04/24.04. Run as root from /var/www/marxen.
set -euo pipefail
APP=/var/www/marxen

if ! command -v nginx >/dev/null; then
  apt-get update
  apt-get install -y nginx git curl gnupg python3 python3-venv python3-pip certbot python3-certbot-nginx
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
  npm install -g yarn
  curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc | gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor
  . /etc/os-release
  echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu ${VERSION_CODENAME}/mongodb-org/8.0 multiverse" > /etc/apt/sources.list.d/mongodb-org-8.0.list
  apt-get update && apt-get install -y mongodb-org
  systemctl enable --now mongod
fi

cd "$APP/backend"
[ -d venv ] || python3 -m venv venv
venv/bin/pip install --upgrade pip
venv/bin/pip install -r requirements.txt --extra-index-url https://d33sy5i8bnduwe.cloudfront.net/simple/

cd "$APP/frontend"
echo "REACT_APP_BACKEND_URL=https://marxengroup.com" > .env
yarn install --frozen-lockfile
yarn build

chown -R www-data:www-data "$APP"
cp "$APP/deploy/marxen-backend.service" /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now marxen-backend
systemctl restart marxen-backend

cp "$APP/deploy/nginx-marxen.conf" /etc/nginx/sites-available/marxen
ln -sf /etc/nginx/sites-available/marxen /etc/nginx/sites-enabled/marxen
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
echo "OK. Se è la prima installazione: certbot --nginx -d marxengroup.com -d www.marxengroup.com"
