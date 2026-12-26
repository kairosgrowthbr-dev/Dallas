# grava.sh nome largura altura
cd "$(dirname "$0")"; mkdir -p partes; s=$(date +%s); for i in 0 1 2 3; do node grava.mjs $2 $3 $i 4 partes/$1-$i.mp4 & done; wait
for i in 0 1 2 3; do echo "file '$1-$i.mp4'"; done > partes/$1.txt; ffmpeg -v error -y -f concat -safe 0 -i partes/$1.txt -c copy partes/$1.mp4; echo "$1 pronto em $(( $(date +%s)-s )) s"; ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv=p=0 partes/$1.mp4
