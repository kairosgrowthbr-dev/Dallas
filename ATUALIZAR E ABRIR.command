#!/bin/bash
# Monta o site de novo com as mudanças que você (ou o Claude) fez nos arquivos
# e abre em http://localhost:8082. Precisa do Node.js (https://nodejs.org).
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Precisa do Node.js. Instale em https://nodejs.org e abra este arquivo de novo."
  read -r
  exit 1
fi
[ -d node_modules ] || npm install || { echo "Erro ao instalar."; read -r; exit 1; }
npm run build || { echo "Deu erro ao montar o site."; read -r; exit 1; }
pkill -f "servidor-mac.pl" >/dev/null 2>&1 && sleep 1
exec perl ./local/servidor-mac.pl dist
