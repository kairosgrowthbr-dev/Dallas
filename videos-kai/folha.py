import sys; from PIL import Image
pre, n, saida = sys.argv[1], int(sys.argv[2]), sys.argv[3]; col=min(n,6); lin=(n+col-1)//col
w,h=300,533; im=Image.new("RGB",(col*(w+6),lin*(h+6)),"#222")
for i in range(n): im.paste(Image.open(f"{pre}-{i}.jpg").resize((w,h)),((i%col)*(w+6),(i//col)*(h+6)))
im.save(saida,quality=82)
