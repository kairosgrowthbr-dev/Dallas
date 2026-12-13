#!/bin/bash
# Abre o site no navegador, em http://localhost:8082 (ou a próxima porta livre).
# Para parar, feche esta janela.
cd "$(dirname "$0")" || exit 1
if [ ! -f site/index.html ]; then
  echo 'Não achei a pasta "site". Descompacte o zip inteiro.'
  read -r
  exit 1
fi

# fecha um servidor antigo deste site que tenha ficado aberto (ele mostraria a versão velha)
pkill -f "servidor-mac.pl" >/dev/null 2>&1 && sleep 1

# 1) o Perl que vem em todo Mac (com suporte aos vídeos no Safari)
if command -v perl >/dev/null 2>&1 && perl -MIO::Socket::IP -e 1 >/dev/null 2>&1; then
  exec perl ./servidor-mac.pl site
fi

# 2) se não tiver Perl, tenta Python, Ruby ou Node
cd site || exit 1
PORT=8082
while (echo >"/dev/tcp/127.0.0.1/$PORT") >/dev/null 2>&1; do PORT=$((PORT + 1)); done
URL="http://localhost:$PORT/"
echo ""
echo "  Site da Dalas Marketing rodando em $URL"
echo "  Inglês: ${URL}en/   Espanhol: ${URL}es/"
echo "  Projetos: ${URL}projetos/   Grupo Kairos: ${URL}grupo/"
echo ""
echo "  Para parar, feche esta janela."
echo ""
( sleep 1.5; open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null ) &

# python3 só se for de verdade (no Mac sem as ferramentas de desenvolvedor, /usr/bin/python3 é um atalho que pede instalação)
if command -v python3 >/dev/null 2>&1 && { [ "$(command -v python3)" != "/usr/bin/python3" ] || xcode-select -p >/dev/null 2>&1 || [ "$(uname)" != "Darwin" ]; }; then
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
elif command -v ruby >/dev/null 2>&1 && ruby -e 'require "webrick"' >/dev/null 2>&1; then
  exec ruby -run -e httpd . -p "$PORT" --bind-address=127.0.0.1
elif command -v npx >/dev/null 2>&1; then
  exec npx --yes serve -l "$PORT" .
else
  echo "Não achei como abrir um servidor neste Mac."
  echo "Instale o Node.js em https://nodejs.org e abra este arquivo de novo."
  read -r
fi
