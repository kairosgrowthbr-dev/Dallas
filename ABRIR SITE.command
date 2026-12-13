#!/bin/bash
# Abre o site pronto em http://localhost:8082 (não precisa instalar nada).
cd "$(dirname "$0")" || exit 1
if [ ! -f site-pronto/index.html ]; then
  echo 'Não achei a pasta "site-pronto". Use o zip inteiro.'
  read -r
  exit 1
fi
pkill -f "servidor-mac.pl" >/dev/null 2>&1 && sleep 1
exec perl ./local/servidor-mac.pl site-pronto
