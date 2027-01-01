# boneco.py: dá vida a uma imagem parada. Boca pela voz, piscada, cabeça e câmera, tudo num só passo para não perder nitidez.
import numpy as np,cv2,soundfile as sf,subprocess,sys
from multiprocessing import Pool
W,H,FPS=1080,1920,24
SRC=cv2.imread('../img/cmo.png').astype('f4');SRC=np.clip(SRC,0,255)
def ss(x,a,b): x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
def env(w,n,t0=0,ini=0,piso=-34,topo=-13):
    a,sr=sf.read(w);k=sr//FPS;o=np.zeros(n);pk=np.abs(a).max()
    for i in range(n):
        s=int(((i/FPS)-t0)*sr);x=a[max(0,s-k//2):max(0,s+k)] if s+k>0 else a[:0]
        if len(x)>50: o[i]=np.clip((20*np.log10(np.sqrt((x**2).mean())/pk+1e-6)-piso)/(topo-piso),0,1)
    y=o.copy();v=0
    for i in range(n): v+=(o[i]-v)*(.75 if o[i]>v else .5);y[i]=v
    # contraste entre silabas
    m=np.convolve(np.pad(y,3,'edge'),np.ones(7)/7,'valid');return np.clip(y+(y-m)*.9,0,1)
MO=dict(l=(418,878),r=(474,867),eU=[(-1,0),(-.3,-9),(.3,-9.5),(.9,-5),(1,0)],eL=[(-1,0),(0,3.5),(.8,3),(1,0)],alt=30,queixo=(60,92),
    olhos=[(380,758,37,32,-6),(479,754,22,30,0)],pele=-15,cab=(320,735,215,260),pivo=(330,1000),cor=(26,16,96),lingua=(70,60,196),lash=(18,14,40),brow=[(400,695,60,26),(478,694,34,22)])
MA=dict(l=(633,817),r=(733,794),eU=[(-1,0),(-.4,-2),(.3,-3),(1,0)],eL=[(-1,0),(-.3,14),(.3,11),(1,0)],alt=52,queixo=(80,150),
    olhos=[(605,695,28,26,-4),(708,672,36,27,3)],pele=-9,cab=(735,690,200,310),pivo=(800,960),cor=(18,14,60),lingua=(74,72,205),lash=(20,40,80),brow=[(590,625,45,28),(690,600,62,26)])
def curva(P,u): return np.interp(u,[p[0] for p in P],[p[1] for p in P])
def quadro(a):
    cam,E=a;cx,cy,z=cam;s=1024/W/z
    X,Y=np.meshgrid((np.arange(W,dtype='f4')-W/2+.5)*s+cx,(np.arange(H,dtype='f4')-H/2+.5)*s+cy)
    pint=[]
    for P,e in E:
        # cabeca: anda e gira de leve em volta do pescoco
        hx,hy,rx,ry=P['cab'];d=np.sqrt(((X-hx)/rx)**2+((Y-hy)/ry)**2);w=1-ss(d,.80,1.45);an=e['gira'];px,py=P['pivo'];dx,dy=X-px,Y-py
        X=X-w*(e['dx']-an*dy);Y=Y-w*(e['dy']+an*dx)
        for (bx,by,bw,bh) in P['brow']: Y=Y+e['testa']*np.exp(-((X-bx)/bw)**2-((Y-by)/bh)**2)
        L,R=np.array(P['l'],'f4'),np.array(P['r'],'f4');c=(L+R)/2;hw=np.linalg.norm(R-L)/2;ax=(R-L)/(2*hw);ay=np.array([-ax[1],ax[0]]);O=e['boca'];est=1-.10*O*e['bico']
        u=((X-c[0])*ax[0]+(Y-c[1])*ax[1])/(hw*est);v=(X-c[0])*ay[0]+(Y-c[1])*ay[1];uc=np.clip(u,-1,1);g=O*P['alt']*np.power(1-uc**2,.62)
        ge=g+O*P['alt']*.30*np.exp(-(u/1.5)**2)*ss(v,g*.5,g*.5+30)*(np.abs(u)<4);eu=curva(P['eU'],uc);el=curva(P['eL'],uc);q0,q1=P['queixo']
        F=1-ss(v-g,8,q1);sob=O*P['alt']*.10*np.power(1-uc**2,.8)*(1-ss(-v,4,34))*(v<eu+2)
        bx=ss(v,eu,eu+1)*1.0;dv=np.where(v>el+g*.999,ge*F,np.where(v>eu,np.minimum(g,np.maximum(0,v-el)),0));dv=dv-sob
        pint.append((P,e,u,v,g,eu-sob,el+g,O,hw))
        X=X-dv*ay[0];Y=Y-dv*ay[1]
    im=cv2.remap(SRC,X.astype('f4'),Y.astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    aa=s*1.2
    for P,e,u,v,g,top,bot,O,hw in pint:
        for ox,oy,rx,ry,inc in P['olhos']:
            k=e['pisca']
            if k<=.02: continue
            dx=(X-ox)/(rx*1.07);dy=(Y-oy)/(ry*1.10);dd=dx*dx+dy*dy;m=1-ss(dd,.93,1.05)
            if m.max()<=0: continue
            bord=-1+2*k*(1-.10*dx*dx)+.12*k*(1-dx*dx);lid=m*(1-ss(dy,bord-aa/ry,bord+aa/ry))
            sk=cv2.remap(SRC,(ox+(X-ox)*.96).astype('f4'),(oy-ry+P['pele']+np.clip(dy,-1,1)*2.5-6*(dx*dx)).astype('f4'),cv2.INTER_LINEAR);mm=(np.abs(dx)<.75)&(np.abs(dy)<.5);sk=.25*cv2.GaussianBlur(sk,(0,0),14)+.75*np.median(sk[mm],0) if mm.any() else sk;sk=sk*(1.04-.16*np.clip((dy+1)/2,0,1))[...,None]
            im=im*(1-lid[...,None])+sk*lid[...,None];cr=np.minimum(bord,.62-.42*dx*dx);li=m*(np.exp(-((dy-cr)/(.075))**2)*.92+.30*k*np.exp(-((dy-cr-.16)/.16)**2)+.22*k*np.exp(-((dy+.52-.3*dx*dx)/.07)**2)*(np.abs(dx)<.9));im=im*(1-li[...,None])+np.array(P['lash'],'f4')*li[...,None]
        if O>.04:
            m=ss(v,top-aa*.5,top+aa)*(1-ss(v,bot-aa,bot+aa*.5))*(np.abs(u)<1)*ss(O,.04,.16);hgt=np.maximum(bot-top,1);r=(v-top)/hgt
            co=np.array(P['cor'],'f4')*(.30+.75*np.clip(r,0,1))[...,None]
            tg=1-ss(((u+.02)/.68)**2+((r-1.05)/.50)**2,.75,1.05);co=co*(1-tg[...,None])+np.array(P['lingua'],'f4')*(.62+.42*np.clip(r,0,1))[...,None]*tg[...,None]
            den=np.minimum(P['alt']*.23,hgt*.42)*np.power(np.clip(1-(u/.93)**2,0,1),.35);t=(1-ss(v,top+den-aa*1.3,top+den+aa*1.3))*(np.abs(u)<.93)
            ri=1-.13*np.exp(-((((u*3.6)%1)-.5)/.07)**2);tc=np.array([222,234,240],'f4')*((.66+.34*np.clip((v-top)/np.maximum(den,1),0,1))*(1-.42*np.abs(u)**2.4)*ri)[...,None];co=co*(1-t[...,None])+tc*t[...,None]
            pass
            co=co*(.55+.45*ss(np.minimum(v-top,bot-v),0,5))[...,None]
            im=im*(1-m[...,None])+co*m[...,None]
    return np.clip(im,0,255).astype('u1')
def pisca(n,ts):
    o=np.zeros(n)
    for t in ts:
        for i in range(n): d=i/FPS-t;o[i]=max(o[i],ss(d,-.07,0)*(1-ss(d,.05,.17)))
    return o
def vida(n,sem,bo,forca=1,pis=(),bico=.6,testa=0):
    t=np.arange(n)/FPS;r=np.random.default_rng(sem);f=r.uniform(0,6.28,6);b2=np.convolve(np.pad(bo,4,'edge'),np.ones(9)/9,'valid')
    dx=forca*(3.2*np.sin(1.5*t+f[0])+1.6*np.sin(3.1*t+f[1]));dy=forca*(2.4*np.sin(1.9*t+f[2])+1.2*np.sin(4.3*t+f[3])-5.5*b2);gi=forca*(.011*np.sin(1.25*t+f[4])+.008*np.sin(2.7*t+f[5])+.012*b2);pi=pisca(n,pis)
    return [dict(dx=dx[i],dy=dy[i],gira=gi[i],boca=bo[i],pisca=pi[i],bico=bico,testa=testa*b2[i]) for i in range(n)]
def grava(nome,cams,E):
    n=len(cams);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','12','-preset','fast','-pix_fmt','yuv420p',nome],stdin=subprocess.PIPE)
    with Pool(4,initializer=cv2.setNumThreads,initargs=(1,)) as po:
        for f in po.imap(quadro,[(cams[i],[(P,e[i]) for P,e in E]) for i in range(n)],2): p.stdin.write(f.tobytes())
    p.stdin.close();p.wait();print(nome,n)
def cam(n,a,b):
    t=np.arange(n)/max(1,n-1);t=.6*t+.4*t*t*(3-2*t);return [tuple(a[k]+(b[k]-a[k])*x for k in range(3)) for x in t]
