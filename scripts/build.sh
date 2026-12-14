#!/usr/bin/env bash
# Gera a versão de produção em dist/: JS e CSS minificados com nome versionado (cache seguro).
set -euo pipefail
rm -rf dist && mkdir -p dist
npx --yes terser@5 app.js --compress passes=2 --mangle --ecma 2020 -o dist/app.tmp.js
npx --yes csso-cli@4 style.css -o dist/style.tmp.css
JSH=$(sha256sum dist/app.tmp.js | cut -c1-10)
CSSH=$(sha256sum dist/style.tmp.css | cut -c1-10)
mv dist/app.tmp.js "dist/app.$JSH.js"
mv dist/style.tmp.css "dist/style.$CSSH.css"
sed -e "s|href=\"style.css\"|href=\"style.$CSSH.css\"|" -e "s|src=\"app.js\"|src=\"app.$JSH.js\"|" index.html > dist/index.html
cp README.md dist/ 2>/dev/null || true
touch dist/.nojekyll
echo "Build pronto: app.$JSH.js style.$CSSH.css"
