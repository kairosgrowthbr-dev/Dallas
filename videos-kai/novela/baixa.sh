# baixa.sh <url> <arquivo>   (sempre dentro de novela/clipes)
cd "$(dirname "$0")/clipes" && curl -sS -m 120 -o "$2" "$1" -w "%{http_code} %{size_download}\n" && ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 "$2"
