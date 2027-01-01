# fruta.py: cabeca de fruta com rosto que fala, pisca, ri, chora. Frente = -Y, cima = Z, centro da cabeca = origem
from base3d import *
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter1d
RNG=np.random.default_rng(7)
FR={ # raio por angulo a partir do topo (graus), posicao de boca, olhos, nariz
'abacate':dict(R=[(0,.66),(18,.62),(35,.535),(60,.442),(90,.428),(118,.452),(150,.462),(180,.45)],zm=-.205,ze=.045,ex=.138,re=.104,zn=-.075,zl=.375,face=(.0,-.075,.335,.30)),
'melancia':dict(R=[(0,.475),(45,.475),(90,.48),(135,.475),(180,.46)],zm=-.185,ze=.045,ex=.135,re=.088,zn=-.055,zl=.375,face=(0,-.05,.36,.3)),
'morango':dict(R=[(0,.40),(30,.445),(60,.475),(90,.455),(120,.425),(150,.44),(180,.475)],zm=-.20,ze=.055,ex=.135,re=.106,zn=-.07,zl=.295,face=(0,-.06,.27,.27)),
'mamao':dict(R=[(0,.70),(18,.655),(38,.52),(62,.43),(90,.405),(118,.435),(150,.475),(180,.48)],zm=-.205,ze=.055,ex=.13,re=.092,zn=-.065,zl=.40,face=(0,-.06,.3,.3)),
'banana':dict(R=[(0,.80),(10,.76),(24,.60),(45,.43),(90,.335),(135,.42),(155,.53),(180,.62)],zm=-.20,ze=.05,ex=.118,re=.088,zn=-.065,zl=.375,face=(0,-.06,.3,.3),curva=.22),
'limao':dict(R=[(0,.60),(9,.575),(20,.49),(40,.435),(65,.42),(90,.415),(120,.42),(148,.44),(168,.50),(180,.53)],zm=-.185,ze=.055,ex=.13,re=.088,zn=-.06,zl=.31,face=(0,-.05,.3,.3)),
}
NC,NL,NF,NT=9,9,112,208
NEUTRO=dict(w=.15,up=.002,lo=.002,sorriso=.0,torto=0.0,bico=0.0,pal=[.52,.52],pin=[-.62,-.62],tilt=[0.0,0.0],sob=[0.0,0.0],sobi=[0.0,0.0],arco=[1.0,1.0],olhar=[0.0,0.0],pupila=1.0,bochecha=0.0,lagrima=0.0,dentes=0.0,ruga=0.0)
class Cabeca:
    def __init__(s,fruta,pai=None,cilios=False,pele=None):
        s.f=f=FR[fruta]; s.fruta=fruta; s.raiz=vazio('cab_'+fruta,pai); s.curva=f.get('curva',0.0)
        a=np.array([p[0] for p in f['R']])*np.pi/180; r=np.array([p[1] for p in f['R']])
        s.Rpsi=CubicSpline(a,r,bc_type=((1,0),(1,0)))
        ps=np.linspace(0,np.pi,1500); R=s.Rpsi(ps); z=R*np.cos(ps); ro=R*np.sin(ps); o=np.argsort(z); s.tz,s.tr=z[o],ro[o]
        s.dr=np.gradient(s.tr,s.tz+np.arange(1500)*1e-9); s.dr=np.clip(gaussian_filter1d(s.dr,8),-6,6)
        s.zm=f['zm']; s._monta(pele); s._olhos(cilios); s._boca(); s._sobr(); s._lagr(); s.et=None
    def rho(s,z): return np.interp(z,s.tz,s.tr)
    def yf(s,x,z):
        q=s.rho(z)**2-x**2; return -np.sqrt(np.maximum(q,1e-5))
    def nor(s,x,y,z):
        r=np.sqrt(x*x+y*y)+1e-6; d=np.interp(z,s.tz,s.dr); n=np.stack([x/r,y/r,-d],-1); return n/np.linalg.norm(n,axis=-1)[...,None]
    def dobra(s,P):
        if s.curva: P=np.array(P); P[...,1]=P[...,1]+s.curva*(P[...,2]**2)
        return P
    def _monta(s,pele):
        f=s.f; th=np.linspace(0,2*np.pi,NT,endpoint=False); s.c,s.s=np.cos(th),np.sin(th)
        pm=np.array([0,s.yf(0,s.zm),s.zm]); Rm=np.linalg.norm(pm); dm=pm/Rm; ex=np.array([1.,0,0]); ez=np.cross(ex,dm); ez*=np.sign(ez[2]); 
        r0=1/np.sqrt((s.c/.155)**2+(s.s/.06)**2); f0=r0/Rm; u=np.linspace(0,1,NF)[:,None]; q=.34*u+.66*u**1.9; ph=f0[None]+(np.pi-f0[None])*q
        d=np.cos(ph)[...,None]*dm+np.sin(ph)[...,None]*(s.c[None,:,None]*ex+s.s[None,:,None]*ez)
        psi=np.arccos(np.clip(d[...,2],-1,1)); P0=s.Rpsi(psi)[...,None]*d; s.P0=P0; s.dd=(ph-f0[None])*Rm
        s.frente=suave(-P0[...,1],0.0,.10)
        lim=np.where(P0[...,1]<-.13,s.dd,0).max(0); lim=gaussian_filter1d(lim,4,mode='wrap'); s.g=1-suave(s.dd,0,np.minimum(.30+.05*(s.s<0),lim)[None]); s.N0=s.nor(P0[...,0],P0[...,1],P0[...,2])
        # mascara: rosto, labio, boca, corado
        x0,z0,ax,az=f['face']; e=np.sqrt(((P0[...,0]-x0)/ax)**2+((P0[...,2]-z0)/az)**2); face=(1-suave(e,.72,1.12))*s.frente
        ch=np.exp(-(((np.abs(P0[...,0])-.23)/.085)**2+((P0[...,2]+.10)/.075)**2))*s.frente
        M=np.zeros((NC+NL+NF,NT,4)); M[NC+NL:,:,0]=face; M[NC+NL:,:,3]=ch; M[:NC,:,2]=1; M[:NC,:,0]=1; t=np.linspace(0,1,NL)[:,None]; M[NC:NC+NL,:,1]=1-suave(t,.80,1.0); M[NC:NC+NL,:,0]=1; M[NC:NC+NL,:,2]=(1-suave(t,0,.12))*.6
        rest=np.zeros((NC+NL+NF,NT,3)); rest[NC+NL:]=P0; rest[:NC+NL]=P0[0]
        # relevo proprio da fruta
        X,Y,Z=P0[...,0],P0[...,1],P0[...,2]; fora=np.zeros_like(X); s.sem=None
        if s.fruta=='abacate':
            for k in range(26):
                w=RNG.normal(size=3); w*=RNG.uniform(22,46)/np.linalg.norm(w); fora+=np.sin(X*w[0]+Y*w[1]+Z*w[2]+RNG.uniform(0,6.28))
            fora=np.tanh(fora/5)*.0062*(1-face*.96)
        if s.fruta=='morango':
            n=260; i=np.arange(n)+.5; ps=np.arccos(1-2*i/n*.94); lo=i*2.39996; D=np.stack([np.sin(ps)*np.cos(lo),np.sin(ps)*np.sin(lo),np.cos(ps)],-1); C=s.Rpsi(ps)[:,None]*D
            ok=~((C[:,1]<0)&(((C[:,0])/.285)**2+((C[:,2]+.055)/.285)**2<1)); C=C[ok]; s.sem=C
            for c in C: fora-=.012*np.exp(-((P0-c)**2).sum(-1)/(.017**2))
        if s.fruta=='mamao':
            az=np.arctan2(X,Y); fora+=.006*np.cos(5*az)*(1-face)*suave(Z,-.1,.4)
        if s.fruta=='banana':
            az=np.arctan2(X,-Y); fora+=.014*np.abs(np.cos(2.5*az))**3*(1-face)
        if s.fruta=='limao':
            for k in range(18):
                w=RNG.normal(size=3); w*=RNG.uniform(30,60)/np.linalg.norm(w); fora+=np.sin(X*w[0]+Y*w[1]+Z*w[2]+RNG.uniform(0,6.28))
            fora=np.tanh(fora/4)*.003*(1-face*.8)
        # nariz, testa, macas
        zn,zE=f['zn'],f['ze']; fr=s.frente
        fora+=fr*(.074*np.exp(-(np.abs(X)/.044)**2.4-(np.abs(Z-zn)/.046)**2.4)+.026*np.exp(-(X/.032)**2-((Z-zn-.07)/.07)**2))
        fora+=fr*.026*(np.exp(-((np.abs(X)-.043)/.019)**2-((Z-zn+.012)/.020)**2))
        fora+=fr*.020*np.exp(-((np.abs(X)-.20)/.085)**2-((Z+.115)/.075)**2)
        fora+=fr*.016*np.exp(-((np.abs(X)-f['ex'])/.10)**2-((Z-zE-.135)/.04)**2)
        fora+=fr*.022*np.exp(-(X/.13)**2-((Z-s.zm)/.085)**2)
        fora+=fr*.016*np.exp(-(X/.07)**2-((Z-s.zm+.155)/.05)**2)
        s.fora=fora; s.M=M
        V=s.forma(NEUTRO); s.pele=pele or pele_de(s.fruta)
        s.ob=malha('pele',V,grade(NC+NL+NF,NT),s.pele,{'rest':rest.reshape(-1,3),'masc':M.reshape(-1,4)},pai=s.raiz)
        if s.sem is not None:
            Ps=[]; 
            for c in s.sem:
                n=s.nor(*c[:,None])[0]; up=np.array([0,0,1.]); a=np.cross(up,n); a/=np.linalg.norm(a)+1e-6; b=np.cross(n,a); v,q=elips((0,0,0),(1,1,1),7,8)
                tp=np.where(v[:,2]>0,1-.55*v[:,2],1.0); Ps.append((c-n*.004+v[:,:1]*tp[:,None]*a*.0085+v[:,1:2]*n*.006+v[:,2:]*b*.0135,q))
            V,F=junta(Ps); malha('sementes',V,F,cor('semente','E8B84A',.35,coat=.4),pai=s.raiz)
        s._topo()
    def _topo(s):
        zt=s.Rpsi(0.0)
        if s.fruta=='abacate':
            V,F=tubo([[0,0,zt-.02],[.002,0,zt+.012],[.006,0,zt+.03]],[.036,.032,.022],16); malha('cabo',V,F,cor('cabo','6E5230',.8),pai=s.raiz)
        if s.fruta=='melancia':
            t=np.linspace(0,1,14)[:,None]; P=np.concatenate([.05*np.sin(t*3)*t,-.02*t,zt-.01+.11*t-.03*t*t],1); V,F=tubo(P,np.linspace(.024,.013,14),12); malha('cabo',V,F,cor('cabom','6B7A35',.7),pai=s.raiz)
        if s.fruta=='mamao':
            V,F=tubo([[0,0,zt-.03],[0,0,zt+.004],[.004,0,zt+.028]],[.055,.045,.03],16); malha('cabo',V,F,cor('cabop','8A7A3A',.8),pai=s.raiz)
        if s.fruta=='banana':
            t=np.linspace(0,1,12)[:,None]; P=np.concatenate([0*t,s.curva*(zt-.04+.17*t)**2+.02*t,zt-.05+.17*t],1); V,F=tubo(P,np.linspace(.066,.040,12),12); malha('cabo',V,F,cor('caboba','8E7A2C',.7),pai=s.raiz)
        if s.fruta=='limao':
            V,F=elips((0,0,zt-.005),(.03,.03,.016)); malha('cabo',V,F,cor('cabol','6F8A2E',.7),pai=s.raiz)
        if s.fruta=='morango':
            Ps=[]; 
            for k in range(11):
                a=k*2*np.pi/11+RNG.uniform(-.12,.12); L=RNG.uniform(.23,.32); up=RNG.uniform(.02,.10); t=np.linspace(0,1,12)[:,None]; w=np.linspace(-1,1,7)[None,:]
                r=.02+L*t; z=zt-.02+up*np.sin(t*2.6)*1.2-.28*(L*t)**2*4*(1 if k%3 else .3); lar=.062*np.sin(np.pi*np.clip(t*.93+.05,0,1))**.75
                d=np.array([np.cos(a),np.sin(a),0]); l=np.array([-np.sin(a),np.cos(a),0]); 
                P=r[...,None]*d+(w*lar)[...,None]*l+(z+.35*np.abs(w)*lar)[...,None]*np.array([0,0,1.]); P2=P-np.array([0,0,.007]); Ps.append((np.concatenate([P,P2[:,::-1]],1).reshape(-1,3),grade(12,14)))
            V,F=junta(Ps); M=Mat('folha'); g=M.n('TexCoord').outputs['Object']; n=M.noise(g,14,3); m=M.pbr(M.ramp(n,[(.3,srgb('2F6B1E')),(.7,srgb('5C9A35'))]),.45,normal=M.bump(n,.3,.02),sss=.12,ssss=.05,sssr=(.3,1,.1)); malha('folhas',V,F,m,pai=s.raiz)
            V,F=tubo([[0,0,zt],[.01,0,zt+.05],[.035,0,zt+.10]],[.022,.016,.013],12); malha('cabinho',V,F,m,pai=s.raiz)
            t=np.linspace(0,1,40); P=np.stack([-.24-.40*np.sin(t*2.0)+.16*t**3,.30+.04*np.sin(t*3),.30+.10*np.sin(t*2.4)-.62*t**1.6],-1); r=.128*np.sin(np.pi*np.clip(t*.93+.055,0,1))**.62*(1-.25*t)+.004; V,F=tubo(P,r,26); me=np.zeros((len(V),4)); malha('rabo',V,F,s.pele,{'rest':V,'masc':me},pai=s.raiz)
            Ps=[]
            for i in range(70):
                k=RNG.uniform(.08,.95); j=int(k*39); a=RNG.uniform(0,6.28); T=P[min(j+1,39)]-P[j-1]; T/=np.linalg.norm(T); A=np.cross(T,[0,-1,0]); A/=np.linalg.norm(A); B=np.cross(A,T); n=A*np.cos(a)+B*np.sin(a); l=np.cross(n,T); v,q=elips((0,0,0),(1,1,1),7,8); Ps.append((P[j]+n*(r[j]+.001)+v[:,:1]*l*.0085+v[:,1:2]*n*.005+v[:,2:]*T*.0135,q))
            V,F=junta(Ps); malha('sementes2',V,F,cor('semente','E8B84A',.35,coat=.4),pai=s.raiz); V,F=tubo(P[:3]+np.array([[0,0,0],[.0,0,0],[0,0,0]]),[.075,.082,.075],20); malha('xuxa',V,F,cor('xuxa','2A3F78',.6),pai=s.raiz)
    def forma(s,e):
        c,sn=s.c,s.s; w,up,lo,so=e['w'],e['up'],e['lo'],e['sorriso']; ac=np.abs(c)
        x=w*np.sign(c)*ac**.92; pw=.78; a=np.abs(sn)**pw
        z=np.where(sn>=0,up*a,-lo*a)+so*.10*(ac**2.1-.35)+e['torto']*.05*c*ac; x=x+e['torto']*.012
        nx=np.sign(c)*ac**3; nz=sn; nn=np.sqrt(nx**2+nz**2)+1e-6; nx,nz=nx/nn,nz/nn
        arc=np.where(sn>=0,1-.22*np.exp(-(c/.16)**2),1.0)
        gr=np.where(sn>=0,.030,.040)*(.30+.70*np.abs(sn)**.7)*arc*(1+.35*e['bico']-.30*np.clip(so,0,1)-.25*e['dentes'])
        E=np.stack([x,s.zm+z],-1); n2=np.stack([nx,nz],-1); L=E+n2*gr[:,None]
        out=np.zeros((NC+NL+NF,NT,3)); bico=e['bico']
        t=np.linspace(0,1,NL)[:,None]; XZ=E[None]+n2[None]*(gr[None]*t)[...,None]; y=s.yf(XZ[...,0],XZ[...,1]); alt=(.020+.012*(sn<0))*(.35+.65*np.abs(sn)**.6)
        base=.022*np.exp(-(XZ[...,0]/.13)**2-((XZ[...,1]-s.zm)/.085)**2); y=y-base-alt*(np.sin(np.pi*np.clip(t*.86+.10,0,1))**.75-.10)-bico*.045*np.exp(-(XZ[...,0]/.10)**2)
        out[NC:NC+NL]=np.stack([XZ[...,0],y,XZ[...,1]],-1)
        k=np.linspace(1,0,NC,endpoint=False)[:,None]; k=k**1.0; enc=1-suave(k,.55,1.0)*.9; cx=E[:,0].mean(); cz=E[:,1].mean(); ab=np.minimum(.030,.012+.5*k*.05)
        XZ=E[None]+n2[None]*(ab*np.minimum(k*4,1))[...,None]; XZ=np.stack([(XZ[...,0]-cx)*enc+cx,(XZ[...,1]-cz)*enc+cz],-1); y=s.yf(E[None,:,0],E[None,:,1])-.012+.25*k-bico*.03
        out[:NC]=np.stack([XZ[...,0],np.broadcast_to(y,XZ.shape[:2]),XZ[...,1]],-1)
        # pele em volta acompanha
        P=s.P0; D=(L-P[0][:,[0,2]])[None]*s.g[...,None]; X=P[...,0]+D[...,0]; Z=P[...,2]+D[...,1]
        yy=s.yf(X,Z); k=suave(s.g,0,.12); Y=P[...,1]*(1-k)+yy*k
        f=s.f; sm=np.clip(so,0,1.2); fora=s.fora.copy()
        bo=(.024*sm+e['bochecha']*.018); fora+=s.frente*bo*np.exp(-((np.abs(P[...,0])-.20)/.095)**2-((P[...,2]+.095-.02*sm)/.075)**2)
        vi=s.frente*(.011*sm+.010*e['dentes'])*np.exp(-((np.abs(X)-(w+.045))/.018)**2-((Z-s.zm-.045)/.07)**2); fora-=vi
        if e['ruga']: fora+=s.frente*e['ruga']*.010*(np.exp(-((np.abs(X)-.022)/.010)**2-((Z-f['ze']-.105)/.04)**2)-np.exp(-(X/.008)**2-((Z-f['ze']-.105)/.045)**2))
        ap=max(up+lo-.05,0); fora+=s.frente*(-.02*bico*np.exp(-((np.abs(X)-.15)/.05)**2-((Z-s.zm)/.07)**2)); Z=Z-ap*.10*np.exp(-(X/.2)**2)*suave(s.zm-.05-Z,0,.12)*s.frente
        base=np.stack([X,Y,Z],-1)+s.N0*fora[...,None]
        base[0]=out[NC+NL-1]*.5+base[0]*.5
        base[1]=base[1]*.75+(out[NC+NL-1]+base[2]-base[0])*.25 if False else base[1]
        out[NC+NL:]=base; s.sup=out
        return s.dobra(out)
    def ponto(s,x,z,off=0.0):
        # ponto da frente do rosto (com relevo) deslocado para fora
        x=np.asarray(x,float); z=np.asarray(z,float); y=s.yf(x,z); n=s.nor(x,y,z); return np.stack([x,y,z],-1)+n*np.asarray(off)[...,None] if np.ndim(off) else np.stack([x,y,z],-1)+n*off
    def _olhos(s,cil):
        f=s.f; re=f['re']; s.ol=[]; s.palp=[]; s.cil=[]; m=olho_mat(); s.pup=PUP; v,q=elips((0,0,0),(re,re,re),28,36)
        for k,sg in enumerate((-1,1)):
            c=s.ponto(sg*f['ex'],f['ze'],0.0); n=s.nor(*[np.array([t]) for t in c])[0]; n=n*np.array([.75,1,.4]); n/=np.linalg.norm(n); c=c-n*re*.52
            c=s.dobra(c); ob=malha('olho%d'%k,v[:,[0,2,1]]*np.array([1,-1,1]),q[:,::-1] if False else q,m,pai=s.raiz); ob.location=c; s.ol.append(ob)
            P=s._palp(k,NEUTRO); sr=1 if s.fruta=='melancia' else sg; rest=np.broadcast_to(np.array([sr*f['ex'],s.yf(sg*f['ex'],f['ze']),f['ze']]),P.shape)+(P-0)*(.25 if s.fruta=='melancia' else .9)
            M=np.zeros((len(P),4)); M[:,0]=1; pa=malha('palp%d'%k,P,s.Fp,s.pele,{'rest':rest,'masc':M},pai=s.raiz); pa.location=c; s.palp.append(pa)
            if cil:
                Vc,Fc=s._cil(k,NEUTRO); o=malha('cilio%d'%k,Vc,Fc,cor('cilio','17100C',.5),pai=s.raiz); o.location=c; s.cil.append(o)
    def _palp(s,k,e):
        re=s.f['re']; sg=(-1,1)[k]; b=np.linspace(-1,1,25)[None,:]*np.pi/2; Vs=[]; Fs=[]; n0=0
        for cima in (True,False):
            ab=e['pal'][k] if cima else e['pin'][k]; fim=1.95 if cima else -1.95; a=np.linspace(0,1,13)[:,None]; ang=ab+(fim-ab)*a**1.1
            # borda acompanha a curva do olho
            ang=ang+(0.10 if cima else -.05)*np.cos(b)*(1-a)
            r=np.full_like(a,1.13)-.035*np.exp(-(a/.05)**2); A=[ang[:1]*1+(.03 if cima else -.03)]; r=np.concatenate([[[1.005]],[[1.055]],r]); ang=np.concatenate([np.broadcast_to(ang[:1]+(.05 if cima else -.05),(1,25)),np.broadcast_to(ang[:1]+(.00),(1,25)),np.broadcast_to(ang,(13,25))])
            P=np.stack([np.sin(b)*np.ones_like(ang)*r,-np.cos(b)*np.cos(ang)*r,np.cos(b)*np.sin(ang)*r],-1)*re
            Vs.append(P.reshape(-1,3)); Fs.append(grade(15,25,False)+n0); n0+=15*25
        P=np.concatenate(Vs); t=-e['tilt'][k]*sg; ct,st=np.cos(t),np.sin(t); P=np.stack([P[:,0]*ct-P[:,2]*st,P[:,1],P[:,0]*st+P[:,2]*ct],-1); s.Fp=np.concatenate(Fs)
        return P
    def _cil(s,k,e):
        re=s.f['re']; sg=(-1,1)[k]; n=13; u=np.linspace(-.92,.98,n)*sg; b=u*np.pi/2*.86; ab=e['pal'][k]+.10*np.cos(b); Ps=[]
        for i in range(n):
            d=np.array([np.sin(b[i]),-np.cos(b[i])*np.cos(ab[i]),np.cos(b[i])*np.sin(ab[i])]); p=d*re*1.10; L=.030+.030*(i/(n-1))**1.3; t=np.linspace(0,1,6)[:,None]
            fo=np.array([.35*np.sin(b[i])+.35*sg*(i/(n-1)),-1.0*np.cos(ab[i])*.8,.15]); P=p+fo*L*t+np.array([0,0,1.])*L*1.1*t**2; V,F=tubo(P,.0042*(1-t[:,0]*.92),6,ref=(1,0,0)); Ps.append((V,F))
        V,F=junta(Ps); t=-e['tilt'][k]*sg; ct,st=np.cos(t),np.sin(t); return np.stack([V[:,0]*ct-V[:,2]*st,V[:,1],V[:,0]*st+V[:,2]*ct],-1),F
    def _boca(s):
        # dentes de cima, de baixo e lingua
        zm=s.zm; y0=s.yf(0,zm); R=.165; md=cor('dente','F1EBDD',.18,sss=.15,ssss=.02,sssr=(1,.8,.6),coat=.6,coatr=.05); mg=cor('gengiva','B4505A',.35,coat=.5)
        def arco(n,larg,alt,esp,rr,top):
            Ps=[]; a=0.0; at=[]; 
            ws=larg; tot=sum(ws); x=-tot/2
            for w in ws:
                an=(x+w/2)/rr; x+=w; c=np.array([rr*np.sin(an),y0+rr+.012-rr*np.cos(an)*1.0,0]); v,q=elips((0,0,0),(w/2*1.03,esp/2,alt/2),14,16,.55)
                ca,sa=np.cos(an),np.sin(an); v=np.stack([v[:,0]*ca-v[:,1]*sa,v[:,0]*sa+v[:,1]*ca,v[:,2]],-1); Ps.append((v+c,q))
            t=np.linspace(-tot/2/rr*1.03,tot/2/rr*1.03,30); G=np.stack([rr*np.sin(t),y0+rr+.016-rr*np.cos(t),np.full(30,(.5 if top else -.5)*alt*1.15)],-1); return junta(Ps),tubo(G,np.full(30,alt*.42),10)
        s.dc=vazio('dcima',s.raiz); s.db=vazio('dbaixo',s.raiz)
        (V,F),(Vg,Fg)=arco(8,[.030,.032,.036,.042,.042,.036,.032,.030],.056,.024,.150,True); malha('dentes1',V,F,md,pai=s.dc); malha('geng1',Vg,Fg,mg,pai=s.dc)
        (V,F),(Vg,Fg)=arco(8,[.030,.029,.029,.029,.029,.029,.029,.030],.046,.022,.136,False); malha('dentes2',V,F,md,pai=s.db)
        v,q=elips((0,0,0),(.082,.095,.030),18,26); v[:,2]-=.018*np.exp(-(v[:,0]/.018)**2)*(v[:,2]>0); M=Mat('lingua'); g=M.n('TexCoord').outputs['Object']; ml=M.pbr(srgb('C4545E'),.32,normal=M.bump(M.noise(g,90,2),.25,.004),sss=.25,ssss=.03,sssr=(1,.3,.3),coat=.5)
        s.li=malha('lingua',v,q,ml,pai=s.raiz); s.y0=y0
    def _sobr(s):
        n=230; s.bu=np.sort(RNG.uniform(0,1,n)); s.bv=RNG.uniform(-1,1,n); s.bl=RNG.uniform(.7,1.2,n); s.ba=RNG.normal(0,.16,n); s.so=[]
        c={'morango':'3A1512','banana':'3B2A10','limao':'4A4A40','mamao':'4A2A12'}.get(s.fruta,'1E150D'); m=cor('sobr_'+s.fruta,c,.55,sheen=.3)
        for k in (0,1): V,F=s._sobrv(k,NEUTRO); s.so.append(malha('sobr%d'%k,V,F,m,pai=s.raiz))
    def _sobrv(s,k,e):
        f=s.f; sg=(-1,1)[k]; fina=.62 if s.fruta=='morango' else 1.0; L=.175 if s.fruta!='melancia' else .165
        def lin(u):
            x=f['ex']-.082+u*L; z=f['ze']+f['re']*1.30+.028+e['sob'][k]*.075+e['sobi'][k]*.085*(1-u)**1.4+e['arco'][k]*.030*np.sin(np.pi*np.clip(u*.92+.04,0,1))-.030*u**2; return x,z
        u,v=s.bu,s.bv; lar=(.0175*(1-.72*u**1.6)*suave(u,-.12,.16))*fina; x,z=lin(u); x2,z2=lin(u+.02); tx,tz=(x2-x),(z2-z); tn=np.sqrt(tx**2+tz**2); tx,tz=tx/tn,tz/tn
        x=x-tz*v*lar; z=z+tx*v*lar; an=s.ba+.42*(1-u)-.30*u*np.sign(v)*np.abs(v); ca,sa=np.cos(an),np.sin(an); dx,dz=tx*ca-tz*sa,tz*ca+tx*sa; ln=.046*s.bl*fina**.5*(1-.35*u)
        t=np.linspace(0,1,5)[None,:]; X=x[:,None]+dx[:,None]*ln[:,None]*t; Zz=z[:,None]+dz[:,None]*ln[:,None]*t-(.010*u[:,None]*t**2); of=.012+.010*np.sin(np.pi*np.minimum(t*1.05,1))+.004*(1-v[:,None]**2)
        P=s.ponto(X*sg,Zz,of); rr=.0040*(1-t*.88)*fina**.6; w=np.linspace(0,2*np.pi,4,endpoint=False); nrm=np.stack([-dz*sg,np.zeros_like(dx),dx],-1)[:,None,None]; 
        V=P[:,:,None]+rr[...,None,None]*(np.cos(w)[None,None,:,None]*nrm+np.sin(w)[None,None,:,None]*np.array([0,-1,0.])); F=(grade(5,4)[None]+np.arange(len(u))[:,None,None]*20).reshape(-1,4)
        uu=np.linspace(0,1,18); x,z=lin(uu); C=s.ponto(x*sg,z,.006); Vb,Fb=tubo(C,.0165*fina*(1-.70*uu**1.6)*suave(uu,-.15,.2)+.001,10,achata=(1.0,.75))
        V=s.dobra(np.concatenate([V.reshape(-1,3),Vb])); return V,np.concatenate([F,Fb+len(P)*20])
    def _lagr(s):
        M=Mat('lagrima'); m=M.pbr((.80,.92,1,1),.03,alpha=.22,coat=1.0,coatr=.02,ior=1.33,spec=1.0); s.lg=[]
        for k in (0,1): V,F=s._lagv(k,0.0,0.0); o=malha('lagr%d'%k,V,F,m,pai=s.raiz); o.hide_render=True; s.lg.append(o)
    def _lagv(s,k,q,fase):
        f=s.f; sg=(-1,1)[k]; n=26; t=np.linspace(0,1,n); z0=f['ze']-f['re']*.80; z=z0-t*.30*max(q,.02); x=f['ex']*1.0+.018*np.sin(t*4+k)+.03*t; w=(.0085+.007*np.exp(-((t-(fase%1.0)*1.0)/.10)**2)+.010*np.exp(-((t-.95)/.07)**2))*suave(t,-.1,.08)*np.sqrt(np.clip((1.0-t)/.06,.02,1))
        C=s.ponto(x*sg,z,.004+.02*np.exp(-t/.05)); V,F=tubo(C,w,12,achata=(1.0,.60)); return s.dobra(V),F
    def pose(s,e,fase=0.0):
        e={**NEUTRO,**e}; move(s.ob,s.forma(e)); f=s.f; re=f['re']
        for k in (0,1):
            sg=(-1,1)[k]; gx,gz=e['olhar']; s.ol[k].rotation_euler=(-gz*.55,0,gx*.62+0.0); move(s.palp[k],s._palp(k,e)); move(s.so[k],s._sobrv(k,e)[0]); s.ol[k].scale=(1,1,1)
            if s.cil: move(s.cil[k],s._cil(k,e)[0])
            s.lg[k].hide_render=bool(e['lagrima']<.02)
            if e['lagrima']>=.02: move(s.lg[k],s._lagv(k,e['lagrima'],fase+k*.4)[0])
        cx=0; up,lo=e['up'],e['lo']; y=s.curva*s.zm**2; s.dc.location=(0,y,s.zm+.018+up*.45-.030*max(e['sorriso'],0)); zb=s.zm-.022-lo*.74+e['dentes']*.012-.034*max(e['sorriso'],0); s.db.location=(0,y+s.yf(0,zb)-s.y0+.030+.05*suave(lo,.03,.12),zb); s.db.scale=(1,1,1)
        s.li.location=(0,s.yf(0,s.zm-lo*.6)+.135+y-.02*suave(lo,.05,.14),s.zm-.030-lo*.66); s.li.scale=(1,1,1+.4*suave(lo,.05,.14)); s.li.hide_render=bool((up+lo)<.03)
        for o in s.dc.children: o.hide_render=bool((up+lo)<.012)
        for o in s.db.children: o.hide_render=bool((up+lo)<.012)
        s.pup.default_value=1/e['pupila']
PUP=None
def olho_mat():
    global PUP
    M=Mat('olho'); g=M.n('SeparateXYZ',{0:M.n('TexCoord').outputs['Object']}); x,y,z=g.outputs; r=M.op('SQRT',M.op('ADD',M.op('MULTIPLY',x,x),M.op('MULTIPLY',z,z))); ang=M.op('ARCTAN2',x,z)
    v=M.n('Value'); v.outputs[0].default_value=1.0; r=M.op('DIVIDE',r,.1); r=M.op('ADD',r,M.op('MULTIPLY',M.op('GREATER_THAN',y,0),9.0))
    est=M.noise(M.n('CombineXYZ',{0:M.op('MULTIPLY',ang,3.2),1:M.op('MULTIPLY',r,1.2)}).outputs[0],3.0,3)
    c=M.ramp(M.op('MULTIPLY',r,v.outputs[0]),[(0,(.004,.003,.003)),(.205,(.004,.003,.003)),(.235,srgb('B4602A')),(.34,srgb('7E3417')),(.445,srgb('35130A')),(.475,(.05,.03,.02)),(.52,(.80,.78,.73)),(1,(.78,.70,.66))]); c=M.mix(M.op('MULTIPLY',M.op('LESS_THAN',r,.46),.45),c,M.ramp(est,[(.35,(.25,.25,.25)),(.65,(2.0,1.8,1.5))]),'MULTIPLY')
    m=M.pbr(c,.12,coat=1.0,coatr=.02,sss=.06,ssss=.02,sssr=(1,.5,.4)); PUP=v.outputs[0]; return m
def pele_de(fr):
    M=Mat('pele_'+fr); R=M.attr('rest','Vector'); S=M.n('SeparateColor',{0:M.attr('masc','Color')}); face,lab,boca=S.outputs; cor_=M.attr('masc','Alpha'); n1=M.noise(R,7,4,.6); n2=M.noise(R,34,3,.6); xyz=M.n('SeparateXYZ',{0:R}); X,Y,Z=xyz.outputs
    k={}
    if fr=='abacate':
        rw=M.n('VectorMath',{0:R,1:M.n('VectorMath',{0:M.noise(R,9,2,.5,0,'Color'),1:(.05,.05,.05)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0]; vo=M.n('TexVoronoi',{'Vector':rw,'Scale':30.0},feature='F1').outputs[0]
        esc=M.ramp(M.op('ADD',M.op('MULTIPLY',vo,.9),M.op('MULTIPLY',n2,.35)),[(.15,srgb('54652A')),(.45,srgb('2C3C18')),(.85,srgb('141D0C'))]); cl=M.ramp(n1,[(.3,srgb('7C8A34')),(.7,srgb('99A348'))]); cl=M.mix(M.op('MULTIPLY',n2,.18),cl,srgb('5B6B22'))
        f2=M.op('ADD',face,M.op('MULTIPLY',M.op('SUBTRACT',n2,.5),.35),clamp=True); c=M.mix(f2,esc,cl); lb=srgb('8E8A3E'); h=M.op('ADD',M.op('MULTIPLY',M.op('SUBTRACT',1.0,vo),M.op('SUBTRACT',1.02,face)),M.op('MULTIPLY',n2,.10)); bf=.50; bd=.022; k=dict(sss=M.op('MULTIPLY',face,.22),ssss=.06,sssr=(.7,1,.15),coat=.25,coatr=.25); rug=M.op('SUBTRACT',.52,M.op('MULTIPLY',face,.08)); bl=srgb('A8682E'); fb=.42
    if fr=='melancia':
        az=M.op('ARCTAN2',X,Y); nd=M.noise(R,5.2,4,.62); s_=M.op('SINE',M.op('ADD',M.op('MULTIPLY',az,9.0),M.op('MULTIPLY',M.op('SUBTRACT',nd,.5),4.6))); fino=M.noise(R,19,4,.7,1.2); 
        st=M.op('ADD',M.op('MULTIPLY',s_,.5),M.op('ADD',.5,M.op('MULTIPLY',M.op('SUBTRACT',fino,.5),.9))); esc=M.mix(M.op('MULTIPLY',face,.55),M.ramp(st,[(.38,srgb('1C3A14')),(.50,srgb('30601F')),(.60,srgb('6C963C')),(.95,srgb('93B25C'))]),M.ramp(st,[(.30,srgb('3E6B26')),(.62,srgb('7FA648'))])); c=M.mix(M.op('MULTIPLY',M.op('GREATER_THAN',fino,.56),.35),esc,srgb('1F4214')); lb=srgb('7C6A48'); h=n2; bf=.12; bd=.01; k=dict(sss=.10,ssss=.05,sssr=(.5,1,.2),coat=.55,coatr=.12); rug=.38; bl=srgb('8A5A30'); fb=.10
    if fr=='morango':
        c=M.ramp(n1,[(.25,srgb('B3141E')),(.75,srgb('DB2A30'))]); c=M.mix(M.op('MULTIPLY',face,.35),c,srgb('E2453F')); lb=srgb('A3121F'); h=n2; bf=.12; bd=.01; k=dict(sss=.22,ssss=.07,sssr=(1,.2,.12),coat=.45,coatr=.15); rug=.36; bl=srgb('FF5A50'); fb=.30
    if fr=='mamao':
        g=M.op('ADD',M.op('MULTIPLY',Z,.95),M.op('ADD',.42,M.op('MULTIPLY',M.op('SUBTRACT',n1,.5),.5))); c=M.ramp(g,[(.15,srgb('E98A2E')),(.55,srgb('EFA43C')),(.80,srgb('DDB04A')),(1.0,srgb('8FA03C'))]); sp=M.op('MULTIPLY',M.op('GREATER_THAN',M.noise(R,42,2,.5),.68),M.op('MULTIPLY',M.op('SUBTRACT',1.05,face),.55)); c=M.mix(sp,c,srgb('8A6A28')); lb=srgb('C9783A'); h=n2; bf=.15; bd=.01; k=dict(sss=.24,ssss=.07,sssr=(1,.55,.15),coat=.35,coatr=.22); rug=.42; bl=srgb('EE6A3A'); fb=.5
    if fr=='banana':
        az=M.op('ABSOLUTE',Z); c=M.ramp(M.op('ADD',az,M.op('MULTIPLY',M.op('SUBTRACT',n1,.5),.12)),[(.0,srgb('F3C64E')),(.55,srgb('EFBC48')),(.70,srgb('B8A23C')),(.80,srgb('5A4420'))]); sp=M.op('MULTIPLY',M.op('GREATER_THAN',M.noise(R,26,3,.6),.66),M.op('SUBTRACT',.75,M.op('MULTIPLY',face,.7))); c=M.mix(sp,c,srgb('7A5522')); lb=srgb('C08A34'); h=n2; bf=.12; bd=.01; k=dict(sss=.2,ssss=.06,sssr=(1,.75,.2),coat=.2,coatr=.3); rug=.45; bl=srgb('F09A3C'); fb=.4
    if fr=='limao':
        vo=M.n('TexVoronoi',{'Vector':R,'Scale':44.0},feature='F1').outputs[0]; c=M.ramp(n1,[(.3,srgb('E0CB4C')),(.7,srgb('EEDC72'))]); lb=srgb('C79A3A'); h=M.op('ADD',vo,M.op('MULTIPLY',n2,.2)); bf=.30; bd=.012; k=dict(sss=.2,ssss=.06,sssr=(1,.9,.2),coat=.4,coatr=.2); rug=.40; bl=srgb('F0A848'); fb=.35
    c=M.mix(M.op('MULTIPLY',cor_,fb),c,bl); c=M.mix(M.op('MULTIPLY',lab,.80),c,lb); c=M.mix(boca,c,srgb('4A1216'))
    return M.pbr(c,M.mix(lab,rug if hasattr(rug,'node') else (rug,)*3+(1,),(.30,.30,.30,1)),normal=M.bump(h,bf,bd),**k)
