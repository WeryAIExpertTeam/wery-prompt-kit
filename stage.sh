#!/bin/sh
set -eu
cd "$(dirname "$0")"
base=${1:-}
base=${base%/}
printf '%s\n' "$base" | grep -Eq '^https://[a-zA-Z0-9.-]+(/[a-zA-Z0-9._~-]+)*$' || { echo 'Pass the final HTTPS site URL' >&2; exit 2; }
mkdir -p public/ja public/ko
cp index.html styles.css app.js _headers public/
for locale in ja ko; do cp "$locale/index.html" "public/$locale/"; done
for file in sitemap.xml robots.txt; do sed "s|__SITE_URL__|$base|g" "$file" > "public/$file"; done
