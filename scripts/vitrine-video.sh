#!/bin/zsh
# Prepara a gravação de tela de um site novo para a vitrine (clipe curto, sem som, 16:10, e a imagem de capa).
#   scripts/vitrine-video.sh "caminho/gravacao.mov" nome-do-site [inicio=0] [duracao=14] [velocidade=1] [segundo-da-capa=1]
# Gera public/media/vitrine/<nome>.mp4 e public/images/vitrine/<nome>.webp.
# Depois copie um <li class="site"> do index.html (seção #projetos-cta), uma .obra do projetos/index.html
# e os cartões .mini do palco, trocando o nome, a legenda, as cores e o id do arquivo.
set -e
ORIGEM="$1"; ID="$2"; INI="${3:-0}"; DUR="${4:-14}"; VEL="${5:-1}"; CAPA="${6:-1}"
[ -f "$ORIGEM" ] && [ -n "$ID" ] || { echo "uso: $0 gravacao.mov nome-do-site [inicio] [duracao] [velocidade] [segundo-da-capa]"; exit 1; }
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$RAIZ/public/media/vitrine" "$RAIZ/public/images/vitrine"
CORTE='crop=trunc(ih*1.6/2)*2:ih'   # recorte central em 16:10: o conteúdo dos sites fica no meio
ffmpeg -v error -y -ss "$INI" -t "$DUR" -i "$ORIGEM" -an \
  -vf "$CORTE,setpts=PTS/$VEL,fps=30,scale=1040:650:flags=lanczos" \
  -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart "$RAIZ/public/media/vitrine/$ID.mp4"
ffmpeg -v error -y -ss "$CAPA" -i "$ORIGEM" -frames:v 1 -vf "$CORTE,scale=1040:650:flags=lanczos" "${TMPDIR:-/tmp}/$ID-capa.png"
cwebp -quiet -q 80 "${TMPDIR:-/tmp}/$ID-capa.png" -o "$RAIZ/public/images/vitrine/$ID.webp"
ls -la "$RAIZ/public/media/vitrine/$ID.mp4" "$RAIZ/public/images/vitrine/$ID.webp"
