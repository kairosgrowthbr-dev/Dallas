# parte2.py: "A fofoca"
from roda import *
POR=dict(raios=(.42,(1.0,.62,.30),.55,.62),poeira=60,pulsa=.012,fundo=.50,limiar=1.0,brilho=.45,sat=1.10)
EST=dict(poeira=26,poeirac=(.75,.62,1.0),poeiraf=.5,pulsa=.035,limiar=1.25,brilho=.5)
ESC=dict(raios=(.60,(1.0,.60,.28),.70,.25),poeira=60,pulsa=.01)
NOI=dict(poeira=22,poeirac=(.5,.65,1.0),poeiraf=.45,treme=.10,exp=1.25)
CHU=dict(chuva=1.0,exp=1.15,poeira=0,brilho=.6)
def magno(v='R$ 31M',roupa='terno',coroa=True,c='FF9A2E'): return Boneco('melancia',roupa,'gordo','1C1D22',label=(v,c,coroa))
def beto(v='R$ 80K',c='E6DCC8',roupa='moletom'): return Boneco('abacate',roupa,'magro',c,label=(v,'3CF27A'))
def mo(v='R$ 3K',roupa='uniforme',c='26355C'): return Boneco('morango',roupa,'menina',c,cilios=True,label=(v,'EAF2FF'))
def mamao(v='R$ 5K'): return Boneco('mamao','uniforme','magro',label=(v,'EAF2FF'))
def fone(b,k,tela=None,esc=1.08,**kw):
    b.braco(k,G(b,'cel',k)); ip=iphone(b.maos[k]['segura'],tela,**kw); ip.location=((.006 if k==0 else -.006),-.042,.150); ip.scale=(esc,)*3; return ip
def ata(b,t,emo,fal=(),cab=None,bd=((0,'baixo'),),be=((0,'baixo'),),tr=None,olhar=None,grito=1.0,ri=None,chora=None,sem=0,pos=(0,0,0),giro=0,**k):
    e=rosto(t,emo,fal,olhar,grito,sem=sem,ri=ri,chora=chora); en=e.pop('_en'); d=dict(rosto=e,cab=cabeca(t,cab,en,ri,chora,sem),tronco=tronco(t,tr,ri,chora,en),bd=braco(t,b,0,bd,en,sem),be=braco(t,b,1,be,en,sem),t=t+sem*1.7,pos=pos,giro=giro); d.update(k); b.pose(d,t*.55); return en
CENAS={}
def cena(n,s):
    def f(g): g.dur=s; CENAS[n]=g; return g
    return f
@cena('p2_01',4.8)
def _():
    S=caixa_mercado(); a,b=mo(),mamao()
    def an(t):
        ata(a,t,[(0,'fofoca'),(3.2,'feliz')],[('o1',.15)],[(0,(.02,.62,.10)),(1.3,(.10,.55,.16)),(3.2,(-.06,.40,.05))],bd=[(0,'mesa')],be=[(0,'boca'),(3.25,'abre',.3)],tr=[(0,(0,.10,.15))],olhar=[(0,(.75,.05)),(1.2,(.9,.1)),(3.4,(.5,0))],sem=1,pos=(-.60,0,0),giro=.35)
        ata(b,t,[(0,'calmo'),(1.5,'desconfiado'),(3.35,'chocado',.16)],[],[(0,(.02,-.50,-.06)),(1.4,(.06,-.62,-.14)),(3.35,(-.14,-.36,.02),.18)],bd=[(0,'mesa'),(3.4,'sobe',.25)],be=[(0,'mesa'),(3.45,'sobe',.25)],olhar=[(0,(-.7,-.05)),(3.4,(-.4,.1))],sem=2,pos=(.60,.10,-.10),giro=-.30)
    return dict(set=S,dur=4.8,cam=((.0,-5.35,2.0),(0,0,1.90),52),pers=[a,b],anim=an,fx=POR)
@cena('p2_02',4.3)
def _():
    S=caixa_mercado(vazia=.12); b=mamao()
    def an(t): ata(b,t,[(0,'chocado'),(1.25,'preocupado'),(3.4,'triste')],[('a1',.12)],[(0,(-.10,-.20,0)),(1.25,(.02,-.10,.06)),(1.9,(.04,.42,.05)),(3.0,(.06,-.12,-.08))],bd=[(0,'cabeca'),(1.2,'baixo')],be=[(0,'cabeca'),(1.25,'abre'),(3.3,'mesa')],olhar=[(0,(-.1,.05)),(1.8,(.8,0)),(2.9,(-.2,-.1))],grito=lambda t:1.35 if t<1.3 else 1.0,sem=3,pos=(0,0,-.10))
    return dict(set=S,dur=4.3,cam=((-.35,-3.7,2.02),(.02,0,1.92),56),pers=[b],anim=an,fx=POR)
@cena('p2_03',4.4)
def _():
    S=mercado(vazia=.35,placas=False); m=magno('R$ 31M')
    def an(t): ata(m,t,[(0,'desconfiado'),(1.0,'preocupado'),(1.75,'furioso',.18)],[('m1',1.95)],[(0,(0,-.70,0)),(.75,(0,.75,.03)),(1.65,(-.10,0,0),.22),(3.6,(.06,0,-.05))],bd=[(0,'cintura'),(1.75,'abre',.24),(3.6,'cintura')],be=[(0,'cintura'),(1.70,'abre',.24),(3.65,'cintura')],olhar=[(0,(-.8,0)),(.7,(.9,0)),(1.7,(0,0))],grito=1.35,tr=[(0,(0,0,-.12)),(.75,(0,0,.14)),(1.7,(.04,0,0))],sem=4)
    return dict(set=S,dur=4.4,cam=((.0,-5.2,1.50),(0,0,1.66),48),pers=[m],anim=an,fx=POR,chao=lambda t:[(-.18,-.02,.26,.62),(.18,-.02,.26,.62),(0,0,.62,.30)])
def tripe(S,x=.95,y=-.55,giro=-1.05,tela=None):
    e,o=anel_luz((x,y,1.98),(0,0,giro),.30); ip=iphone(e,tela,esc=1.25); ip.rotation_euler=(0,0,math.pi); ip.location=(0,-.01,0); o+=[c for c in ip.children_recursive]; q=[]
    for k in range(3): a=k*2.094+.5; V,F=tubo([[x,y+.02,.95],[x+.42*np.cos(a),y+.42*np.sin(a),.02]],[.014,.012],10); q.append(malha('tri',V,F,cor('grafite','26262A',.45,coat=.3)))
    return o+q
@cena('p2_04',3.9)
def _():
    S=estudio(); b=beto('R$ 80K'); T=tripe(S,.88,-.72,-.72); S['frente']+=T; S['luz'].append(area((.70,-1.0,2.0),(-.3,0,2.0),.5,26,(1,.95,.86)))
    def an(t): ata(b,t,[(0,'confiante'),(.35,'feliz')],[('b1',.45)],[(0,(.02,.42,.0)),(1.6,(-.06,.52,-.08)),(2.6,(.04,.40,.10))],bd=[(0,'baixo'),(.35,'abre',.25),(1.75,'punho',.25),(2.9,'joia',.25)],be=[(0,'baixo'),(.4,'abre',.25),(1.8,'cintura')],olhar=[(0,(.45,0))],grito=1.15,tr=[(0,(0,0,.18)),(1.7,(.05,.03,.22)),(2.8,(0,-.03,.15))],sem=5,pos=(-.36,0,0),giro=.12)
    return dict(set=S,dur=3.9,cam=((.10,-4.4,2.0),(.10,0,1.88),52),pers=[b],anim=an,fx=EST)
@cena('p2_06',2.1)
def _():
    S=estudio(); b=beto('R$ 80K')
    def an(t): ata(b,t,'rindo',[],[(0,(-.05,.12,0)),(1.0,(-.12,-.10,.08))],bd=[(0,'aponta')],be=[(0,'peito')],ri=(-.3,9),sem=6)
    return dict(set=S,dur=2.1,cam=((.25,-3.1,2.12),(0,0,2.10),70),pers=[b],anim=an,fx=EST)
@cena('p2_07',2.1)
def _():
    S=escritorio(mesa=False); b=magno('R$ 28M')
    def an(t): ata(b,t,'chorando',[],[(0,(.10,-.10,.04)),(1.0,(.16,.06,-.05))],bd=[(0,'rosto')],be=[(0,'baixo')],chora=(-.3,9),sem=7)
    return dict(set=S,dur=2.1,cam=((-.2,-3.3,2.12),(0,0,2.12),70),pers=[b],anim=an,fx=ESC)
@cena('p2_08',4.4)
def _():
    S=escritorio(); b=magno('R$ 25M'); S['luz'].append(area((0,-.75,1.25),(0,0,1.9),.45,16,(.62,.80,1)))
    def an(t): ata(b,t,[(0,'desconfiado'),(.95,'chocado',.15),(1.65,'furioso',.2)],[('m2',1.75)],[(0,(.22,.05,0)),(.95,(.02,0,0),.15),(1.7,(.10,0,0)),(3.2,(-.08,0,.05)),(3.9,(.10,-.08,0))],bd=[(0,'mesa'),(1.75,'punho',.2),(2.2,'mesa',.12),(3.0,'aponta',.22)],be=[(0,'mesa'),(1.75,'punho',.2),(2.2,'mesa',.12)],olhar=[(0,(0,-.65)),(1.0,(0,-.45)),(1.9,(0,0)),(3.0,(0,-.5))],grito=1.3,tr=[(0,(.10,0,0)),(1.0,(-.04,0,0),.18),(1.8,(.10,0,0))],sem=8,pos=(0,.05,-.16))
    return dict(set=S,dur=4.4,cam=((.12,-4.9,1.98),(0,0,1.70),52),pers=[b],anim=an,fx=ESC)
def pano(b,k):
    # avental dobrado pendurado na mao
    b.braco(k,{**G(b,'frente',k),'pose':'segura'}); u=np.linspace(0,1,26)[:,None]; v=np.linspace(-1,1,20)[None]; P=np.stack([v*(.13+.05*u)+.02*np.sin(u*7),.03+.030*np.sin(v*7+u*3)*u,-.40*u+.02*np.cos(v*5)*u],-1); V,F=placa(P,.010); e=vazio('pano',b.tr); malha('pano',V,F,tecido('avental232A3D','232A3D',.9,180,.45,2.4),pai=e); return e
@cena('p2_09',4.6)
def _():
    S=mercado(vazia=.45); a,m=mo('R$ 3K','camiseta','C94A5E'),magno('R$ 18M'); pn=pano(a,1)
    def an(t):
        g=dict(base='frente',pose='segura',d=(-.2,-.35,-.9),p=(-.2,-1,.2)); q=[(0,'baixo'),(.25,{**g,'w':(.42,-.42,1.42)},.35)]
        ata(a,t,[(0,'bravo'),(.2,'confiante'),(2.3,'feliz')],[('o2',.35)],[(0,(0,.62,0)),(.3,(-.12,.60,-.06)),(2.2,(-.06,.45,.10)),(3.7,(-.10,.62,0))],bd=[(0,'cintura')],be=q,olhar=[(0,(.6,.15))],sem=9,pos=(-.66,0,0),giro=.42,tr=[(0,(0,0,.1))]); w=a.br and None; E=a.maos[1]; W=a._w1 if hasattr(a,'_w1') else None
        o=a.mm[1].translation; pn.location=(o[0]-.02,o[1]-.05,o[2]-.10); pn.rotation_euler=(.05*np.sin(t*3),.10*np.sin(t*2.2),.4)
        ata(m,t,[(0,'desconfiado'),(1.35,'chocado',.15),(3.4,'triste')],[],[(0,(.06,-.55,0)),(1.35,(-.12,-.48,.04),.18),(3.4,(.16,-.50,-.08))],bd=[(0,'cintura'),(1.4,'cabeca',.3),(3.5,'baixo')],be=[(0,'cintura'),(1.45,'abre',.3),(3.5,'baixo')],olhar=[(0,(-.75,-.2)),(1.4,(-.6,-.1))],sem=10,pos=(.62,.05,0),giro=-.34)
    return dict(set=S,dur=4.6,cam=((-.02,-5.9,1.95),(-.02,0,1.84),52),pers=[a,m],anim=an,fx=POR)
@cena('p2_10',2.8)
def _():
    S=estudio(); a,b=mo('R$ 9K','moletom','F2B8C6'),beto('R$ 120K')
    def an(t):
        z=lambda t:.07*abs(np.sin(t*6.2)); f=[(0,'abre'),(.35,'festa',.22)]
        ata(a,t,'rindo',[],[(0,(-.05,.40,.0)),(1.4,(-.10,.25,.08))],bd=f,be=f,ri=(0,9),sem=11,pos=(-.60,0,z(t)),giro=.25); ata(b,t,'rindo',[],[(0,(-.05,-.40,.0)),(1.4,(-.12,-.25,-.08))],bd=f,be=f,ri=(0,9),sem=12,pos=(.60,.05,z(t+.2)),giro=-.25)
    return dict(set=S,dur=2.8,cam=((0,-5.9,1.98),(0,0,1.92),52),pers=[a,b],anim=an,fx=EST)
@cena('p2_11',4.0)
def _():
    S=mercado(vazia=.8,noite=True,placas=False); m=magno('R$ 12M','semterno',False,'FF5A3B')
    def an(t): ata(m,t,[(0,'triste'),(2.4,'chorando',.5)],[('m3',.9)],[(0,(.22,.30,.06)),(.8,(.10,.10,.02)),(2.5,(.26,-.05,-.08))],bd=[(0,'baixo'),(2.6,'rosto',.4)],be=[(0,'baixo')],olhar=[(0,(.3,-.6)),(.9,(.0,-.1)),(2.5,(0,-.6))],chora=(2.5,9),tr=[(0,(.09,0,0))],sem=13)
    return dict(set=S,dur=4.0,cam=((.25,-4.6,1.98),(0,0,1.80),52),pers=[m],anim=an,fx=NOI)
def chuvoso(b,k):
    b.braco(k,{**G(b,'peito',k),'pose':'punho'}); return guardachuva(b.tr)
@cena('p2_12',5.4)
def _():
    S=porta(False); m=magno('R$ 900K',coroa=False,c='FF5A3B'); gc=chuvoso(m,0); m.braco(1,G(m,'aponta',1))
    def an(t):
        u=dict(base='peito',pose='punho',w=(-.42,-.50,1.50),d=(.15,-.25,1),p=(.9,-.2,.1)); tc=dict(base='aponta',w=(.62,-.36,1.52),d=(.92,.35,.02),p=(0,0,-1))
        x=-.95+.14*sv(t/2.0); ata(m,t,[(0,'triste'),(2.0,'preocupado'),(4.2,'vergonha')],[],[(0,(.24,.30,.0)),(1.3,(.02,.62,0)),(2.4,(.06,.55,.06)),(4.1,(-.02,.70,-.04))],bd=[(0,u)],be=[(0,'baixo'),(1.9,'peito',.5),(2.9,tc,.6),(3.75,'baixo',.5)],olhar=[(0,(.2,-.6)),(1.3,(.7,0)),(2.9,(.8,-.3)),(3.8,(.7,.1))],sem=14,pos=(x-.05,.10,.018*abs(np.sin(t*4.5))*(1-sv((t-1.6)/.4))),giro=.38); p=m.mm[0]@Vector((.0,-.03,.12)); gc.location=(p[0],p[1],p[2]); gc.rotation_euler=(.02,.13+.02*np.sin(t*1.7),0)
    return dict(set=S,dur=5.4,cam=((-.42,-5.6,1.72),(-.34,0,1.78),50),pers=[m],anim=an,fx=CHU,chao=lambda t:[(-.9,.1,.55,.5)])
@cena('p2_13',2.7)
def _():
    S=porta(True); m=magno('R$ 900K',coroa=False,c='FF5A3B'); gc=chuvoso(m,0); b=beto('R$ 300K')
    def an(t):
        u=dict(base='peito',pose='punho',w=(-.42,-.50,1.50),d=(.15,-.25,1),p=(.9,-.2,.1)); ata(m,t,[(0,'vergonha')],[],[(0,(.08,.60,0)),(1.5,(.18,.52,.05))],bd=[(0,u)],be=[(0,'baixo')],olhar=[(0,(.8,.15)),(1.4,(.5,-.5))],sem=14,pos=(-.90,-.05,0),giro=.38); p=m.mm[0]@Vector((.0,-.03,.12)); gc.location=(p[0],p[1],p[2]); gc.rotation_euler=(.02,.13,0)
        ata(b,t,[(0,'calmo'),(.40,'chocado',.14)],[('b2',.45)],[(0,(.05,-.30,0)),(.40,(-.16,-.52,.03),.16),(1.7,(-.04,-.60,-.06))],bd=[(0,'baixo'),(.45,'abre',.22)],be=[(0,'cintura')],olhar=[(0,(-.4,0)),(.4,(-.75,-.05))],grito=1.3,sem=15,pos=(.76,.45,.10),giro=-.42)
    return dict(set=S,dur=2.7,cam=((-.10,-5.7,1.90),(-.05,0,1.88),50),pers=[m,b],anim=an,fx=CHU)
