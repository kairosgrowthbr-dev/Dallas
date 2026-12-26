# folha.py pasta saida colunas largura
import sys,glob; from PIL import Image,ImageDraw
p,o,W,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); f=sorted(glob.glob(p+"/*.jpg")); a=Image.open(f[0]); h=round(a.height*w/a.width)
t=Image.new("RGB",(W*w,-(-len(f)//W)*h))
for i,q in enumerate(f):
    im=Image.open(q).resize((w,h)); ImageDraw.Draw(im).text((6,h-14),q.split("/q")[-1][:-4],fill=(120,255,120)); t.paste(im,((i%W)*w,(i//W)*h))
t.save(o)
