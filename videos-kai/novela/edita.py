# edita.py plano.json saida.mp4 [--sem-musica-tambem]
# Editor da novela: junta as cenas com zoom, soco de zoom, tremor e impacto nas palavras fortes,
# suspense (escurece, batimento), transições (zoom, chicote, flash, preto), tela dividida,
# cartão de passagem de tempo, cartão final, legenda de uma palavra, efeitos sonoros e música.
# Tempos dentro de uma cena do tipo "clipe" são sempre os tempos do próprio clipe.
import sys, json, os, subprocess, math, re
import numpy as np, soundfile as sf
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W,H=1080,1920; CY=1497; SR=48000; ESC=1.7; NT=5
AQUI=os.path.dirname(os.path.abspath(__file__)); CL=os.path.join(AQUI,'clipes'); FX=os.path.join(AQUI,'sfx')
F7=os.path.join(AQUI,'fontes','Montserrat_700Bold.ttf'); F8=os.path.join(AQUI,'fontes','Montserrat_800ExtraBold.ttf')
PRETO=Image.new('RGB',(W,H),(0,0,0)); BRANCO=Image.new('RGB',(W,H),(255,255,255))
def suave(x): x=min(1.0,max(0.0,x)); return x*x*(3-2*x)
def limpa(p,nome=False):
    if nome: return p.strip().strip('.,;!?')
    return p.strip().strip('.,;!?')
def caminho(a): return a if os.path.isabs(a) else os.path.join(CL,a)

# ---------- quadros ----------
def le_clipe(arq,v0,dur,n,fps,vel=1.0):
    vf=[f"setpts=PTS/{vel}",f"minterpolate=fps={fps}:mi_mode=blend"] if vel!=1 else [f"fps={fps}"]
    vf+=[f"scale={W}:{H}:flags=lanczos","setsar=1"]
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',f'{v0:.3f}','-t',f'{dur*vel+0.25:.3f}','-i',caminho(arq),'-an','-vf',','.join(vf),
        '-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL)
    tam=W*H*3; ult=None
    for k in range(n):
        b=p.stdout.read(tam)
        if len(b)==tam: ult=Image.frombytes('RGB',(W,H),b)
        elif ult is None: raise RuntimeError('sem quadro em '+arq)
        yield ult
    p.stdout.close(); p.kill(); p.wait()
def um_quadro(arq,t):
    b=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.3f}','-i',caminho(arq),'-frames:v','1','-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,check=True).stdout
    return Image.frombytes('RGB',(W,H),b)
def enquadra(im,z,cx,cy,dx=0,dy=0,tam=(W,H)):
    w,h=tam; sw,sh=im.size
    if abs(z-1)<1e-4 and dx==0 and dy==0 and im.size==tam: return im
    ww=sw/z; wh=ww*h/w
    if wh>sh: wh=sh; ww=wh*w/h
    x0=(sw-ww)*cx-dx*ww/w; y0=(sh-wh)*cy-dy*wh/h
    x0=min(max(0,x0),sw-ww); y0=min(max(0,y0),sh-wh)
    return im.transform(tam,Image.AFFINE,(ww/w,0,x0,0,wh/h,y0),resample=Image.BICUBIC)
def zoom_em(c,t,d):
    z=c.get('zoom',1.0)
    if isinstance(z,list): z=z[0]+(z[1]-z[0])*(0.55*t/d+0.45*suave(t/d) if d else 0)
    for s in c.get('_socos',[]):
        fim=s[2] if len(s)>2 else 1e9
        if s[0]<=t<fim: z*=1+(s[1]-1)*(1-(1-min(1.0,(t-s[0])/0.42))**3)
    return z
_VIN=None
def vinheta(im,f):
    global _VIN
    if _VIN is None:
        y,x=np.mgrid[0:H:8,0:W:8].astype('float32'); r=np.hypot((x-W/2)/(W*0.62),(y-H*0.42)/(H*0.62)); _VIN=np.clip(r,0,1)**1.6
    m=Image.fromarray((255*(1-f*_VIN)).astype('uint8'),'L').resize((W,H),Image.BILINEAR)
    return Image.composite(im,PRETO,m)
def borra_lado(im,k): return im.resize((max(6,int(W/k)),H),Image.BILINEAR).resize((W,H),Image.BILINEAR)

# ---------- letras ----------
_C={}
def img_palavra(txt,forte):
    if (txt,bool(forte)) in _C: return _C[(txt,bool(forte))]
    forte=bool(forte); tam=int((112 if forte else 69)*ESC); f=ImageFont.truetype(F8 if forte else F7,tam); asc,desc=f.getmetrics()
    pad=int(44*ESC); w=int(f.getlength(txt))+2*pad; h=asc+desc+2*pad
    im=Image.new('RGBA',(w,h),(0,0,0,0)); s=Image.new('RGBA',(w,h),(0,0,0,0))
    ImageDraw.Draw(s).text((w/2,pad+asc+2*ESC),txt,font=f,anchor='ms',fill=(0,0,0,255),stroke_width=int((7 if forte else 5)*ESC),stroke_fill=(0,0,0,255))
    s=s.filter(ImageFilter.GaussianBlur(7*ESC)); im=Image.alpha_composite(im,s); im=Image.alpha_composite(im,s)
    g=ImageDraw.Draw(im)
    if forte: g.text((w/2,pad+asc),txt,font=f,anchor='ms',fill=(255,222,40,255),stroke_width=int(3*ESC),stroke_fill=(20,14,0,255))
    else: g.text((w/2,pad+asc),txt,font=f,anchor='ms',fill=(255,255,255,255))
    _C[(txt,forte)]=(im,pad+0.62*asc); return _C[(txt,forte)]
_R={}
def cola(im,camada,pivo_y,esc,cx,cy,alfa=1.0):
    k=round(esc/ESC,3); chave=(id(camada),k)
    if chave not in _R:
        if len(_R)>60: _R.clear()
        _R[chave]=camada.resize((max(2,int(camada.width*k)),max(2,int(camada.height*k))),Image.BICUBIC)
    r=_R[chave]; m=r.getchannel('A')
    if alfa<0.999: m=m.point(lambda v:int(v*alfa))
    im.paste(r,(int(cx-r.width/2),int(cy-pivo_y*k)),m)
AMAR=(255,214,10); LY=1484; LT=84
def grupos(pal): return [[w] for w in pal]
_G={}
def img_grupo(ts,at,fo):
    k=(ts,at,fo)
    if k in _G: return _G[k]
    S=2; f=ImageFont.truetype(F8,LT*S); esp=f.getlength(' ')*0.92; larg=[f.getlength(t) for t in ts]; tot=sum(larg)+esp*(len(ts)-1)
    esc=min(1.0,(W-150)*S/tot); 
    if esc<1: f=ImageFont.truetype(F8,int(LT*S*esc)); esp=f.getlength(' ')*0.92; larg=[f.getlength(t) for t in ts]; tot=sum(larg)+esp*(len(ts)-1)
    pad=70*S; w=int(tot)+2*pad; h=LT*S+2*pad; by=pad+int(LT*S*0.80)
    pos=[]; x=pad
    for l in larg: pos.append(x); x+=l+esp
    som=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(som)
    for t,x in zip(ts,pos): d.text((x,by+7*S),t,font=f,anchor='ls',fill=(0,0,0,255),stroke_width=6*S,stroke_fill=(0,0,0,255))
    som=som.filter(ImageFilter.GaussianBlur(7*S)); im=Image.alpha_composite(som,som)
    if False:
        gl=Image.new('RGBA',(w,h),(255,170,0,0)); ImageDraw.Draw(gl).text((pos[at],by),ts[at],font=f,anchor='ls',fill=(255,170,0,190),stroke_width=8*S,stroke_fill=(255,170,0,190)); im=Image.alpha_composite(im,gl.filter(ImageFilter.GaussianBlur(16*S)))
    d=ImageDraw.Draw(im)
    for t,x in zip(ts,pos): d.text((x,by),t,font=f,anchor='ls',fill=(10,10,12,255),stroke_width=2*S,stroke_fill=(10,10,12,255))
    for i,(t,x) in enumerate(zip(ts,pos)): d.text((x,by),t,font=f,anchor='ls',fill=(255,255,255,255))
    _G[k]=(im,S); return _G[k]
def legenda(im,tg,gr,ly=None):
    ly=ly or LY
    for g in gr:
        if g[0][0]-0.03<=tg<g[-1][4]:
            at=max([i for i,w in enumerate(g) if w[0]-0.03<=tg] or [0]); u=tg-g[0][0]+0.03; v=tg-g[at][0]+0.03
            fo=bool(g[at][3]); camada,S=img_grupo(tuple(w[2] for w in g),at,fo)
            e=(1.12 if fo else 1)*(1-0.10*math.exp(-u/0.04))
            r=camada.resize((int(camada.width*e/S),int(camada.height*e/S)),Image.LANCZOS); m=r.getchannel('A'); al=1
            if al<0.999: m=m.point(lambda q:int(q*al))
            im.paste(r,(int(W/2-r.width/2),int(ly-r.height/2)),m)
def texto_img(txt,tam,cor=(255,255,255,255),fonte=F7,sombra=True,esp=0):
    f=ImageFont.truetype(fonte,tam); asc,desc=f.getmetrics(); pad=40
    w=int(f.getlength(txt)+esp*len(txt))+2*pad; h=asc+desc+2*pad; im=Image.new('RGBA',(w,h),(0,0,0,0))
    def escreve(g,dy,fill,**k):
        if esp:
            x=pad
            for ch in txt: g.text((x,pad+asc+dy),ch,font=f,anchor='ls',fill=fill,**k); x+=f.getlength(ch)+esp
        else: g.text((w/2,pad+asc+dy),txt,font=f,anchor='ms',fill=fill,**k)
    if sombra:
        s=Image.new('RGBA',(w,h),(0,0,0,0)); escreve(ImageDraw.Draw(s),2,(0,0,0,255),stroke_width=4,stroke_fill=(0,0,0,255))
        s=s.filter(ImageFilter.GaussianBlur(8)); im=Image.alpha_composite(im,s)
    escreve(ImageDraw.Draw(im),0,cor); return im
def cola_simples(im,camada,cx,cy,alfa=1.0,esc=1.0):
    r=camada if esc==1 else camada.resize((int(camada.width*esc),int(camada.height*esc)),Image.BICUBIC)
    m=r.getchannel('A')
    if alfa<0.999: m=m.point(lambda v:int(v*max(0,alfa)))
    im.paste(r,(int(cx-r.width/2),int(cy-r.height/2)),m)

# ---------- cenas ----------
def fonte(c,n,fps):
    tp=c.get('tipo','clipe'); d=n/fps
    if tp=='clipe':
        for k,im in enumerate(le_clipe(c['arquivo'],c['v'][0],d,n,fps,c.get('vel',1.0))): yield im
    elif tp=='foto':
        base=Image.open(caminho(c['arquivo'])).convert('RGB'); bw,bh=base.size; alvo=bw*H/W
        if alvo<bh: base=base.crop((0,int((bh-alvo)*c.get('cy0',0.5)),bw,int((bh-alvo)*c.get('cy0',0.5)+alvo)))
        for k in range(n): yield base
    elif tp=='dividido':
        a=le_clipe(c['cima']['arquivo'],c['cima']['v'][0],d,n,fps); b=le_clipe(c['baixo']['arquivo'],c['baixo']['v'][0],d,n,fps)
        for k,(x,y) in enumerate(zip(a,b)):
            t=k/fps; im=Image.new('RGB',(W,H),(255,255,255))
            for q,src,y0 in ((c['cima'],x,0),(c['baixo'],y,H//2+5)):
                z=q.get('zoom',1.0); z=z[0]+(z[1]-z[0])*t/d if isinstance(z,list) else z
                im.paste(enquadra(src,z,q.get('cx',0.5),q.get('cy',0.3),tam=(W,H//2-5)),(0,y0))
            yield im
    elif tp=='cartao':
        txt=texto_img(c['texto'],c.get('tam',84),fonte=F8); fd=None
        if c.get('fundo'): fd=Image.blend(um_quadro(c['fundo']['arquivo'],c['fundo']['t']).filter(ImageFilter.GaussianBlur(20)),PRETO,0.5)
        for k in range(n):
            t=k/fps; im=(enquadra(fd,1.08+0.05*t/d,0.5,0.4).copy() if fd else PRETO.copy()); a=min(1,t/0.22)*min(1,(d-t)/0.15)
            cola_simples(im,txt,W/2,H*0.47,a,1+0.05*t/d); yield im
    elif tp=='final':
        fundo=PRETO.copy()
        if c.get('fundo'): fundo=Image.blend(um_quadro(c['fundo']['arquivo'],c['fundo']['t']).filter(ImageFilter.GaussianBlur(26)),PRETO,0.62)
        linhas=[(texto_img(l['texto'],l.get('tam',70),tuple(l.get('cor',[255,255,255]))+(255,),F8 if l.get('forte') else F7),l.get('y',0.5),l.get('t',0)) for l in c['linhas']]
        for k in range(n):
            t=k/fps; im=enquadra(fundo,1+0.06*t/d,0.5,0.5).copy()
            for camada,y,t0 in linhas:
                if t>=t0: u=t-t0; cola_simples(im,camada,W/2,H*y,min(1,u/0.12),1+0.18*math.exp(-u/0.06))
            yield im
_GR=[]
_LUT=[int(max(0,min(255,255*((x/255)+0.055*math.sin(2*math.pi*(x/255-0.5))*0.9)))) for x in range(256)]
_GRAO=None
def acaba(im,sem):
    global _GRAO
    if _GRAO is None: _GRAO=np.random.default_rng(7).normal(0,2.1,(H+64,W+64)).astype('int16')
    im=im.filter(ImageFilter.UnsharpMask(1.6,45,2)).point(_LUT*3); a=np.asarray(im).astype('int16'); y=(sem*37)%64; x=(sem*53)%64
    return Image.fromarray(np.clip(a+_GRAO[y:y+H,x:x+W,None],0,255).astype('uint8'))
def render(job):
    global _GR
    _GR=grupos(job[5])
    i,c,T,n,fps,pal,selos,tmp,crf=job; d=n/fps; out=os.path.join(tmp,f'_e{i:02d}.mp4')
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-c:v','libx264','-preset','medium',
        '-crf',str(crf),'-pix_fmt','yuv420p','-threads','2','-g',str(fps*2),'-bf','2',out],stdin=subprocess.PIPE)
    fortes=[a-T for a,b,txt,forte,fim,_c in pal if forte in (1,2) and -0.6<a-T<d]
    tp=c.get('tipo','clipe'); ent=c.get('entra','corte'); sai=c.get('sai','corte'); selo_img={}
    for k,im in enumerate(fonte(c,n,fps)):
        t=k/fps; z=1.0; dx=dy=0.0; flash=0.0; esc=0.0; borr=0.0; lado=0.0; rola=0
        if tp in ('clipe','foto'): z=zoom_em(c,t,d)
        for tf in fortes:                       # palavra forte: tremor, soco de zoom e clarão
            u=t-tf
            if 0<=u<0.9: z*=1+0.014*math.sin(math.pi*min(1,u/0.9))
        for tr in c.get('_tremor',[]):
            u=t-tr[0]
            if 0<=u<tr[1]: g=tr[2]*(1-u/tr[1]); dx+=g*math.sin(2*math.pi*15*u); dy+=g*0.7*math.cos(2*math.pi*11*u)
        for tf in c.get('_flash',[]):
            u=t-tf
            if 0<=u<0.3: flash=max(flash,0.45*math.exp(-u/0.09))
        sus=0.0
        for s in c.get('_suspense',[]):
            if s[0]<=t: sus=max(sus,s[2]*suave((t-s[0])/0.6)*(1 if t<s[1] else max(0,1-(t-s[1])/0.15)))
        if k<NT:
            p=1-k/NT
            if ent=='zoom': z*=1+0.5*p*p; borr=11*p
            elif ent=='chicote': lado=1+26*p; rola=int(W*0.30*p*p)
            elif ent=='flash': flash=max(flash,0.9*p)
        if k<7 and ent=='preto': esc=max(esc,1-k/7)
        if k>=n-NT:
            p=(k-(n-NT)+1)/NT
            if sai=='zoom': z*=1+0.6*p*p; borr=11*p
            elif sai=='chicote': lado=1+26*p; rola=-int(W*0.30*p*p)
            elif sai=='flash': flash=max(flash,0.55*p*p)
        if k>=n-7 and sai=='preto': esc=max(esc,(k-(n-7)+1)/7)
        if tp in ('clipe','foto'):
            if dx or dy: z=max(z,1.035)
            im=enquadra(im,z,c.get('cx',0.5),c.get('cy',0.5),dx,dy)
        elif tp=='dividido' and (abs(z-1)>1e-3 or dx or dy): im=enquadra(im,max(z,1.03),0.5,0.5,dx,dy)
        if im.readonly or tp=='foto': im=im.copy()
        if sus>0: im=vinheta(ImageEnhance.Color(im).enhance(1-0.45*sus),0.85*sus)
        if borr>0.5: im=im.filter(ImageFilter.GaussianBlur(borr))
        if lado>1.5:
            im=borra_lado(im,lado)
            if rola: im=Image.fromarray(np.roll(np.asarray(im),rola,axis=1))
        if tp not in ('cartao','final') and lado<=1.5 and borr<=0.5: im=acaba(im,i*997+k)
        if tp not in ('cartao','final'): legenda(im,T+t,_GR,930 if tp=="dividido" else None)
        for s0,s1,txt in selos:
            tg=T+t
            if s0<=tg<s1:
                if txt not in selo_img:
                    l1,l2=txt.split('|'); f1=ImageFont.truetype(F8,46); f2=ImageFont.truetype(F8,60); w=int(max(f1.getlength(l1)+56,f2.getlength(l2.split(' por ')[0]),f2.getlength('por '+l2.split(' por ')[1]))+80)
                    cx=Image.new('RGBA',(w,300),(0,0,0,0)); so=Image.new('RGBA',(w,300),(0,0,0,0))
                    for alvo,cor,st in ((so,(0,0,0,255),8),(cx,(255,255,255,255),5)):
                        d2=ImageDraw.Draw(alvo)
                        d2.text((w/2,158),l2.split(' por ')[0],font=f2,anchor='ms',fill=cor,stroke_width=st,stroke_fill=(10,10,12,255)); d2.text((w/2,228),'por '+l2.split(' por ')[1],font=f2,anchor='ms',fill=cor,stroke_width=st,stroke_fill=(10,10,12,255))
                    d2=ImageDraw.Draw(cx); lw=f1.getlength(l1); d2.rounded_rectangle((w/2-lw/2-26,16,w/2+lw/2+26,84),radius=18,fill=AMAR+(255,)); d2.text((w/2,66),l1,font=f1,anchor='ms',fill=(15,12,0,255))
                    selo_img[txt]=Image.alpha_composite(so.filter(ImageFilter.GaussianBlur(10)),cx)
                cola_simples(im,selo_img[txt],W/2,300,min(1,(tg-s0)/0.2)*min(1,(s1-tg)/0.3))
        if flash>0.02: im=Image.blend(im,BRANCO,min(0.95,flash))
        if esc>0.01: im=Image.blend(im,PRETO,min(1.0,esc))
        enc.stdin.write(im.tobytes())
    enc.stdin.close()
    if enc.wait(): raise RuntimeError('falhou a cena %d'%i)
    return out

# ---------- som ----------
def carrega(arq,a0=None,a1=None):
    cmd=['ffmpeg','-v','error']+(['-ss',f'{a0:.3f}','-to',f'{a1:.3f}'] if a0 is not None else [])+['-i',arq,'-vn','-f','f32le','-ac','2','-ar',str(SR),'-']
    return np.frombuffer(subprocess.run(cmd,stdout=subprocess.PIPE,check=True).stdout,dtype='<f4').reshape(-1,2).astype('float64')
def nivela(x,alvo=-21.0):
    k=SR//20; m=len(x)//k
    if m<2: return x
    e=np.sqrt((x[:m*k].reshape(m,k,2)**2).mean((1,2))); a=e[e>10**(-45/20)]
    if len(a)<3: return x
    g=alvo-20*np.log10(np.sqrt((a**2).mean())); return x*10**(min(14,max(-14,g))/20)
def poe(bus,x,t,ganho=0.0,fi=0.012,fo=0.07):
    x=x*10**(ganho/20); n=len(x)
    if n<8: return
    a=min(n//2,int(SR*fi)); b=min(n//2,int(SR*fo)); x[:a]*=np.linspace(0,1,a)[:,None]; x[n-b:]*=np.linspace(1,0,b)[:,None]
    i=int(round(t*SR))
    if i<0: x=x[-i:]; i=0
    x=x[:max(0,len(bus)-i)]; bus[i:i+len(x)]+=x
_FX={}
def efeito(nome):
    if nome not in _FX: _FX[nome]=sf.read(os.path.join(FX,nome+'.wav'),dtype='float64')[0]
    return _FX[nome].copy()

def main():
    plano=json.load(open(sys.argv[1])); saida=sys.argv[2]; fps=plano.get('fps',24)
    tmp=os.path.join(AQUI,os.environ.get('PASTA','_tmp')); os.makedirs(tmp,exist_ok=True)
    cenas=plano['cenas']; ns=[]; Ts=[]; T=0.0
    for c in cenas:
        tp=c.get('tipo','clipe'); vel=c.get('vel',1.0)
        d=(c['v'][1]-c['v'][0])/vel if tp=='clipe' else c['dur']
        n=max(1,int(round(d*fps))); ns.append(n); Ts.append(T); T+=n/fps
        v0=c['v'][0] if tp=='clipe' else 0.0
        loc=lambda x,v0=v0,vel=vel:(x-v0)/vel
        c['_socos']=[[loc(s[0]),s[1]]+([loc(s[2])] if len(s)>2 else []) for s in c.get('socos',[])]
        c['_tremor']=[[loc(s[0]),s[1],s[2]] for s in c.get('tremor',[])]
        c['_flash']=[loc(x) for x in c.get('flash',[])]
        c['_suspense']=[[loc(s[0]),loc(s[1]),s[2] if len(s)>2 else 0.6] for s in c.get('suspense',[])]
    total=T; pal=[]
    for c,T0 in zip(cenas,Ts):
        v0=c['v'][0] if c.get('tipo','clipe')=='clipe' else 0.0
        for w in c.get('palavras',[]):
            m=w[3] if len(w)>3 else 0
            if limpa(w[2]): pal.append([T0+(w[0]-v0)/c.get('vel',1.0),T0+(w[1]-v0)/c.get('vel',1.0),limpa(w[2],m==2),m,None,cenas.index(c)])
    pal.sort()
    for i,w in enumerate(pal): w[4]=min(pal[i+1][0]-0.03 if i+1<len(pal) and pal[i+1][0]-w[1]<0.35 else w[1]+0.22,Ts[w[5]]+ns[w[5]]/fps)
    grp=grupos(pal)
    selos=plano.get('selos',[])
    with Pool(4) as pool: partes=pool.map(render,[(i,c,Ts[i],ns[i],fps,pal,selos,tmp,plano.get('crf',19)) for i,c in enumerate(cenas)])
    lst=os.path.join(tmp,'_lista.txt'); open(lst,'w').write(''.join(f"file '{p}'\n" for p in partes)); mudo=os.path.join(tmp,'_mudo.mp4')
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy',mudo],check=True)
    N=int(total*SR); voz=np.zeros((N,2)); fx=np.zeros((N,2)); auto=not plano.get('sem_sfx_automatico')
    for i,(c,T0) in enumerate(zip(cenas,Ts)):
        tp=c.get('tipo','clipe'); d=ns[i]/fps; vel=c.get('vel',1.0); v0=c['v'][0] if tp=='clipe' else 0.0
        if tp=='clipe' and vel==1 and not c.get('mudo'):
            a0,a1=c.get('a',c['v']); x=carrega(caminho(c.get('som',c['arquivo'])),a0,a1); poe(voz,nivela(x) if c.get('nivelar',True) else x,T0+a0-v0,c.get('ganho',0))
        for s in c.get('sons',[]):
            x=carrega(caminho(s['arquivo']),s['a'][0],s['a'][1]); poe(voz if s.get('voz',True) else fx,nivela(x,s.get('alvo',-21.0)) if s.get('nivelar',True) else x,T0+s.get('t',0),s.get('ganho',0))
        for s in c.get('sfx',[]): poe(fx,efeito(s[1]),T0+(s[0]-v0)/vel,s[2] if len(s)>2 else -10)
        if auto:
            if c.get('sai') in ('zoom','chicote') : poe(fx,efeito('whoosh'),T0+d-0.2,-11)
            if tp=='cartao': poe(fx,efeito('batida'),T0+0.02,-8)
            for s in c['_suspense']:
                t=s[0]; passo=0.78
                while t<s[1]-0.3: poe(fx,efeito('coracao'),T0+t,-7); t+=passo; passo=max(0.5,passo*0.93)
                k=0
                while s[0]+3*k<s[1]: poe(fx,efeito('grave')[:int(max(0.2,min(3.0,s[1]-s[0]-3*k))*SR)],T0+s[0]+3*k,-12,0.3,0.3); k+=1
    if auto:
        for a,b,txt,forte,fim,_c in pal:
            if forte in (1,2): None
    def fecha(mix,destino):
        w=os.path.join(tmp,'_mix.wav'); sf.write(w,np.clip(mix,-1.5,1.5).astype('float32'),SR)
        r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',w,'-af','ebur128','-f','null','-'],stderr=subprocess.PIPE,text=True).stderr
        I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1]); g=plano.get('lufs',-16.0)-I
        subprocess.run(['ffmpeg','-v','error','-y','-i',mudo,'-i',w,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={g:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=disabled','-ar','48000',
            '-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',destino],check=True)
    base=voz+fx; mus=None
    if plano.get('musica'):
        m=carrega(os.path.join(AQUI,plano['musica']))
        m=m[int(plano.get('musica_inicio',0)*SR):]; m=np.tile(m,(int(N/len(m))+1,1))[:N]*10**(plano.get('musica_ganho',-18)/20)
        bl=480; e=np.sqrt((voz[:N//bl*bl].reshape(-1,bl,2)**2).mean((1,2))); g=np.ones(len(e)); atual=1.0; baixo=10**(plano.get('musica_abaixa',-7)/20)
        for k,v in enumerate(e):
            alvo=baixo if v>0.02 else 1.0; atual+=(alvo-atual)*(0.25 if alvo<atual else 0.035); g[k]=atual
        g=np.interp(np.arange(N),np.arange(len(e))*bl+bl/2,g)
        tr=np.zeros(N)
        for t0,t1,q in plano.get('musica_trechos',[]): tr[int(t0*SR):int(t1*SR)]+=q
        if tr.any(): k=int(0.2*SR); tr=np.convolve(np.pad(tr,k,'edge'),np.ones(k)/k,'same')[k:-k]; g*=10**(tr/20)   # sobe e desce em 0,2 s, sem degrau
        fi=int(0.4*SR); fo=int(1.0*SR); g[:fi]*=np.linspace(0,1,fi); g[-fo:]*=np.linspace(1,0,fo); mus=m*g[:,None]
        db=lambda x: 20*np.log10(np.sqrt((x**2).mean())+1e-9) if len(x) else -120.0
        fala=np.repeat(e>0.02,bl); fala=np.pad(fala,(0,N-len(fala)))
        print('níveis antes do ajuste final: voz %.1f dB; música durante a fala %.1f dB; música nas pausas %.1f dB; efeitos (pico) %.1f dB'%(db(voz[fala]),db(mus[fala]),db(mus[~fala]),20*np.log10(np.abs(fx).max()+1e-9)))
    fecha(base+(mus if mus is not None else 0),saida)
    if mus is not None and '--sem-musica-tambem' in sys.argv: fecha(base,os.path.splitext(saida)[0]+'-sem-musica.mp4')
    json.dump({'total':round(total,3),'cenas':[{'entra':round(t,3),'dura':round(n/fps,3),'tipo':c.get('tipo','clipe'),'arquivo':c.get('arquivo','')} for c,t,n in zip(cenas,Ts,ns)],
        'palavras':[[round(a,3),round(f,3),t,fo] for a,b,t,fo,f,_c in pal]},open(os.path.splitext(saida)[0]+'.linha.json','w'),ensure_ascii=False,indent=1)
    for c,t,n in zip(cenas,Ts,ns): print(f"{t:6.2f}s  {n/fps:5.2f}s  {c.get('tipo','clipe'):9s} {c.get('arquivo',c.get('texto',''))}")
    print('total %.2f s; %d palavras; %d fortes'%(total,len(pal),sum(1 for w in pal if w[3] in (1,2))))
if __name__=='__main__': main()
