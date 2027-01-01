import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
F='../fontes/Montserrat_800ExtraBold.ttf'
def pilula(txt,h,cor,fundo,ang,larg=None):
    S=2;f=ImageFont.truetype(F,int(h*.60*S));tw=f.getlength(txt);w=int(max(tw+h*S*.75,(larg or 0)*S));p=int(h*S*.6);im=Image.new('RGBA',(w+2*p,h*S+2*p),cor+(0,));r=(p,p,p+w,p+h*S)
    g=Image.new('RGBA',im.size,cor+(0,));ImageDraw.Draw(g).rounded_rectangle(r,h*S//2,fill=cor+(150,),outline=cor+(255,),width=int(h*S*.12));g=g.filter(ImageFilter.GaussianBlur(h*S*.14))
    d=ImageDraw.Draw(g);cl=tuple(int(c+(255-c)*.55) for c in cor);d.rounded_rectangle(r,h*S//2,fill=fundo+(255,),outline=cl+(255,),width=int(h*S*.065))
    b=Image.new('RGBA',im.size,cor+(0,));ImageDraw.Draw(b).text((p+w/2,p+h*S/2),txt,font=f,anchor='mm',fill=cor+(220,));g=Image.alpha_composite(g,b.filter(ImageFilter.GaussianBlur(h*S*.09)));ImageDraw.Draw(g).text((p+w/2,p+h*S/2),txt,font=f,anchor='mm',fill=tuple(int(c+(255-c)*.86) for c in cor)+(255,))
    g=g.rotate(ang,Image.BICUBIC,expand=True);return g.resize((g.width//S,g.height//S),Image.LANCZOS)
def poe(x,g,cx,cy,al=1.0):
    im=Image.fromarray(x);m=g.getchannel('A');m=m if al>.999 else m.point(lambda v:int(v*al));im.paste(g,(int(round(cx-g.width/2)),int(round(cy-g.height/2))),m);return np.array(im)
def acha(Q,tipo,box):
    P=[]
    for x in Q:
        x0,y0,x1,y1=box;c=x[y0:y1,x0:x1].astype('i4');R,G,B=c[...,0],c[...,1],c[...,2]
        m=((R>205)&(R-B>95)&(G>110)&(R>G+12)) if tipo=='ouro' else ((G>170)&(G-R>70)&(G-B>50))
        m=cv2.morphologyEx(m.astype('u1'),cv2.MORPH_OPEN,np.ones((2,2),'u1'));ys,xs=np.nonzero(m)
        if len(xs)<200: P.append(P[-1] if P else None);continue
        pts=np.stack([xs+x0,ys+y0],1).astype('f4')
        if tipo=='ouro':
            hy=np.percentile(ys,99)+y0;s=ys+y0>hy-120;q=pts[s];l,r=np.percentile(q[:,0],[1.5,98.5]);t,b=np.percentile(q[:,1],[2,98]);P.append(((l+r)/2,(t+b)/2,r-l,b-t,0))
        else:
            (cx,cy),(w,h),a=cv2.minAreaRect(pts[(pts[:,0]>np.percentile(pts[:,0],.3))&(pts[:,0]<np.percentile(pts[:,0],99.7))])
            a=a-90 if w<h else a;w,h=max(w,h),min(w,h)
            while a>45: a-=90
            while a<-45: a+=90
            P.append((cx,cy,w,h,a))
    P=[p for p in P];f=next(p for p in P if p);P=np.array([p or f for p in P]);k=5;return np.stack([np.convolve(np.pad(P[:,i],k//2,'edge'),np.ones(k)/k,'valid') for i in range(5)],1)
def tira_ouro(x,box):
    x0,y0,x1,y1=box;c=x[y0:y1,x0:x1].copy();v=c.astype('i4');R,G,B=v[...,0],v[...,1],v[...,2];m=((R>150)&(R-B>75)&(R>G+4)&(G>70)).astype('u1');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),'u1'));m=cv2.dilate(m,np.ones((15,15),'u1'))
    s=cv2.resize(c,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);ms=cv2.resize(m,(s.shape[1],s.shape[0]),interpolation=cv2.INTER_NEAREST);r=cv2.resize(cv2.inpaint(s,ms,5,cv2.INPAINT_TELEA),(c.shape[1],c.shape[0]),interpolation=cv2.INTER_CUBIC);a=cv2.GaussianBlur(m.astype('f4'),(0,0),3)[...,None];o=x.copy();o[y0:y1,x0:x1]=(c*(1-a)+r*a).astype('u1');return o
_n=None
def noite(x,t,forca=1.0):
    global _n
    if _n is None:
        Y,X=np.mgrid[0:1920,0:1080].astype('f4');r=np.hypot((X-540)/720,(Y-760)/1050);_n=(1-.5*np.clip(r-.35,0,1))[...,None]
    y=x.astype('f4')/255;l=y.mean(2,keepdims=True);y=l*.45+y*.55;y=y**1.22*np.array([.62,.76,1.08],'f4')*1.28;fl=0
    for a in (0.9,1.02,3.1): fl=max(fl,np.exp(-max(0,t-a)/.09)*(t>=a))
    return np.clip((y*_n*(1+.9*fl)+fl*np.array([.03,.05,.09]))*255,0,255).astype('u1')
def coracao(d,cx,cy,r,c):
    t=np.linspace(0,2*np.pi,60);d.polygon([(cx+r*16*np.sin(a)**3/16,cy-r*(13*np.cos(a)-5*np.cos(2*a)-2*np.cos(3*a)-np.cos(4*a))/16) for a in t],fill=c)
def aviso(txt,tipo):
    S=2;f=ImageFont.truetype(F,40*S);w=int(f.getlength(txt))+112*S;h=70*S;p=24*S;g=Image.new('RGBA',(w+2*p,h+2*p),(0,0,0,0));ImageDraw.Draw(g).rounded_rectangle((p,p+6*S,p+w,p+h+6*S),20*S,fill=(0,0,0,120));g=g.filter(ImageFilter.GaussianBlur(9*S));d=ImageDraw.Draw(g);d.rounded_rectangle((p,p,p+w,p+h),20*S,fill=(254,44,85,255));cx,cy=p+44*S,p+h/2
    if tipo=='c': coracao(d,cx,cy,20*S,(255,255,255,255))
    else: d.ellipse((cx-10*S,cy-20*S,cx+10*S,cy),fill='white');d.pieslice((cx-19*S,cy+2*S,cx+19*S,cy+38*S),180,360,fill='white')
    d.text((p+78*S,cy),txt,font=f,anchor='lm',fill='white');return g.resize((g.width//S,g.height//S),Image.LANCZOS)
AV=[(.5,'c','85,8 mil',830,1290),(.95,'p','+12 mil',250,560),(1.5,'c','214 mil',860,1180),(2.1,'p','+38 mil',260,700),(2.6,'c','640 mil',830,1330),(3.1,'c','1,2 mi',250,520),(3.6,'p','+90 mil',850,1230)]
_a={}
def avisos(x,t):
    for i,(t0,tp,tx,px,py) in enumerate(AV):
        u=t-t0
        if 0<=u<1.7:
            if i not in _a: _a[i]=aviso(tx,tp)
            e=1-.6*np.exp(-u/.05)+.10*np.exp(-((u-.13)/.05)**2);g=_a[i];g=g.resize((int(g.width*e),int(g.height*e)),Image.BICUBIC);x=poe(x,g,px+10*np.sin(u*3+i),py-90*u,min(1,u/.06)*min(1,(1.7-u)/.35))
    return x

def acha_ouro(Q,ref):
    # acha a etiqueta dourada por comparação com um recorte dela, dentro da área do rosto
    M=lambda x,b: np.clip(x[b[1]:b[3],b[0]:b[2],0].astype('f4')-x[b[1]:b[3],b[0]:b[2],2],0,255)
    T=(372,556,738,724);t=M(ref,T);B=(230,380,880,900);P=[]
    for x in Q:
        r=cv2.matchTemplate(M(x,B),t,cv2.TM_CCOEFF_NORMED);_,v,_,(px,py)=cv2.minMaxLoc(r);P.append((B[0]+px,B[1]+py,v))
    P=np.array(P);print('achou',P[:,2].min().round(2),P[:,2].mean().round(2),P[::12,:2].tolist());P[:,0]=cv2.GaussianBlur(P[:,:1].astype('f4'),(1,5),0)[:,0];P[:,1]=cv2.GaussianBlur(P[:,1:2].astype('f4'),(1,5),0)[:,0];return P
