# corpo.py: corpo, maos, roupas, celular, notebook e etiqueta de neon
from fruta import *
import fruta
from scipy.interpolate import PchipInterpolator
from PIL import Image, ImageDraw, ImageFont
FONTE='/tmp/claude-0/s/741264037278/scratchpad/novela/fontes/Montserrat_700Bold.ttf'
def nrm(v): v=np.asarray(v,float); return v/(np.linalg.norm(v)+1e-9)
PORTE={
'magro':dict(z=[.40,.86,.95,1.10,1.28,1.45,1.57,1.655,1.715,1.765],a=[.225,.222,.220,.205,.222,.252,.262,.215,.130,.088],b=[.16,.155,.155,.148,.158,.170,.155,.125,.098,.082],ob=.225,zo=1.575,br=(.385,.35),rb=(.060,.050,.043,.036),mao=1.12),
'gordo':dict(z=[.40,.86,.95,1.10,1.28,1.45,1.60,1.70,1.765,1.82],a=[.40,.415,.43,.455,.465,.470,.460,.365,.205,.130],b=[.31,.33,.35,.365,.345,.31,.255,.190,.135,.115],ob=.405,zo=1.585,br=(.42,.375),rb=(.085,.072,.058,.050),mao=1.30),
'menina':dict(z=[.40,.86,.95,1.10,1.28,1.45,1.56,1.64,1.70,1.75],a=[.235,.232,.228,.182,.195,.222,.225,.180,.112,.075],b=[.165,.165,.162,.135,.150,.165,.145,.112,.088,.07],ob=.195,zo=1.565,br=(.355,.325),rb=(.050,.042,.037,.031),mao=1.0),
}
_maos={}
def mao(pose):
    if pose in _maos: return _maos[pose]
    C={'aberta':([.10,.05,.04,.08],.10,.9,.10),'relaxa':([.42,.36,.30,.24],.35,.6,.02),'punho':([1,1,1,1],1.0,.35,0),'aponta':([1,1,1,.02],1.0,.35,0),'segura':([.50,.47,.45,.44],.25,.55,.03),'joia':([1,1,1,1],-.15,.5,0),'mesa':([.16,.12,.10,.14],.15,.8,.07),'pinca':([.55,.45,.35,.55],.62,.55,.05)}[pose]
    cu,tc,ta,sp=C; Ps=[]; J=np.deg2rad([72,98,62]); bx=[-.060,-.021,.019,.057]; bz=[.098,.110,.112,.104]; Ln=[.090,.114,.124,.112]
    for i in range(4):
        p=np.array([bx[i],0,bz[i]]); a=0.0; pts=[p-np.array([0,0,.05]),p]; la=(i-1.5)*sp*1.1
        for k,f in enumerate((.42,.32,.26)):
            a+=cu[i]*J[k]; d=np.array([np.sin(la)*np.cos(a),-np.sin(a),np.cos(a)*np.cos(la)]); p=p+d*Ln[i]*f; pts.append(p)
        Q=np.array(pts); t=np.linspace(0,len(Q)-1,22); P=np.stack([np.interp(t,np.arange(len(Q)),Q[:,j]) for j in range(3)],-1); P=gaussian_filter1d(P,1.0,axis=0,mode='nearest'); r=np.interp(t,[0,1,4],[.0232,.0232,.0178])*(1 if i else .90); r=r*np.sqrt(np.clip((t[-1]+.02-t)/.45,0.02,1)); Ps.append(tubo(P,r,12,ref=(1,0,0)))
    b=np.array([.050,-.012,.030]); d=nrm([.80*ta,-.28-.35*max(tc,0),.62]) if pose!='joia' else nrm([1.,-.12,.16]); pts=[b-d*.03,b]; p=b
    for k,f in enumerate((.055,.050,.040)):
        an=tc*[.35,.75,.6][k]; ax=nrm(np.cross(d,[-.75,-.55,.15])); d=nrm(d*np.cos(an)+np.cross(ax,d)*np.sin(an)); p=p+d*f; pts.append(p)
    Q=np.array(pts); t=np.linspace(0,len(Q)-1,20); P=np.stack([np.interp(t,np.arange(len(Q)),Q[:,j]) for j in range(3)],-1); P=gaussian_filter1d(P,1.0,axis=0,mode='nearest'); r=np.interp(t,[0,1,4],[.032,.030,.0215])*np.sqrt(np.clip((t[-1]+.02-t)/.45,.02,1)); Ps.append(tubo(P,r,12,ref=(1,0,0)))
    Ps.append(elips((-.002,.004,.066),(.079,.032,.070),14,24,.80)); Ps.append(elips((.030,-.012,.040),(.036,.030,.044))); Ps.append(elips((-.040,-.010,.045),(.030,.026,.046))); Ps.append(tubo([[0,0,-.09],[0,0,-.02],[0,0,.04]],[.036,.036,.040],16,ref=(1,0,0)))
    V,F=junta(Ps); o=malha('tmp_mao',V,F); m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.0060; m.use_smooth_shade=True; q=o.modifiers.new('s','SMOOTH'); q.iterations=5; q.factor=.5
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); e=o.evaluated_get(dg).to_mesh(); V=np.empty(len(e.vertices)*3,'f4'); e.vertices.foreach_get('co',V); V=V.reshape(-1,3); F=np.array([list(p.vertices) for p in e.polygons]); o.evaluated_get(dg).to_mesh_clear(); bpy.data.objects.remove(o)
    _maos[pose]=(V,F); return _maos[pose]
def placa(P,esp,N=None):
    # folha com espessura a partir de uma grade (nu,nv,3)
    P=np.asarray(P,float); nu,nv=P.shape[:2]
    if N is None:
        a=np.gradient(P,axis=0); b=np.gradient(P,axis=1); N=np.cross(a,b); N/=np.linalg.norm(N,axis=-1)[...,None]+1e-9
    A=P+N*esp/2; B=P-N*esp/2; V=np.concatenate([A,B[:,::-1]],1); F=grade(nu,2*nv)
    tp=lambda k:np.stack([k*2*nv+np.arange(nv-1),k*2*nv+np.arange(1,nv),k*2*nv+2*nv-1-np.arange(1,nv),k*2*nv+2*nv-1-np.arange(nv-1)],-1)
    return V.reshape(-1,3),np.concatenate([F,tp(0),tp(nu-1)])
class Boneco:
    def __init__(s,fruta_,roupa,porte='magro',cor1='26355C',cor2='232A3D',nome=None,cilios=False,label=None):
        s.fr=fruta_; s.p=PORTE[porte]; s.porte=porte; s.raiz=vazio(nome or fruta_); s.quadril=vazio('quadril',s.raiz,(0,0,.92)); s.tr=vazio('tronco',s.quadril,(0,0,-.92)); p=s.p
        s.fa,s.fb=PchipInterpolator(p['z'],p['a']),PchipInterpolator(p['z'],p['b']); s.zt=p['z'][-1]; s.exp=2.5 if porte!='menina' else 2.2
        s.pesc=vazio('pescoco',s.tr,(0,0,s.zt-.02)); s.cab=Cabeca(fruta_,s.pesc,cilios=cilios); s.cab.raiz.location=(0,-.01,-s.cab.Rpsi(np.pi)*-1*.985+.0); s.pele=s.cab.pele; s.corpo_pele=s.pele
        V,F=tubo([[0,0,s.zt-.12],[0,0,s.zt],[0,0,s.zt+.09]],[s.fa(s.zt)*.92]*3,24); s._p('pesc',V,F,s.pele,s.tr)
        s.br=[]; s.roupa=roupa; s.c1,s.c2=cor1,cor2; getattr(s,'_r_'+roupa)(); s._bracos(); s._pernas(); s.etq=None
        if label: s.etiqueta(*label)
        s.idle=RNG.uniform(0,9,4)
    def _p(s,nome,V,F,mat,pai,luz=1.0):
        V=np.asarray(V).reshape(-1,3); M=np.zeros((len(V),4)); M[:,0]=luz; return malha(nome,V,F,mat,{'rest':np.stack([V[:,0]*1.4,V[:,1]*1.4-.12,(V[:,2]-(1.4 if np.abs(V[:,2]).max()>.6 else 0))*.35],-1),'masc':M},pai=pai)
    # superficie do tronco
    def sup(s,th,z,off=0.0):
        a,b=s.fa(z)+off,s.fb(z)+off; e=2/s.exp; c,sn=np.sin(th),-np.cos(th); return np.stack([a*np.sign(c)*np.abs(c)**e,b*np.sign(sn)*np.abs(sn)**e,np.broadcast_to(z,np.broadcast(th,z).shape)],-1)
    def fren(s,x,z,off=0.0):
        a,b=s.fa(z)+off,s.fb(z)+off; q=np.clip(np.abs(x)/a,0,.999); return np.stack([np.broadcast_to(x,np.broadcast(x,z).shape),-b*(1-q**s.exp)**(1/s.exp),np.broadcast_to(z,np.broadcast(x,z).shape)],-1)
    def tronco(s,mat,off=0.0,z0=.80,z1=None,rug=.006,nome='tronco'):
        z=np.linspace(z0,z1 or s.zt-.005,72)[:,None]; th=np.linspace(0,2*np.pi,112,endpoint=False)[None,:]; P=s.sup(th,z,off); w=np.sin(9*z+3*np.sin(th*2))*np.sin(th*3+z*14)*np.clip((1.45-z)/.5,0,1)*rug; P[...,:2]*=(1+w[...,None]/.2)
        return malha(nome,P.reshape(-1,3),grade(72,112),mat,pai=s.tr)
    def gola(s,mat,alt=.075,abre=.20,ponta=.075,larg=.055,r0=None,zb=None,off=.012):
        # gola dobrada em volta do pescoco
        zb=zb or s.zt-.075; th=np.linspace(abre,2*np.pi-abre,70)[None,:]; fr=np.exp(-((np.minimum(th,2*np.pi-th)-abre)/.42)**2)
        ra=(r0 or s.fa(s.zt)*1.10); rb=ra*.98; A=lambda k,z:np.stack([(ra+k)*np.sin(th),-(rb+k)*np.cos(th),z*np.ones_like(th)],-1)
        zt=zb+alt; L=[A(.010,zb-.02),A(.004,zb+.6*alt),A(.004,zt-.006),A(.010,zt),A(.018,zt-.006),A(.026+.0*fr,zb+alt*.45),A(.040+larg*.45*fr,zb+alt*.02-ponta*.45*fr),A(.046+larg*fr,zb-.018-ponta*fr)]
        P=np.concatenate(L,0); P=np.stack([np.stack([np.interp(np.linspace(0,7,24),np.arange(8),P[:,j,k]) for j in range(70)],1) for k in range(3)],-1); P[-10:,:,1]=np.minimum(P[-10:,:,1],np.where(P[-10:,:,1]<-.02,P[-10:,:,1],9)) 
        V,F=placa(P,.007); return malha('gola',V,F,mat,pai=s.tr)
    def botoes(s,zs,x=0.0,off=.02,r=.011,mat=None):
        Ps=[]
        for z in zs: c=s.fren(np.array(x),np.array(z),off); Ps.append(elips(c,(r,.006,r),10,16))
        V,F=junta(Ps); malha('botoes',V,F,mat or cor('botao','15161A',.3,coat=.6),pai=s.tr)
    def faixa(s,x0,x1,z0,z1,off,esp,mat,nome='faixa',n=(24,24),curva=None):
        z=np.linspace(z0,z1,n[0])[:,None]; u=np.linspace(0,1,n[1])[None,:]; a=x0(z) if callable(x0) else x0; b=x1(z) if callable(x1) else x1; x=a+(b-a)*u; o=off(u,z) if callable(off) else off
        V,F=placa(s.fren(x,z,o),esp); return malha(nome,V,F,mat,pai=s.tr)
    # roupas
    def _r_uniforme(s):
        m=tecido('polo'+s.c1,s.c1,.85); s.tronco(m); s.gola(m,.06,.26,.035,.030); s.faixa(-.022,.022,s.zt-.22,s.zt-.085,.010,.006,m,'carcela'); s.botoes([s.zt-.12,s.zt-.17],0,.016,.008,cor('botclaro','8892A8',.4)); s.manga=('curta',m)
        a=tecido('avental'+s.c2,s.c2,.9,180,.45,2.4); zc=1.20; zp=s.zt-.27
        s.faixa(lambda z:-(.115+.06*suave(zp-z,0,.35)),lambda z:(.115+.06*suave(zp-z,0,.35)),zc-.02,zp,.018,.007,a,'peito')
        z=np.linspace(.42,zc,44)[:,None]; th=np.linspace(-1.95,1.95,70)[None,:]; P=s.sup(th,np.maximum(z,.41),.020+.03*suave(1.0-z,0,.5)+.010*np.sin(th*7)*suave(1.0-z,0,.5)); V,F=placa(P,.007); malha('saia',V,F,a,pai=s.tr)
        th=np.linspace(0,2*np.pi,90,endpoint=True); P=s.sup(th,np.full(90,zc-.01),.026); V,F=tubo(P,np.full(90,.014),8,achata=(.45,1.3) if False else (1.2,.45)); malha('cinta',V,F,a,pai=s.tr)
        for sg in (-1,1):
            q=np.linspace(0,1,24); x=sg*(.105-.02*q); zz=zp-.01+(s.zt-.075-zp)*np.minimum(q*1.25,1); P=s.fren(x,zz,.020); P[:,1]=np.where(q>.8,P[:,1]+(q-.8)*.8,P[:,1]); V,F=tubo(P,np.full(24,.017),8,achata=(1.0,.35)); malha('alca',V,F,a,pai=s.tr)
        s.faixa(-.085,.085,.86,1.05,.040,.006,a,'bolso')
    def _r_camiseta(s):
        m=tecido('camiseta'+s.c1,s.c1,.92,220,.45,3.0); s.tronco(m,.004); t=np.linspace(0,2*np.pi,60); r=s.fa(s.zt)*1.22; V,F=tubo(np.stack([r*np.sin(t),-r*.98*np.cos(t)-.006,s.zt-.055-.018*np.cos(t)],-1),np.full(60,.012),10); malha('golac',V,F,m,pai=s.tr); s.manga=('curta',m)
    def _r_moletom(s):
        m=tecido('moletom'+s.c1,s.c1,.95,150,.7,2.6,.5); s.tronco(m,.022,.80,rug=.010); z=np.linspace(.78,.86,8)[:,None]; th=np.linspace(0,2*np.pi,112,endpoint=False)[None]; P=s.sup(th,z,.018+.012*np.sin((z-.78)/.08*np.pi)); malha('barra',P.reshape(-1,3),grade(8,112),m,pai=s.tr)
        t=np.linspace(0,2*np.pi,80); fr=np.cos(t); r=s.fa(s.zt)*1.30; P=np.stack([r*1.25*np.sin(t),-r*1.05*np.cos(t)+.035*(1-fr)/2,s.zt-.045-.050*(1+fr)/2+.035*(1-fr)/2],-1); V,F=tubo(P,.034+.030*(1-fr)/2,16); malha('capuz',V,F,m,pai=s.tr); V,F=elips((0,.150,s.zt-.10),(.135,.075,.115)); malha('capuz2',V,F,m,pai=s.tr)
        for sg in (-1,1):
            q=np.linspace(0,1,18); P=s.fren(sg*(.045+.012*np.sin(q*4)),s.zt-.115-.20*q,.034); V,F=tubo(P,np.full(18,.0065),8); malha('cordao',V,F,cor('cordao','F4F1EA',.8),pai=s.tr); V,F=tubo([P[-1],P[-1]-[0,0,.022]],[.008,.008],10); malha('ponta',V,F,cor('metal','C9CCD2',.25,metal=1),pai=s.tr)
        s.faixa(lambda z:-(.155-.05*suave(z,.93,1.08)),lambda z:(.155-.05*suave(z,.93,1.08)),.88,1.08,.034,.010,m,'canguru'); s.manga=('longa',m,1.28,None)
    def _r_terno(s,camisa='EDEBE6',gravata='6E1730',colete=True,paleto=True,solta=False):
        g=s.porte=='gordo'; w=tecido('camisa'+camisa,camisa,.75,300,.25,3.5,.1); s.tronco(w,0.0,rug=.003); s.gola(w,.085 if g else .07,.24,.075 if g else .055,.055 if g else .04)
        gm=tecido('grav'+gravata,gravata,.45,420,.12,4,.3); zk=s.zt-.105-(.05 if solta else 0); esc=1.25 if g else 1.0
        V,F=elips((0,0,0),(.034*esc,.024*esc,.036*esc),14,20,.75); V[:,0]*=1+V[:,2]/(.036*esc)*.28; malha('no',V+s.fren(np.array(0.),np.array(zk),.030),F,gm,pai=s.tr)
        s.faixa(lambda z:-esc*(.024+.032*suave(zk-z,.0,.42)),lambda z:esc*(.024+.032*suave(zk-z,.0,.42)),1.02,zk-.02,lambda u,z:.020+.010*np.sin(np.pi*u),.008,gm,'gravata')
        s.pal=tecido('paleto'+s.c1,s.c1,.80,320,.30,2.6,.35); zb=1.17
        if colete:
            cm=tecido('colete'+s.c1,s.c1,.72,380,.18,3,.2); vv=lambda z:.012+(.46 if g else .40)*np.clip(z-1.35,0,1)
            for sg in (-1,1): s.faixa(lambda z:sg*vv(z)*np.where(z>1.35,1,.0)+(.004*sg),lambda z:sg*s.fa(z)*np.where(z<1.38,.93,.93-.30*suave(z,1.38,1.56)),.80,s.zt-.10,.022,.008,cm,'colete')
            s.botoes(np.arange(.90,1.36,.085),0,.030,.011)
        if paleto:
            z0,z1=.60,s.zt-.055; n=60; z=np.linspace(z0,z1,n)[:,None]; ab=(.030+.10*suave(zb-z,.05,.6)+(.40 if g else .34)*np.clip(z-zb,0,1)); ab=np.minimum(ab,s.fa(z)*.62)
            a=s.fa(z)+.036; q=np.clip(ab/a,0,.99); tho=np.arcsin(np.clip(q**(s.exp/2),0,1)); u=np.linspace(0,1,100)[None,:]; th=tho+(2*np.pi-2*tho)*u; of=.036+.020*suave(1.0-z,0,.35)+.004*np.sin(th*5+z*9)*suave(1.3-z,0,.5); V,F=placa(s.sup(th,z,of),.012); malha('paleto',V,F,s.pal,pai=s.tr)
            esc=1.22 if g else 1.0
            for sg in (-1,1):
                z=np.linspace(zb-.01,z1-.005,60)[:,None]; t=(z-zb)/(z1-zb); la=esc*np.interp(t,[0,.12,.40,.60,.64,.665,.72,1.0],[.004,.034,.082,.112,.112,.060,.082,.050]); u=np.linspace(0,1,14)[None,:]; x0=.030+(.40 if g else .34)*np.clip(z-zb,0,1); x=np.minimum(x0,s.fa(z)*.62)+la*u-.004; V,F=placa(s.fren(sg*x,z,.054+.010*np.sin(np.pi*np.minimum(u*1.2,1))-.006*u),.009); malha('lapela',V,F,s.pal,pai=s.tr)
                xb=.62*s.fa(1.0); s.faixa(sg*(xb-.085),sg*(xb+.085),.93,.975,.070,.010,s.pal,'bolso')
            s.botoes([zb-.06,zb-.20],.0,.064,.016)
            xb=.50*s.fa(1.44); z=np.linspace(0,1,8)[:,None]; u=np.linspace(-1,1,14)[None]; x=xb+.050*esc*u; zz=1.425+(.052*(1-np.abs(u))+.012)*z*esc; V,F=placa(s.fren(x,zz,.050),.007); malha('lenco',V,F,gm,pai=s.tr); s.faixa(xb-.058*esc,xb+.058*esc,1.405,1.428,.056,.009,s.pal,'bolsinho')
            s.manga=('longa',s.pal,1.0,w)
        else: s.manga=('longa',w,1.0,None)
    def _r_ternocinza(s): s._r_terno('F0F0EE','2C4A7C',False)
    def _r_semterno(s): s._r_terno(paleto=False,solta=True)
    def _r_guru(s):
        w=tecido('camg','F3F1EE',.85); s.tronco(w,.0); t=np.linspace(0,2*np.pi,60); r=s.fa(s.zt)*1.2; V,F=tubo(np.stack([r*np.sin(t),-r*.98*np.cos(t)-.006,s.zt-.055-.018*np.cos(t)],-1),np.full(60,.010),10); malha('golac',V,F,w,pai=s.tr)
        s.pal=tecido('pal'+s.c1,s.c1,.55,320,.30,2.6,.8); z0,z1=.66,s.zt-.055; z=np.linspace(z0,z1,60)[:,None]; ab=np.minimum(.085+.05*suave(1.5-z,0,.8),s.fa(z)*.6); a=s.fa(z)+.036; tho=np.arcsin(np.clip((ab/a)**(s.exp/2),0,1)); u=np.linspace(0,1,100)[None]; th=tho+(2*np.pi-2*tho)*u; V,F=placa(s.sup(th,z,.036+.02*suave(1-z,0,.35)),.012); malha('paleto',V,F,s.pal,pai=s.tr)
        for sg in (-1,1):
            z=np.linspace(1.02,z1-.005,60)[:,None]; t=(z-1.02)/(z1-1.02); la=np.interp(t,[0,.12,.40,.66,.70,.74,.80,1.0],[.004,.034,.070,.090,.090,.050,.070,.045]); u=np.linspace(0,1,14)[None]; ab=np.minimum(.085+.05*suave(1.5-z,0,.8),s.fa(z)*.6); V,F=placa(s.fren(sg*(ab+la*u-.004),z,.054-.004*u),.009); malha('lapela',V,F,cor('cetim',srgb('2A1238'),.35,sheen=.5),pai=s.tr)
        ou=cor('ouro','F0B63C',.22,metal=1.0); Ps=[]; n=46
        for i in range(n):
            q=i/(n-1); x=(-1+2*q)*.105; zz=s.zt-.10-.20*(1-(2*q-1)**2)**.8; c=s.fren(np.array(x),np.array(zz),.020); Ps.append(elips(c,(.0125,.0095,.0125),8,10))
        V,F=junta(Ps); malha('corrente',V,F,ou,pai=s.tr); c=s.fren(np.array(0.),np.array(s.zt-.335),.024); V,F=elips(c,(.034,.010,.034),12,24); malha('medalha',V,F,ou,pai=s.tr); s.manga=('longa',s.pal,1.0,w)
    # bracos
    def _bracos(s):
        s.maos=[]; s.bm=[]
        for k in (0,1):
            d={}; V,F=s._braco(k,s.repouso(k))
            d['pele']=s._p('antebraco',V['pele'],F['pele'],s.corpo_pele,s.tr)
            d['manga']=malha('manga',V['manga'],F['manga'],s.manga[1],pai=s.tr)
            if 'punho' in V: d['punho']=malha('punho',V['punho'],F['punho'],s.manga[3],pai=s.tr)
            s.bm.append(d); s.maos.append({})
    def repouso(s,k): sg=(-1,1)[k]; p=s.p; return dict(w=(sg*(p['ob']+.10),-.06,p['zo']-.63),d=(sg*.05,-.12,-1),p=(-sg*1,-.15,0),pose='relaxa',polo=(sg*.5,1,-.3))
    def _braco(s,k,q):
        p=s.p; sg=(-1,1)[k]; S=np.array([sg*p['ob'],0.0,p['zo']-.01]); W=np.array(q['w'],float); L1,L2=p['br']; D=W-S; dist=np.linalg.norm(D); mx=(L1+L2)*.995
        if dist>mx: W=S+D/dist*mx; D=W-S; dist=mx
        dist=max(dist,abs(L1-L2)+.05); n=D/dist; a=(L1**2-L2**2+dist**2)/(2*dist); h=np.sqrt(max(L1**2-a*a,1e-6)); pl=np.array(q.get('polo',(sg*.6,.6,-1)),float); pl=pl-n*(pl@n); pl=nrm(pl); E=S+n*a+pl*h; q['_W']=W
        S0=np.array([sg*(p['ob']-.09),0.0,p['zo']+(.005 if s.porte=='gordo' else .02)]); Q=np.array([S0,S,E,W]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]); t=np.linspace(0,L[-1],64); P=np.stack([np.interp(t,L,Q[:,j]) for j in range(3)],-1); P=gaussian_filter1d(P,2.6,axis=0,mode='nearest'); P[-3:]=np.stack([np.interp(t[-3:],L,Q[:,j]) for j in range(3)],-1); u=t/L[-1]
        r=np.interp(u,[0,.18,.55,.72,1],[p['rb'][0]*1.05,p['rb'][0],p['rb'][1],p['rb'][1]*1.02,p['rb'][3]]); V={};F={}; ref=(0,-1,.02)
        V['pele'],F['pele']=tubo(P[14:],r[14:],22,ref=ref); m=s.manga; n=64
        if m[0]=='curta':
            f=30; rr=r[:f]+np.interp(u[:f],[0,.12,.22,.47],[.030,.036,.034,.040]); Pm=np.concatenate([P[:f],P[f-1:f],P[f-2:f-1]]); rr=np.concatenate([rr,[rr[-1]-.010],[rr[-1]-.014]]); V['manga'],F['manga']=tubo(Pm,rr,26,tampa=False,ref=ref)
        else:
            f=61 if m[2]<1.1 else 60; g=.030*m[2]*(1.15 if s.porte=='gordo' else 1); rr=r[:f]+np.interp(u[:f],[0,.10,.25,.55,.85,1],[g*.9,g*1.25,g*1.1,g,g*.72,g*.62]); dob=np.sin(u[:f]*70)*np.exp(-((u[:f]-.58)/.12)**2)*.004+np.sin(u[:f]*95)*np.exp(-((u[:f]-.93)/.07)**2)*.003*m[2]; rr=rr+dob
            if m[2]>1.1: rr[-6:]=rr[-6:]*np.array([1.0,.93,.84,.86,.88,.84])
            Pm=np.concatenate([P[:f],P[f-1:f],P[f-2:f-1]]); rr=np.concatenate([rr,[rr[-1]-.008],[rr[-1]-.012]]); V['manga'],F['manga']=tubo(Pm,rr,28,tampa=False,ref=ref)
            if m[3]: a=P[-1]; d=nrm(P[-1]-P[-4]); Pp=np.array([a-d*.05,a-d*.0,a+d*.012,a+d*.012]); b=rr[-3]-.006; V['punho'],F['punho']=tubo(Pp,[b,b,b-.001,b-.012],26,tampa=False,ref=ref)
        s._E=E; return V,F
    def braco(s,k,q):
        q={**s.repouso(k),**q}; V,F=s._braco(k,q); d=s.bm[k]
        for n in V: move(d[n],V[n])
        po=q['pose']
        for n,o in s.maos[k].items(): o.hide_render=n!=po
        if po not in s.maos[k]:
            Vm,Fm=mao(po); Vm=Vm*s.p['mao']; Fq=Fm
            if k==1: Vm=Vm*np.array([-1,1,1]); Fq=Fm[:,::-1]
            s.maos[k][po]=s._p('mao',Vm,Fq,s.corpo_pele,s.tr)
        o=s.maos[k][po]; z=nrm(q['d']); y=-np.array(q['p'],float); y=nrm(y-z*(y@z)); x=np.cross(y,z); s.mm=getattr(s,'mm',{}); s.mm[k]=Matrix(((x[0],y[0],z[0],q['_W'][0]),(x[1],y[1],z[1],q['_W'][1]),(x[2],y[2],z[2],q['_W'][2]),(0,0,0,1))); o.matrix_local=s.mm[k]; return o
    def _pernas(s):
        c={'terno':s.c1,'ternocinza':s.c1,'semterno':'1B1C20','guru':'F0EDE6'}.get(s.roupa,'2B3A55'); m=tecido('calca'+c,c,.85,240,.5,2.2); g=s.porte=='gordo'; s.pm=[]; x=.17 if g else .10; r=(.175,.125,.105) if g else (.105,.078,.066)
        so=cor('sapato'+s.roupa,'17120F' if 'terno' in s.roupa else 'E9E6E0',.25 if 'terno' in s.roupa else .6,coat=.5 if 'terno' in s.roupa else 0); sl=cor('sola','F1EFEA' if 'terno' not in s.roupa else '0B0B0B',.6)
        for k in (0,1):
            V,F=s._perna(k,(0,0,0)); o=malha('perna',V,F,m,pai=s.raiz); e=vazio('pe',s.raiz)
            v,q=elips((0,-.085,.050),(.066 if not g else .076,.165,.062),20,28,.85); v[:,2]=np.where(v[:,1]<-.12,v[:,2]*(1-.35*suave(-v[:,1],.12,.25)),v[:,2]); malha('sapato',v,q,so,pai=e); v,q=caixa((0,-.085,.010),(.128 if not g else .146,.32,.024),.011); v[:,0]*=1-.25*suave(-v[:,1],.12,.27); malha('sola',v,q,sl,pai=e); s.pm.append((o,e))
        V,F=elips((0,0,.90),(s.fa(.9)*.97,s.fb(.9)*.95,.14)); malha('bacia',V,F,m,pai=s.raiz); s.xp=x; s.rp=r
        for k in (0,1): s.perna(k)
    def _perna(s,k,pe,qd=(0,0,0),jo=None):
        g=s.porte=='gordo'; x=.17 if g else .10; r=(.175,.125,.105) if g else (.105,.078,.066); sg=(-1,1)[k]; H=np.array([sg*x,0,.90])+qd; A=np.array([sg*x*1.05,0.02,.085])+pe; D=A-H; d=min(np.linalg.norm(D),.835); L=.425; n=nrm(D); h=np.sqrt(max(L*L-d*d/4,1e-6)); pl=np.array(jo or (sg*.12,-1,0.),float); pl=nrm(pl-n*(pl@n)); K=H+n*d/2+pl*h; A=H+n*d
        Q=np.array([H+[0,0,.05],K,A-n*.02]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]); t=np.linspace(0,L[-1],40); P=np.stack([np.interp(t,L,Q[:,j]) for j in range(3)],-1); P=gaussian_filter1d(P,2.2,axis=0,mode='nearest'); u=t/L[-1]; rr=np.interp(u,[0,.5,1],r)+.004*np.sin(u*60)*np.exp(-((u-.95)/.1)**2)+.003*np.sin(u*45)*np.exp(-((u-.5)/.1)**2); s._pe=A; return tubo(P,rr,26,ref=(0,-1,.01))
    def perna(s,k,pe=(0,0,0),qd=(0,0,0),giro=None,jo=None):
        V,F=s._perna(k,np.array(pe,float),np.array(qd,float),jo); o,e=s.pm[k]; move(o,V); e.location=s._pe-np.array([0,.02,.085]); sg=(-1,1)[k]; e.rotation_euler=giro or (0,0,sg*.18)
    # etiqueta de neon
    def etiqueta(s,txt,cor_='FF9A2E',coroa=False,tam=.150,moldura=None):
        c=s.cab
        if s.etq:
            for o in list(s.etq.children): bpy.data.objects.remove(o)
            bpy.data.objects.remove(s.etq)
        s.etq=e=vazio('etiqueta',c.raiz); z0=c.f['zl']-(.030 if s.fr=='melancia' and not coroa else 0); afa=.066 if s.fr=='melancia' and not coroa else .046; mold=moldura if moldura is not None else not coroa
        cu=bpy.data.curves.new('txt','FONT'); cu.body=txt; cu.size=tam; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.extrude=.006; cu.bevel_depth=.0022; cu.bevel_resolution=1; cu.font=bpy.data.fonts.load(FONTE,check_existing=True); cu.resolution_u=6
        o=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); dg.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
        V=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); V[:,0]*=.80; la=np.ptp(V[:,0])/2; al=tam*.38
        rr=float(c.rho(z0)); esc=min(1.0,rr*1.55/(la+.07)); incl=np.interp(z0,c.tz,c.dr)
        def curva(P,of):
            u,v,w=P[:,0]*esc,P[:,1]*esc,P[:,2]; z=z0+v; R=c.rho(np.minimum(z,c.tz[-1]-.09))*.5+rr*.5+of+w; a=u/(rr+.03); return c.dobra(np.stack([R*np.sin(a),-R*np.cos(a),z],-1))
        me.vertices.foreach_set('co',curva(V,afa).astype('f4').ravel()); me.update()
        cl=np.array(srgb(cor_)[:3]); m1=luz_emite('neon_t'+cor_,tuple(cl*.45+.55)+(1,),2.6); m2=luz_emite('neon_m'+cor_,tuple(cl)+(1,),7.0)
        me.materials.clear(); me.materials.append(m1 if not coroa else luz_emite('neon_c'+cor_,tuple(cl*.75+.25)+(1,),3.6)); ob=bpy.data.objects.new('letras',me); bpy.context.scene.collection.objects.link(ob); ob.parent=e
        if mold:
            w,h=la+.055,al+.034; t=np.linspace(0,2*np.pi,120); r=h; q=np.stack([np.sign(np.cos(t))*(w-r)*(np.abs(np.cos(t))>1e-9)+r*np.cos(t),r*np.sin(t),0*t],-1); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]); tt=np.linspace(0,L[-1],160); q=np.stack([np.interp(tt,L,q[:,j]) for j in range(3)],-1); V,F=tubo(curva(q,afa),np.full(160,.0085),10,ref=(0,-1,0)); malha('moldura',V,F,m2,pai=e)
            u=np.linspace(-1,1,40)[None]; v=np.linspace(-1,1,10)[:,None]; q=np.stack([u*w*.97+0*v,v*h*.9+0*u,np.zeros((10,40))],-1).reshape(-1,3); M=Mat('vidro'+cor_); mv=M.pbr(tuple(cl*.10)+(1,),.15,alpha=.55); malha('fundo',curva(q,afa-.012),grade(10,40,False),mv,pai=e)
        if coroa:
            k=.085; pts=np.array([[-1,-.55],[-1.15,.35],[-.55,-.02],[0,.72],[.55,-.02],[1.15,.35],[1,-.55],[-1,-.55]])*k*np.array([1,.8]); L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]); tt=np.linspace(0,L[-1],150); q=np.stack([np.interp(tt,L,pts[:,0]),np.interp(tt,L,pts[:,1])+al+.075,0*tt],-1); V,F=tubo(curva(q,afa),np.full(150,.0062),8); malha('coroa',V,F,m2,pai=e)
            Ps=[elips(curva(np.array([[x*k,y*k*.8+al+.075,0]]),afa)[0],(.013,.013,.013),8,12) for x,y in ((-1.15,.42),(0,.80),(1.15,.42))]; V,F=junta(Ps); malha('coroa2',V,F,m2,pai=e)
        return e
    # pose geral
    def pose(s,e,fase=0.0):
        s.cab.pose(e.get('rosto',{}),fase); t=e.get('t',0.0); i=s.idle; g=e.get('cab',(0,0,0)); vivo=e.get('vivo',1.0)
        gx=.012*np.sin(t*1.7+i[0])*vivo; gz=.016*np.sin(t*1.1+i[1])*vivo; gy=.012*np.sin(t*1.35+i[2])*vivo
        s.pesc.rotation_euler=(-(g[0])+gx,g[2]+gy,g[1]+gz); s.quadril.rotation_euler=(e.get('tronco',(0,0,0))[0]*-1+0.0,e.get('tronco',(0,0,0))[1],e.get('tronco',(0,0,0))[2]); q=np.array(e.get('quadril',(0,0,0)),float); s.quadril.location=(q[0],q[1],.92+q[2]); b=1+.007*np.sin(t*2.3+i[3])*vivo; s.tr.scale=(1,b*1.0,1)
        s.raiz.location=e.get('pos',s.raiz.location); s.raiz.rotation_euler=(0,0,e.get('giro',s.raiz.rotation_euler[2]))
        r=[s.braco(k,e.get(('bd','be')[k],{})) for k in (0,1)]
        if 'pd' in e or 'pe' in e or q.any():
            for k,n in enumerate(('pd','pe')): d=e.get(n,{}); s.perna(k,d.get('pe',(0,0,0)),q,d.get('giro'),d.get('jo'))
        return r
def oculos(b,escuro=True,mat=None):
    c=b.cab; f=c.f; e=vazio('oculos',c.raiz); m=mat or cor('armacao','101014',.2,coat=.8); 
    for sg in (-1,1):
        t=np.linspace(0,2*np.pi,60); R=f['re']*(1.28 if escuro else 1.18); x=sg*(f['ex']+.004)+R*np.sign(np.cos(t))*np.abs(np.cos(t))**.8*1.06; z=f['ze']-.006+R*.86*np.sign(np.sin(t))*np.abs(np.sin(t))**.85; y=np.full(60,c.yf(0,f['ze'])-.060)+.35*(np.abs(x)-.02)**2*2.0
        P=c.dobra(np.stack([x,y,z],-1)); V,F=tubo(P,np.full(60,.0095 if escuro else .0065),10); malha('aro',V,F,m,pai=e)
        if escuro:
            q=np.linspace(0,1,8)[:,None]; C=P.mean(0); G=C+(P[None]-C)*q[...,None]; G[...,1]-=.018*(1-q**2); malha('lente',G.reshape(-1,3),grade(8,60),cor('lente','0A0A10',.04,coat=1.0,spec=.8),pai=e)
        s0=P[np.argmax(P[:,0]*sg)]; rz=float(c.rho(f['ze']))+.010; al=np.linspace(np.arctan2(abs(s0[0]),-s0[1]+c.curva*f['ze']**2),1.75,14); V,F=tubo(c.dobra(np.stack([sg*rz*np.sin(al),-rz*np.cos(al),np.full(14,s0[2])],-1)),np.full(14,.008),8); malha('haste',V,F,m,pai=e)
    x=np.linspace(-1,1,12)*.055; P=c.dobra(np.stack([x,np.full(12,c.yf(0,f['ze'])-.058),f['ze']+.028+.012*np.cos(x*28)],-1)); V,F=tubo(P,np.full(12,.0085 if escuro else .006),8); malha('ponte',V,F,m,pai=e); return e
def iphone(pai=None,tela=None,corpo='B9A48C',esc=1.0):
    # celular: x largura, z altura, tela em -Y, cameras em +Y
    e=vazio('iphone',pai); W,H,E=.150*esc,.312*esc,.0175*esc; q=lambda V:V
    def rr(w,h,r,y,n=10):
        a=np.linspace(0,np.pi/2,n); c=[(1,1),(-1,1),(-1,-1),(1,-1)]; P=[]
        for k,(sx,sz) in enumerate(c): b=a+k*np.pi/2; P.append(np.stack([sx*(w/2-r)+r*np.cos(b),np.full(n,y),sz*(h/2-r)+r*np.sin(b)],-1))
        return np.concatenate(P)
    r=.026*esc; L=[rr(W-.008,H-.008,r-.004,-E/2),rr(W-.002,H-.002,r-.001,-E/2+.0018),rr(W,H,r,-E/2+.005),rr(W,H,r,E/2-.005),rr(W-.002,H-.002,r-.001,E/2-.0018),rr(W-.008,H-.008,r-.004,E/2)]
    c0=lambda P:np.repeat(P.mean(0)[None],len(P),0); me=cor('titanio'+corpo,corpo,.28,metal=1.0); malha('corpo',np.concatenate(L),grade(6,40),me,pai=e)
    A=rr(W-.008,H-.008,r-.004,E/2+.0002); malha('costas',np.concatenate([A,c0(A)]),grade(2,40),cor('costas'+corpo,corpo,.32,coat=.5,metal=.25),pai=e)
    A=rr(W-.006,H-.006,r-.003,-E/2-.0002); malha('vidro',np.concatenate([A,c0(A)]),grade(2,40),cor('vidrop','050507',.05,coat=1.0),pai=e)
    if tela:
        w,h=W-.018,H-.018; M=Mat('tela'); im=bpy.data.images.load(tela) if isinstance(tela,str) else tela; tx=M.n('TexImage'); tx.image=im; uv=M.n('Attribute',attribute_name='uvt').outputs['Vector']; M.t.links.new(uv,tx.inputs[0]); em=M.n('Emission',{'Color':tx.outputs[0],'Strength':1.5}); M.t.links.new(em.outputs[0],M.o.inputs[0]); A=rr(w,h,r-.008,-E/2-.0008); V=np.concatenate([A,c0(A)]); malha('tela',V,grade(2,40),M.m,{'uvt':np.stack([V[:,0]/w+.5,V[:,2]/h+.5,0*V[:,0]],-1)},pai=e)
        V,F=caixa((0,-E/2-.0012,H/2-.022*esc),(.040*esc,.001,.011*esc),.0005); malha('ilha',V,F,cor('preto','010101',.3),pai=e)
    # modulo das cameras
    cx,cz=W/2-.042*esc,H/2-.044*esc; V,F=caixa((-cx+.0+(0),E/2+.004,cz),(.072*esc,.010,.074*esc),.0045,4); malha('modulo',V,F,cor('modulo'+corpo,corpo,.25,coat=.6,metal=.4),pai=e); lp=cor('lentep','030306',.03,coat=1.0,spec=1.0); an=cor('anel','6C6660',.25,metal=1.0)
    for dx,dz in ((-.017,.017),(-.017,-.017),(.018,.0)):
        p=np.array([-cx+dx*esc,E/2+.009,cz+dz*esc]); V,F=tubo([p,p+[0,.006,0],p+[0,.0065,0]],[.0150*esc,.0150*esc,.0135*esc],28,ref=(1,0,0)); malha('anel',V,F,an,pai=e); V,F=tubo([p+[0,.0060,0],p+[0,.0070,0]],[.0128*esc,.0128*esc],28,ref=(1,0,0)); malha('lente',V,F,lp,pai=e); V,F=tubo([p+[0,.0071,0],p+[0,.0073,0]],[.0055*esc]*2,18,ref=(1,0,0)); malha('iris',V,F,cor('irisl','1A2340',.1,coat=1),pai=e)
    p=np.array([-cx+.020*esc,E/2+.0092,cz+.024*esc]); V,F=tubo([p,p+[0,.001,0]],[.0055*esc]*2,16,ref=(1,0,0)); malha('flash',V,F,cor('flash','F5EFD8',.3),pai=e)
    for z,h in ((.05,.03),(.005,.03)): V,F=caixa((W/2+.0008,0,z*esc),(.003,.006,h*esc),.001); malha('bot',V,F,me,pai=e)
    return e
def macbook(pai=None,tela=None,abre=1.92,corpo='B6B9BE'):
    e=vazio('macbook',pai); al=cor('aluminio'+corpo,corpo,.30,metal=1.0); V,F=caixa((0,0,.010),(.56,.39,.018),.008,4); malha('base',V,F,al,pai=e); V,F=caixa((0,.035,.0195),(.50,.20,.002),.0008); malha('teclas',V,F,cor('tecl','101114',.6),pai=e); Ps=[caixa((-.225+.0375*i,.115-.037*j,.0215),(.031,.030,.003),.001,1) for i in range(13) for j in range(5)]; V,F=junta(Ps); malha('tec',V,F,cor('tec','1C1D21',.5),pai=e); V,F=caixa((0,-.125,.0192),(.19,.105,.0014),.0005); malha('pad',V,F,cor('pad'+corpo,corpo,.22,metal=1),pai=e)
    t=vazio('tampa',e,(0,.190,.020)); t.rotation_euler=(-(abre-np.pi/2),0,0); V,F=caixa((0,0.004,.185),(.56,.012,.37),.005,4); malha('tampa',V,F,al,pai=t); V,F=caixa((0,-.0030,.187),(.545,.001,.352),.0004); malha('borda',V,F,cor('preto','010101',.3),pai=t)
    if tela:
        M=Mat('telam'); tx=M.n('TexImage'); tx.image=bpy.data.images.load(tela); uv=M.n('Attribute',attribute_name='uvt').outputs['Vector']; M.t.links.new(uv,tx.inputs[0]); em=M.n('Emission',{'Color':tx.outputs[0],'Strength':1.6}); M.t.links.new(em.outputs[0],M.o.inputs[0]); V=np.array([[-.265,-.0042,.020],[.265,-.0042,.020],[.265,-.0042,.355],[-.265,-.0042,.355]]); malha('telam',V,[[0,1,2,3]],M.m,{'uvt':[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]},pai=t)
    s=np.linspace(0,2*np.pi,40); r=.030*(1-.10*np.cos(s)**2+.12*np.abs(np.sin(s))); A=np.stack([r*np.sin(s),np.full(40,.0108),.19+r*np.cos(s)*1.05-.012*np.exp(-(s-0)**2/.05)-.012*np.exp(-(s-2*np.pi)**2/.05)],-1); return e
