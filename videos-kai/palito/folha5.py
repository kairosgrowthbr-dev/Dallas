# folha5.py prefixo n saida.jpg [colunas]  -> junta as fotos numa folha de contato (serve para as duas proporções)
import sys; from PIL import Image
pre, n, saida = sys.argv[1], int(sys.argv[2]), sys.argv[3]; ims = [Image.open(f"{pre}-{i}.jpg") for i in range(n)]
alto = ims[0].height > ims[0].width; col = int(sys.argv[4]) if len(sys.argv) > 4 else (min(n, 7) if alto else min(n, 4)); lin = (n + col - 1) // col
w, h = (260, 462) if alto else (480, 270); im = Image.new("RGB", (col * (w + 4), lin * (h + 4)), "#333")
for i, x in enumerate(ims): im.paste(x.resize((w, h)), ((i % col) * (w + 4), (i // col) * (h + 4)))
im.save(saida, quality=84)
