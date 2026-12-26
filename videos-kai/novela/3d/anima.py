# anima.py: boca na fala, emocoes, piscada, riso, choro, gestos com chaves no tempo
from corpo import *
import json, soundfile as sf, re, unicodedata
FALAS='/tmp/claude-0/s/741264037278/scratchpad/novela/falas/'; FJ=json.load(open(FALAS+'falas.json'))
VIS={'a':(.170,.032,.115,0),'e':(.178,.028,.075,0),'i':(.185,.024,.045,0),'o':(.105,.040,.092,.5),'u':(.080,.030,.050,.9),'M':(.140,.001,.001,.1),'F':(.145,.018,.006,0),'x':(.135,.026,.040,.45),'c':(.150,.020,.038,.05)}
_fc={}
def _unid(p):
    p=p.lower(); ac=[c in 'áéíóúâêôãõ' for c in p]; q=''.join(c for c in unicodedata.normalize('NFD',p) if unicodedata.category(c)!='Mn'); U=[]; i=0
    if len(q)!=len(p): ac=[False]*len(q)
    while i<len(q):
        c=q[i]
        if q[i:i+2] in('ch',): U.append(('x',.5)); i+=2; continue
        if q[i:i+2] in('nh','lh','rr','ss','qu','gu') : U.append(('c',.4)); i+=2; continue
        if c in 'aeiou': U.append((c,1.35 if ac[i] else 1.0))
        elif c in 'mbp': U.append(('M',.55))
        elif c in 'fv': U.append(('F',.55))
        elif c in 'xj': U.append(('x',.5))
        elif c.isalpha(): U.append(('c',.38))
        i+=1
    return U or [('c',1)]
def fala(id_):
    if id_ in _fc: return _fc[id_]
    f=FJ[id_]; n=int(f['dur']*100)+30; A=np.zeros((n,4)); A[:]=(.145,.002,.002,0); on=np.zeros(n)
    for a,b,p in f['palavras']:
        U=_unid(p); W=np.array([u[1] for u in U]); W=W/W.sum()*(b-a); t=a
        for (v,_),d in zip(U,W): i0,i1=int(t*100),max(int((t+d)*100),int(t*100)+1); A[i0:i1]=VIS[v]; on[i0:i1]=1; t+=d
    x,sr=sf.read(FALAS+id_+'.wav',dtype='float32'); h=sr//100; e=np.array([np.sqrt((x[max(0,i*h-h):i*h+h]**2).mean()+1e-9) if i*h<len(x) else 0 for i in range(n)]); e=e/(np.percentile(e[e>1e-3],92)+1e-6); e=np.clip(gaussian_filter1d(e,2.0),0,1.25)
    A[:,2]*=.50+.62*e; A[:,1]*=.7+.35*e; A=gaussian_filter1d(A,2.0,axis=0,mode='nearest'); on=gaussian_filter1d(on,4.0); en=gaussian_filter1d(e,7.0); _fc[id_]=(A,on,en,e); return _fc[id_]
def E_(**k): return {**NEUTRO,**k}
EMO=dict(
 neutro=E_(),
 calmo=E_(sorriso=.35,pal=[.44,.44],arco=[1.1,1.1]),
 feliz=E_(w=.175,up=.018,lo=.030,sorriso=.85,bochecha=.7,pal=[.42,.42],pin=[-.42,-.42],sob=[.35,.35],arco=[1.4,1.4]),
 rindo=E_(w=.200,up=.036,lo=.105,sorriso=1.0,bochecha=1.0,pal=[.02,.02],pin=[-.10,-.10],sob=[.45,.45],arco=[1.6,1.6]),
 confiante=E_(w=.160,sorriso=.45,torto=.55,pal=[.36,.44],sob=[-.15,.45],sobi=[-.2,0],arco=[.8,1.4]),
 bravo=E_(w=.150,sorriso=-.40,pal=[.34,.34],pin=[-.46,-.46],tilt=[-.34,-.34],sob=[-.55,-.55],sobi=[-.65,-.65],arco=[.5,.5],ruga=.8,pupila=.92),
 furioso=E_(w=.170,up=.028,lo=.034,dentes=.9,sorriso=-.45,pal=[.42,.42],pin=[-.42,-.42],tilt=[-.42,-.42],sob=[-.60,-.60],sobi=[-.95,-.95],arco=[.5,.5],ruga=1.0,pupila=.82),
 triste=E_(w=.130,sorriso=-.60,pal=[.30,.30],tilt=[.26,.26],sob=[.05,.05],sobi=[.80,.80],arco=[.4,.4],olhar=[0,-.25],pupila=1.12),
 chorando=E_(w=.165,up=.018,lo=.045,sorriso=-1.0,pal=[.14,.14],pin=[-.30,-.30],tilt=[.32,.32],sob=[.10,.10],sobi=[1.05,1.05],arco=[.3,.3],lagrima=1.0,pupila=1.12),
 surpreso=E_(w=.105,up=.030,lo=.070,bico=.25,pal=[.92,.92],pin=[-.86,-.86],sob=[1.0,1.0],arco=[1.7,1.7],pupila=.74),
 chocado=E_(w=.130,up=.034,lo=.105,pal=[1.02,1.02],pin=[-.95,-.95],sob=[1.0,1.0],sobi=[.35,.35],arco=[1.3,1.3],pupila=.62),
 preocupado=E_(w=.135,sorriso=-.30,pal=[.56,.56],tilt=[.12,.12],sob=[.35,.35],sobi=[.75,.75],arco=[.6,.6],pupila=.95),
 desconfiado=E_(w=.130,sorriso=-.15,torto=.4,pal=[.24,.34],pin=[-.34,-.40],tilt=[-.12,-.05],sob=[-.45,.35],sobi=[-.35,.1],arco=[.7,1.5]),
 vergonha=E_(w=.120,sorriso=-.20,pal=[.30,.30],tilt=[.18,.18],sob=[.2,.2],sobi=[.70,.70],arco=[.5,.5],olhar=[.15,-.55],pupila=1.05),
 fofoca=E_(w=.150,sorriso=.40,pal=[.60,.60],pin=[-.52,-.52],sob=[.60,.60],arco=[1.6,1.6],olhar=[.5,.05]),
)
def sv(x): x=np.clip(x,0,1); return x*x*x*(x*(6*x-15)+10)
def chave(t,ks,d=.28):
    # valores que mudam com suavidade: [(tempo,valor),...]; d = duracao da passagem
    v=np.asarray(ks[0][1],float)
    for k in ks[1:]:
        dd=k[2] if len(k)>2 else d; f=sv((t-k[0])/dd)
        if f<=0: break
        v=v*(1-f)+np.asarray(k[1],float)*f
    return v
def mistura(a,b,f): return {k:(np.asarray(a[k],float)*(1-f)+np.asarray(b[k],float)*f) for k in a}
def rosto(t,emo,falas=(),olhar=None,grito=1.0,pisca=True,sem=0,forca=1.0,ri=None,chora=None):
    # emo: [(t,'nome'),...]; falas: [(id,inicio),...]
    if isinstance(emo,str): emo=[(0,emo)]
    e=mistura(EMO[emo[0][1]],EMO[emo[0][1]],0); nome=emo[0][1]
    for k in emo[1:]:
        f=sv((t-k[0])/(k[2] if len(k)>2 else .20))
        if f>0: e=mistura(e,EMO[k[1]],f); nome=k[1] if f>.5 else nome
    e={k:(v if np.ndim(v) else float(v)) for k,v in e.items()}; en=0.0
    if olhar is not None: g=chave(t,olhar,.12); e['olhar']=[float(g[0]),float(g[1])]
    r=np.random.default_rng(sem+31); sac=r.normal(0,.05,(40,2)); i=int(t/.7)%40; e['olhar']=[e['olhar'][0]+sac[i,0],e['olhar'][1]+sac[i,1]*.5]
    for id_,t0 in falas:
        q=(t-t0)*100
        A,on,ev,_=fala(id_)
        if -10<q<len(A)-1:
            q=max(q,0); j=np.arange(len(A)); k=float(np.interp(q,j,on)); a=[float(np.interp(q,j,A[:,n])) for n in range(4)]; gr=grito(t) if callable(grito) else grito
            k=min(k*1.15,1); e['w']=e['w']*(1-k)+(a[0]*(1+.10*(gr-1))+.012*max(e['sorriso'],0))*k; e['up']=e['up']*(1-k)+a[1]*(1+.35*(gr-1)+.25*e['dentes'])*k; e['lo']=e['lo']*(1-k)+min(a[2]*gr,.125)*k; e['bico']=max(e['bico']*(1-k),a[3]*k); e['sorriso']*=1-.30*k; en=float(np.interp(q,j,ev))*k
            e['sob']=[x+.16*en*(1 if x>-.3 else -.3) for x in e['sob']]
    if ri:
        f=sv((t-ri[0])/.2)*(1-sv((t-ri[1])/.25)); e['lo']=e['lo']*(1-.42*f*(.5+.5*np.sin(t*2*np.pi*4.6))); e['pal']=[x-.06*f*np.sin(t*2*np.pi*4.6) for x in e['pal']]
    if chora:
        f=sv((t-chora[0])/.2)*(1-sv((t-chora[1])/.3)); e['lo']=e['lo']*(1-.35*f*np.sin(t*2*np.pi*2.6))+.0; e['w']=e['w']*(1+.05*f*np.sin(t*2*np.pi*7.3)); e['sorriso']=e['sorriso']*(1+.10*f*np.sin(t*2*np.pi*6.1))
    if pisca:
        ts=np.cumsum(r.uniform(1.4,3.4,12))-.6
        for b in ts:
            d=abs(t-b)
            if d<.13: k=float(np.clip(1.25-d/.085,0,1)); e['pal']=[x*(1-k)-.34*k for x in e['pal']]; e['pin']=[x*(1-k)-.36*k for x in e['pin']]
    e['_en']=en; return e
def cabeca(t,ks,en=0.0,ri=None,chora=None,sem=0):
    g=chave(t,ks,.32) if ks else np.zeros(3); g=np.array(g,float); g[1]*=.60; g[0]-=.075*en; g[2]+=.030*en*np.sin(t*5.3+sem); g[1]+=.030*en*np.sin(t*3.7+sem*2)
    if ri: f=sv((t-ri[0])/.2)*(1-sv((t-ri[1])/.25)); g[0]+=f*(.10+.055*np.sin(t*2*np.pi*4.6)); g[2]+=.03*f*np.sin(t*2*np.pi*1.3)
    if chora: f=sv((t-chora[0])/.2)*(1-sv((t-chora[1])/.3)); g[0]+=f*(-.05+.035*np.sin(t*2*np.pi*2.6))
    return tuple(g)
def tronco(t,ks=None,ri=None,chora=None,en=0.0):
    g=np.array(chave(t,ks,.40) if ks else np.zeros(3),float); g[0]+=.018*en
    if ri: f=sv((t-ri[0])/.2)*(1-sv((t-ri[1])/.25)); g[0]+=f*.022*np.sin(t*2*np.pi*4.6+.6)
    if chora: f=sv((t-chora[0])/.2)*(1-sv((t-chora[1])/.3)); g[0]+=f*(.05+.020*np.sin(t*2*np.pi*2.6))
    return tuple(g)
def G(b,nome,k):
    # gesto pronto para o braco k (0 = direito do personagem, lado esquerdo da tela)
    sg=(-1,1)[k]; p=b.p; z=p['zo']; o=p['ob']; g=b.porte=='gordo'; fr=-.62 if g else -.42; q=dict(polo=(sg*.6,.5,-1))
    T=dict(
     baixo=dict(w=(sg*(o+.11),-.08,z-.70),d=(sg*.04,-.12,-1),p=(-sg,-.15,0),pose='relaxa',polo=(sg*.4,1,-.2)),
     cintura=dict(w=(sg*(o+.10),-.10,z-.52),d=(-sg*.9,-.25,-.35),p=(-sg*.3,.9,-.3),pose='relaxa',polo=(sg*1,.6,0)),
     aponta=dict(w=(sg*(o-.02),fr-.12,z-.08),d=(-sg*.15,-1,.18),p=(-sg*.5,-.1,-1),pose='aponta'),
     apontalado=dict(w=(sg*(o+.36),fr*.55,z+.02),d=(sg*1,-.25,.22),p=(0,-1,-.2),pose='aponta',polo=(sg*.2,.4,-1)),
     apontacima=dict(w=(sg*(o+.14),fr*.70,z+.10),d=(-sg*.12,-.15,1),p=(-sg*.4,-1,0),pose='aponta'),
     peito=dict(w=(sg*.10,fr+(-.02 if g else .10),z-.22),d=(-sg*.95,.0,.30),p=(0,1,0),pose='aberta',polo=(sg*1,.1,-.6)),
     abre=dict(w=(sg*(o+.27),fr*.80,z-.24),d=(sg*.72,-.45,.45),p=(sg*.05,-.45,.9),pose='aberta',polo=(sg*.5,.5,-1)),
     sobe=dict(w=(sg*(o+.22),fr*.45,z+.36),d=(sg*.18,-.10,1),p=(-sg*.25,-1,.1),pose='aberta',polo=(sg*1,.4,-.4)),
     festa=dict(w=(sg*(o+.28),-.12,z+.55),d=(sg*.15,-.1,1),p=(-sg*.2,-1,0),pose='punho',polo=(sg*1,.3,-.1)),
     cel=dict(w=(sg*.13,fr-.02,z-.10),d=(-sg*.42,-.12,1),p=(-sg*.15,.92,.28),pose='segura',polo=(sg*.9,.3,-1)),
     selfie=dict(w=(sg*(o+.20),fr-.18,z+.22),d=(-sg*.18,-.10,1),p=(-sg*.18,1,.0),pose='segura',polo=(sg*.6,.2,-1)),
     boca=dict(w=(sg*(.40 if g else .335),-.36,z+.24),d=(-sg*.16,-.42,1),p=(-sg*.85,.35,0),pose='aberta',polo=(sg*.8,-.1,-1)),
     cabeca=dict(w=(sg*(.50 if g else .43),-.10,z+.50),d=(-sg*.55,.05,.85),p=(-sg*.8,.25,-.5),pose='aberta',polo=(sg*1,-.2,-.1)),
     rosto=dict(w=(sg*.27,-.52 if not g else -.60,z+.18),d=(-sg*.30,.12,1),p=(-sg*.2,1,.1),pose='aberta',polo=(sg*.8,-.2,-1)),
     joia=dict(w=(sg*(o+.05),fr-.10,z-.06),d=(-sg*.95,-.35,.05),p=(0,.6,-.0),pose='joia'),
     punho=dict(w=(sg*(o+.10),fr*.90,z-.02),d=(-sg*.1,-.1,1),p=(-sg*.6,-.8,0),pose='punho'),
     mesa=dict(w=(sg*(o+.02),-.60 if g else -.45,z-.46),d=(-sg*.22,-1,-.04),p=(0,-.05,-1),pose='mesa',polo=(sg*1,.6,.2)),
     frente=dict(w=(sg*.05,fr-.30,z-.24),d=(-sg*.15,-1,.10),p=(-sg*1,0,.1),pose='aberta'),
     cruza=dict(w=(-sg*.14,fr*(.98 if g else 1.0)-(.04 if k else .0),z-(.26 if k else .30)),d=(-sg*1,.12,.10),p=(0,1,.0),pose='relaxa',polo=(sg*1,-.5,-.6)),
     guarda=dict(w=(sg*.16,fr*.95,z-.16),d=(-sg*.10,-.05,1),p=(-sg*.7,.2,0),pose='punho',polo=(sg*.9,.3,-1)))
    return {**q,**T[nome]}
def braco(t,b,k,ks,en=0.0,sem=0):
    # ks: [(tempo,'gesto' ou dict),...]
    def pega(g): return G(b,g,k) if isinstance(g,str) else ({**G(b,g['base'],k),**{a:v for a,v in g.items() if a!='base'}} if 'base' in g else g)
    q=dict(pega(ks[0][1]))
    for c in ks[1:]:
        d=c[2] if len(c)>2 else .34; f=sv((t-c[0])/d)
        if f<=0: break
        n=pega(c[1]); arco=np.array([0,-.05,.03])*np.sin(np.pi*f); q=dict(w=np.array(q['w'])*(1-f)+np.array(n['w'])*f+arco,d=nrm(np.array(q['d'],float)*(1-f)+np.array(n['d'],float)*f+1e-3),p=nrm(np.array(q['p'],float)*(1-f)+np.array(n['p'],float)*f+1e-3),polo=np.array(q['polo'],float)*(1-f)+np.array(n['polo'],float)*f,pose=n['pose'] if f>.42 else q['pose'])
    w=np.array(q['w'],float); w=w+np.array([.012*np.sin(t*1.9+k+sem),.008*np.sin(t*1.3+k*2),.012*np.sin(t*1.6+k*3+sem)])+np.array([0,-.020,.040])*en*np.sin(t*6.1+k); q['w']=w; return q
