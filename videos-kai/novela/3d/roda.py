# roda.py: monta cada cena em camadas (fundo, personagens, frente), junta com luz, poeira, chuva e brilho
from cenarios import *
import importlib, subprocess, shutil
AQUI='/tmp/claude-0/s/741264037278/scratchpad/b3d/nov/'; SAIDA=AQUI+'quadros/'; W,H,FPS=int(os.environ.get('LARG',720)),int(os.environ.get('LARG',720))*16//9,int(os.environ.get('QPS',24))
def _ruido(h,w,esc,seed):
    from PIL import Image
    r=np.random.default_rng(seed); a=r.random((max(2,h//esc),max(2,w//esc))).astype('f4'); return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))
class Fx:
    def __init__(s,fx,w,h,sem=1):
        s.fx=fx; s.w,s.h=w,h; r=np.random.default_rng(sem); y,x=np.mgrid[0:h,0:w].astype('f4'); s.x,s.y=x/w,y/w; n=fx.get('poeira',0); s.p=np.stack([r.random(n),r.random(n)*h/w,r.uniform(.4,1.6,n),r.uniform(0,6.28,n),r.uniform(-.02,.02,n),r.uniform(-.030,.006,n)],-1) if n else None
        v=np.sqrt(((x/w-.5)/.95)**2+((y/h-.48)/.85)**2); s.vig=(1-.42*suave(v,.42,1.0))[...,None].astype('f4'); s.gr=_ruido(h,w*2,60,sem+5)
        if fx.get('chuva'):
            s.ch=[]
            for esc,ln,al in ((1,26,.28),(2,46,.42),(3.6,95,.50)):
                T=np.zeros((h,w),'f4'); m=int(420/esc**1.5*w/720)
                for _ in range(m):
                    x0,y0=r.integers(0,w),r.integers(0,h); L=int(ln*w/720*r.uniform(.7,1.3)); a=al*r.uniform(.35,1); yy=(y0+np.arange(L))%h; xx=(x0-(np.arange(L)*.10).astype(int))%w; q=np.sin(np.pi*np.arange(L)/L)*a
                    for k in range(max(1,int(esc*w/1100))): T[yy,(xx+k)%w]=np.maximum(T[yy,(xx+k)%w],q)
                s.ch.append((gaussian_filter1d(T,.35*esc*w/720,axis=1),(1500 if esc==1 else 2300 if esc==2 else 3400)*w/720,esc))
    def raios(s,t):
        o=s.fx.get('raios'); 
        if not o: return 0
        f,cor_,ang,x0=o; u=s.x*np.cos(ang)+s.y*np.sin(ang); i=((u*1.0*s.w*.9+t*7)%(s.w*2-1)).astype(int); b=s.gr[s.h//2,:][i]*.7+s.gr[s.h//3,:][(i*2+int(t*11))%(s.w*2)]*.3; d=np.exp(-((s.x-x0)/.75)**2)*np.exp(-s.y/1.05); return (np.clip(b-.42,0,1)*1.9*d*f)[...,None]*np.array(cor_,'f4')
    def grao(s,L,t,frente):
        if s.p is None: return L
        L=L.copy()
        for i,(x,y,r,f,vx,vy) in enumerate(s.p):
            if (i%4==0)!=frente: continue
            X=((x+vx*t+.012*np.sin(t*.7+f))%1.0)*s.w; Y=((y+vy*t+.010*np.sin(t*.9+f*2))%(s.h/s.w))*s.w; R=(r*1.5+(2.2 if frente else 0))*s.w/720; a=(.5+.5*np.sin(t*1.7+f*3))*(.85 if not frente else .38)*s.fx.get('poeiraf',1.0); k=int(R*3)+1; x0,y0=int(X),int(Y); ya,yb,xa,xb=max(0,y0-k),min(s.h,y0+k+1),max(0,x0-k),min(s.w,x0+k+1)
            if ya>=yb or xa>=xb: continue
            yy,xx=np.mgrid[ya:yb,xa:xb]; L[ya:yb,xa:xb]+=(np.exp(-((xx-X)**2+(yy-Y)**2)/(R*R))*a)[...,None]*np.array(s.fx.get('poeirac',(1,.86,.62)),'f4')
        return L
    def chuva(s,t,camadas):
        o=0
        for T,v,e in s.ch:
            if e in camadas: o=o+np.roll(T,(int(v*t)%s.h,-int(v*t*.10)%s.w),(0,1))
        return o[...,None]*np.array([.62,.76,1.0],'f4')
def recorta(c):
    # so desenha o retangulo onde ha personagem, medido pelos pontos de verdade da malha
    s=bpy.context.scene; bpy.context.view_layer.update(); cam=s.camera; dg=bpy.context.evaluated_depsgraph_get(); r=s.render
    P=np.array(cam.calc_matrix_camera(dg,x=r.resolution_x,y=r.resolution_y)@cam.matrix_world.inverted()); a=[1e9,1e9,-1e9,-1e9]
    vivos=[o for p in c['pers'] for o in p.raiz.children_recursive]+[o for o in c['_per']]
    for o in dict.fromkeys(vivos):
        if o.type!='MESH' or o.hide_render: continue
        n=len(o.data.vertices)
        if not n: continue
        v=np.empty(n*3,'f4'); o.data.vertices.foreach_get('co',v); v=np.c_[v.reshape(-1,3),np.ones(n)]@(P@np.array(o.matrix_world)).T; q=v[:,:2]/np.maximum(v[:,3:4],1e-3)*.5+.5; lo,hi=q.min(0),q.max(0); a=[min(a[0],lo[0]),min(a[1],lo[1]),max(a[2],hi[0]),max(a[3],hi[1])]
    r.use_border=True; r.use_crop_to_border=False; m=.02; r.border_min_x=max(0,a[0]-m); r.border_max_x=min(1,a[2]+m); r.border_min_y=max(c.get('_base',0),a[1]-m); r.border_max_y=min(1,a[3]+m)
def visivel(obs,cam=True,render_=True):
    for o in obs: o.hide_render=not render_; o.visible_camera=cam
def prepara_cena(f,w,h,threads,amostras=3,placas=True,q=24,pasta=None,nome=''):
    limpa(); c=f(); prepara(w,h,amostras,3,True,threads=threads); S=c['set']; cm=c['cam']; camera(cm[0],cm[1],cm[2],cm[3] if len(cm)>3 else 2.4,cm[4] if len(cm)>4 else (cm[1][0],-.35,cm[1][2])); per=[o for p in c['pers'] for o in p.raiz.children_recursive]+[o for e in c.get('junto',[]) for o in ([e]+list(e.children_recursive))]; c['_per']=per; s=bpy.context.scene
    fu,fr=S['fundo']+c.get('fundo',[]),S['frente']+c.get('frente',[]); fr=[o for o in fr if o not in c.get('tira',[])]; fu=[o for o in fu if o not in c.get('tira',[])]
    for o in c.get('tira',[]): o.hide_render=True
    hr={o:o.hide_render for o in per}; cp=(pasta+'/_placas_%s_%d.npz'%(nome,w)) if pasta else None
    if cp and os.path.exists(cp): z=np.load(cp); F,Fr=z['F'].astype('f4'),(z['Fr'].astype('f4') if z['Fr'].size>1 else None)
    else:
        s.render.use_border=False
        for o in per: o.hide_render=True
        for o in S['luz']: o.visible_camera=False
        s.cycles.samples=q; s.cycles.max_bounces=5; s.cycles.denoising_quality='BALANCED'; visivel(fr,True,False); visivel(fu,True,True)
        for o in c.get('some_fundo',[]): o.hide_render=True
        s.render.film_transparent=False; F=render(AQUI+'../_pl%d.exr'%os.getpid())[...,:3].copy(); Fr=None
        if fr: visivel(fr,True,True); visivel(fu,False,True); s.render.film_transparent=True; Fr=render(AQUI+'../_pl%d.exr'%os.getpid()).copy()
        if cp: np.savez(cp+'.%d.npz'%os.getpid(),F=F.astype('f2'),Fr=Fr.astype('f2') if Fr is not None else np.zeros(1)); os.replace(cp+'.%d.npz'%os.getpid(),cp)
        for o in per: o.hide_render=hr[o]
    visivel(fr,False,False); visivel(fu,False,False); visivel([o for o in S['fica'] if o in fu],False,True); s.cycles.samples=amostras; s.cycles.max_bounces=3; s.cycles.denoising_quality='FAST'; s.render.film_transparent=True; bpy.context.scene.camera.data.dof.use_dof=False
    if c.get('sombra'):
        for o in S['fica']:
            if o.name.startswith(c['sombra']): o.is_shadow_catcher=True; o.visible_camera=True
    F=F*c.get('fx',{}).get('fundo',1.0); c['F'],c['Fr']=F,Fr; c['_base']=0
    if Fr is not None:
        cheia=(Fr[::-1,:,3]>.995).all(1); k=int(np.argmin(cheia)) if not cheia.all() else 0; c['_base']=max(0,k-3)/h
    c['fx_']=Fx(c.get('fx',{}),w,h,sum(map(ord,nome))%97); return c
def limpa_borda(a):
    from scipy.ndimage import gaussian_filter, maximum_filter, minimum_filter
    A=np.clip(a[...,3],0,1); b=(maximum_filter(A,3)-minimum_filter(A,3))>.03; B=gaussian_filter(A,.85); C=np.stack([gaussian_filter(a[...,i],.85) for i in range(3)],-1); o=a.copy(); o[...,3]=A; o[b,3]=B[b]; o[b,:3]=(C[b]/np.maximum(B[b],1e-3)[:,None])*B[b][:,None]; return o
def quadro(c,t):
    c['anim'](t); recorta(c); a=render(AQUI+'../_q%d.exr'%os.getpid()); x=c['fx_']; fx=x.fx; a=limpa_borda(a); al=a[...,3:4]; L=c['F']*(1+fx.get('pulsa',0)*np.sin(t*2.6)+fx.get('treme',0)*(np.sin(t*37)*np.sin(t*23)>.55))
    if 'mov' in fx:  # fundo anda um pouco: da profundidade
        dx,dy=[int(round(k*x.w*sv(t/c['dur'])*1.0)) for k in fx['mov']]; L=np.roll(L,(dy,dx),(0,1)) if (dx or dy) else L
    for (px,py,rx,fo) in c.get('chao',lambda t:[])(t):
        # sombra macia de contato debaixo dos pes
        cam=bpy.context.scene.camera; from bpy_extras.object_utils import world_to_camera_view as wv
        q=wv(bpy.context.scene,cam,Vector((px,py,0))); q2=wv(bpy.context.scene,cam,Vector((px+rx,py,0))); q3=wv(bpy.context.scene,cam,Vector((px,py+rx,0))); u,v=q.x*x.w,(1-q.y)*x.h; a_,b_=abs(q2.x-q.x)*x.w+1,abs(q3.y-q.y)*x.h*1.5+1
        d=((x.x*x.w-u)/a_)**2+((x.y*x.h-v)/b_)**2; L=L*(1-fo*np.exp(-d*1.2)-.25*fo*np.exp(-d*.25))[...,None]
    L=x.grao(L+x.raios(t),t,False)
    if fx.get('chuva'): L=L*.94+x.chuva(t,(1,2))*.55*fx['chuva']
    L=L*(1-al)+a[...,:3]
    if c['Fr'] is not None: f=c['Fr']; L=L*(1-f[...,3:4])+f[...,:3]
    if 'topo' in c: L=c['topo'](L,t)
    r=x.raios(t+3); L=L+(r*.30 if not np.isscalar(r) else 0); L=x.grao(L,t,True)
    if fx.get('chuva'): L=L+x.chuva(t,(3.6,))*.42*fx['chuva']
    L=brilho(L,fx.get('limiar',1.1),fx.get('brilho',.55)); return revela(L*x.vig,fx.get('exp',1.0),fx.get('sat',1.06),1.05)
def roda(mod,cenas,modo,threads,extra=None):
    M=importlib.import_module(mod); T=M.CENAS; nomes=cenas or list(T)
    if modo=='teste':
        w,h=360,640
        for n in nomes:
            c=prepara_cena(T[n],w,h,threads,6,q=8,nome=n); ts=[float(x)*c['dur'] for x in extra.split(',')]; salva(np.concatenate([quadro(c,t) for t in ts],1),AQUI+'teste_%s.jpg'%n,93); print('ok',n,flush=True)
        return
    os.makedirs(SAIDA,exist_ok=True)
    for n in nomes:
        d=SAIDA+n; os.makedirs(d,exist_ok=True); c=None
        while True:
            # pega um bloco de quadros livre
            dur=getattr(T[n],'dur'); N=int(round(dur*FPS)); B=[b for b in range(0,N,16) if not os.path.exists(d+'/b%04d'%b)]
            if not B: break
            try: os.mkdir(d+'/b%04d'%B[0])
            except FileExistsError: continue
            if c is None: c=prepara_cena(T[n],W,H,threads,3,pasta=d,nome=n); t0=time.time(); k=0
            for i in range(B[0],min(N,B[0]+16)): salva(quadro(c,i/FPS),d+'/%04d.jpg'%i,95); k+=1
            print(n,B[0],N,'%.2f s/q'%((time.time()-t0)/k),flush=True)
def dur(s):
    def f(g): g.dur=s; return g
    return f
if __name__=='__main__': pass
