# cenarios.py: mercado, caixa, estudio, escritorio, porta na chuva, fachada. Cada um devolve as pecas por camada
from anima import *
R2=np.random.default_rng(21)
def cx(nome,c,t,mat,r=.01,seg=2,pai=None): V,F=caixa(c,t,min(r,min(t)/2.05),seg); return malha(nome,V,F,mat,pai=pai)
def plano(nome,P,mat,uv=True): return malha(nome,P,[[0,1,2,3]],mat,{'uvt':[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]})
def texto(txt,tam,mat,loc,rot=(math.pi/2,0,0),ext=.01,fonte=FONTE,alin='CENTER',bis=.002):
    cu=bpy.data.curves.new('txt','FONT'); cu.body=txt; cu.size=tam; cu.align_x=alin; cu.align_y='CENTER'; cu.extrude=ext; cu.bevel_depth=bis; cu.font=bpy.data.fonts.load(fonte,check_existing=True); cu.materials.append(mat)
    o=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; return o
def torno(pf,n=18):
    pf=np.array(pf,float); w=np.linspace(0,2*np.pi,n,endpoint=False); V=np.stack([pf[:,:1]*np.cos(w),pf[:,:1]*np.sin(w),pf[:,1:2]*np.ones(n)],-1); return V.reshape(-1,3),grade(len(pf),n)
PAL=['D8322E','F0A020','2E7D3C','1F5FA8','F4F1EA','E85A8A','6A3FA0','F6D13A','18A0A8','8A4B22','C9CED6','111318']
def produto(tp,h,r):
    c1,c2=[np.array(srgb(PAL[i])[:3]) for i in R2.choice(len(PAL),2,replace=False)]
    if tp=='caixa':
        w=r*R2.uniform(1.5,2.1); V,F=caixa((0,0,h/2),(w,r*1.5,h),.006,1); z=V[:,2]/h; C=np.where((z>.99)[:,None],c1*.8,c1); return V,F,C,(w,h,c2,-r*.75)
    if tp=='garrafa': V,F=torno([[0,0],[r,0],[r,.55*h],[r*.95,.62*h],[r*.42,.80*h],[r*.36,.93*h],[r*.42,.935*h],[r*.42,h],[0,h]],14); z=V[:,2]/h; C=np.where((z>.92)[:,None],c2,np.where(((z>.18)&(z<.56))[:,None],c1,c1*.45+.1)); return V,F,C,None
    if tp=='lata': V,F=torno([[0,0],[r*.94,0],[r,.03*h],[r,.97*h],[r*.94,h],[0,h]],16); z=V[:,2]/h; C=np.where(((z<.04)|(z>.96))[:,None],np.array([.5,.5,.5]),c1); return V,F,C,None
    V,F=elips((0,0,h/2),(r*1.1,r*.62,h/2),10,16,.55); C=np.broadcast_to(c1,V.shape).copy(); return V,F,C,(r*1.4,h*.8,c2,-r*.62)
def estante(x,y0,y1,lado,alt=2.55,niveis=6,prof=.55,vazia=0.0):
    # estante ao longo de y; lado = +1 produtos virados para +x, -1 para -x
    ob=[]; mt=cor('metalb','E4E2DC',.4,metal=.1); L=y1-y0; yc=(y0+y1)/2; ob.append(cx('fundoe',(x-lado*prof/2,yc,alt/2),(.03,L,alt),mt)); Vs=[];Fs=[];Cs=[];n=0
    for k in range(niveis):
        z=.12+k*(alt-.25)/(niveis-1)*.93; ob.append(cx('prat',(x,yc,z-.015),(prof,L,.03),mt,.006)); ob.append(cx('trilho',(x+lado*(prof/2+.006),yc,z-.012),(.012,L,.05),cor('trilho','D9412E' if k%2 else 'F3C230',.4),.003))
        if k==niveis-1: h1=.34
        else: h1=(alt-.25)/(niveis-1)*.93-.09
        y=y0+.08
        while y<y1-.08:
            tp=R2.choice(['caixa','garrafa','lata','saco'],p=[.40,.26,.14,.20]); h=h1*R2.uniform(.62,.98)*(.62 if tp=='lata' else 1); r=R2.uniform(.045,.070); st=R2.bit_generator.state; m=int(R2.integers(3,7)); st=R2.bit_generator.state
            for j in range(m):
                for f in range(2):
                    R2.bit_generator.state=st; V,F,C,et=produto(tp,h,r); larg=(np.ptp(V[:,0]))+.010; yy=y+larg*(j+.5)
                    if yy>y1-.05 or RNG.random()<vazia: continue
                    a=RNG.normal(0,.06); P=np.stack([-V[:,1]*np.cos(a)-V[:,0]*np.sin(a),V[:,0]*np.cos(a)-V[:,1]*np.sin(a),V[:,2]],-1); P[:,0]*=lado; P[:,1]*=1; F2=F if lado>0 else F[:,::-1]; P=P+np.array([x+lado*(prof/2-.10-f*.16),yy,z]); Vs.append(P);Fs.append(F2+n);Cs.append(C);n+=len(P)
                    if et and f==0:
                        w,hh,c2,d=et; q=np.array([[-w*.36,d-.003,hh*.35],[w*.36,d-.003,hh*.35],[w*.36,d-.003,hh*.72],[-w*.36,d-.003,hh*.72]]); P=np.stack([-q[:,1]*lado,q[:,0],q[:,2]],-1)+np.array([x+lado*(prof/2-.10),yy,z]); Vs.append(P);Fs.append(np.array([[0,1,2,3]])+n);Cs.append(np.broadcast_to(c2,(4,3)));n+=4
            y+=larg*m+R2.uniform(.01,.05)
    C=np.concatenate(Cs); C=np.concatenate([C,np.ones((len(C),1))],1)
    if 'prod' not in bpy.data.materials: M=Mat('prod'); M.pbr(M.attr('c','Color'),.32,coat=.35,coatr=.2)
    ob.append(malha('produtos',np.concatenate(Vs),np.concatenate(Fs),bpy.data.materials['prod'],{'c':C})); return ob
def piso(nome,c1,c2,esc=1.0,rug=.12,x=8,y0=-9,y1=9,rej='6A625A'):
    M=Mat(nome); g=M.n('TexCoord').outputs['Object']; b=M.n('TexBrick',{'Vector':g,'Color1':srgb(c1),'Color2':srgb(c2),'Mortar':srgb(rej),'Scale':esc,'Mortar Size':.006,'Brick Width':.6,'Row Height':.6,'Bias':0.0}); b.offset=0.0; n=M.noise(g,2.2,4); r=M.op('ADD',rug,M.op('MULTIPLY',n,.12)); m=M.pbr(M.mix(M.op('MULTIPLY',n,.35),b.outputs[0],srgb(c2)),r,normal=M.bump(b.outputs[1],.25,-.004)); return malha(nome,[[-x,y0,0],[x,y0,0],[x,y1,0],[-x,y1,0]],[[0,1,2,3]],m)
def madeira(nome,c1,c2,rug=.35,eixo=(1,8,8),coat=.3):
    if nome in bpy.data.materials: return bpy.data.materials[nome]
    M=Mat(nome); g=M.n('Mapping',{'Vector':M.n('TexCoord').outputs['Object'],'Scale':eixo}).outputs[0]; n=M.noise(g,2.0,6,.6,1.2); f=M.noise(g,14,3); c=M.ramp(M.op('ADD',M.op('MULTIPLY',n,.8),M.op('MULTIPLY',f,.2)),[(.3,srgb(c1)),(.7,srgb(c2))]); return M.pbr(c,rug,coat=coat,coatr=.15,normal=M.bump(f,.10,.004))
def ceu(nome,y,z0,z1,cores,f=2.0,larg=14,arv=None):
    # pano de fundo de ceu com luz propria
    M=Mat(nome); uv=M.attr('uvt','Vector'); X,Y,Z=M.n('SeparateXYZ',{0:uv}).outputs; n=M.noise(M.n('Mapping',{'Vector':uv,'Scale':(3,9,1)}).outputs[0],2.2,5,.55); c=M.ramp(M.op('ADD',Y,M.op('MULTIPLY',M.op('SUBTRACT',n,.5),.16)),cores)
    if arv:
        h=M.op('ADD',arv[0],M.op('MULTIPLY',M.op('SUBTRACT',M.noise(M.n('Mapping',{'Vector':uv,'Scale':(16,0,1)}).outputs[0],1.0,5,.7),.5),arv[1])); c=M.mix(M.op('LESS_THAN',Y,h),c,srgb(arv[2]))
    e=M.n('Emission',{'Color':c,'Strength':f}); M.t.links.new(e.outputs[0],M.o.inputs[0]); return plano(nome,[[-larg,y,z0],[larg,y,z0],[larg,y,z1],[-larg,y,z1]],M.m)
def mercado(vazia=0.0,noite=False,placas=True):
    f=[]; f.append(piso('pisom','CFC4B4','BDB1A0',1.0,.10)); fica=[f[-1]]
    f+=estante(-1.95,-3.2,5.2,1,vazia=vazia); f+=estante(1.95,-3.2,5.2,-1,vazia=vazia)
    te=cor('teto','C9BDAE',.9); f.append(malha('teto',[[-6,-9,4.3],[6,-9,4.3],[6,9,4.3],[-6,9,4.3]],[[3,2,1,0]],te)); fica.append(f[-1]); li=cor('perfil','8E8478',.6)
    for y in np.arange(-6,9,1.2): f.append(cx('perfil',(0,y,4.29),(12,.03,.03),li))
    for x in np.arange(-4.8,5,1.2): f.append(cx('perfil',(x,0,4.29),(.03,18,.03),li))
    lm=luz_emite('luzteto','FFF1DC',0.35 if noite else 4.0)
    for x in (-1.2,1.2):
        for y in np.arange(-4.2,8,2.4): f.append(cx('lumi',(x,y,4.27),(.24,1.15,.03),lm,.01))
    # vidro do fundo com por do sol
    f.append(ceu('ceum',9.5,-1.5,6.5,[(0,srgb('5A2E18')),(.28,srgb('E07A30')),(.42,srgb('FFC070')),(.62,srgb('FFD9A0')),(1,srgb('E8B890'))] if not noite else [(0,srgb('05070F')),(.5,srgb('0C1630')),(1,srgb('0A1024'))],1.55 if not noite else .5,14,(.34,.16,'2A1A10' if not noite else '03040A')))
    ex=cor('esquad','4A3A2E',.5)
    for x in np.arange(-5.4,5.5,1.8): f.append(cx('esq',(x,7.2,2.1),(.07,.10,4.2),ex))
    for z in (.45,2.9,4.15): f.append(cx('esq',(0,7.2,z),(12,.10,.07),ex))
    # ilha de frutas la atras e placas penduradas
    f.append(cx('ilha',(0,6.1,.42),(1.7,.9,.84),madeira('caixote','8A5A32','B07A48'))); Ps={}
    for i in range(130): c=['C63A2A','E8942E','7FA23A','E2C23A'][i%4]; Ps.setdefault(c,[]).append(elips((RNG.uniform(-.78,.78),6.1+RNG.uniform(-.4,.4),.86+RNG.uniform(0,.13)),(.065,.065,.06),8,12))
    for c,p in Ps.items(): V,F=junta(p); f.append(malha('fruta',V,F,cor('fr'+c,c,.35,coat=.4)))
    if placas:
        for y,tx,c in ((2.2,'OFERTAS','C8281E'),(5.0,'HORTIFRUTI','2E7A34')):
            f.append(cx('placa',(0,y,3.45),(1.7,.04,.42),cor('pl'+c,c,.4))); f.append(texto(tx,.24,cor('brp','FFFFFF',.5),(0,y-.03,3.45)))
            for x in (-.75,.75): f.append(cx('fio',(x,y,3.95),(.012,.012,.6),li))
    luz=[]
    if not noite: luz+=[area((-2.3,-4.6,3.6),(0,0,1.7),1.6,260,(1,.84,.66)),area((2.8,-3.8,2.4),(0,0,1.6),1.6,70,(.80,.88,1)),area((.9,4.6,3.3),(0,0,1.7),1.6,420,(1,.66,.34)),area((-1.3,3.8,3.5),(0,0,1.8),1.2,190,(1,.74,.46))]; mundo((.55,.46,.36),(.36,.27,.19),.55)
    else: luz+=[area((-2.2,-4.0,3.6),(0,0,1.7),1.2,80,(.55,.68,1)),area((1.4,3.6,3.6),(0,0,1.8),1.0,170,(.45,.62,1)),area((2.4,-3.2,1.6),(0,0,1.6),1.0,34,(1,.70,.45))]; mundo((.05,.07,.13),(.03,.03,.05),.8)
    return dict(fundo=f,fica=fica,luz=luz,frente=[])
def caixa_mercado(f0=None,**k):
    d=mercado(**k); q=[]; ino=cor('inox','A8A39A',.28,metal=1.0); pr=cor('grafite','26262A',.45,coat=.3); mb=madeira('balcao','4A3222','6E4A30')
    q.append(cx('balcao',(0,-.88,.46),(3.6,.66,.92),mb,.02)); q.append(cx('tampo',(0,-.88,.945),(3.7,.74,.05),ino,.015)); q.append(cx('esteira',(-.75,-.92,.975),(1.5,.50,.018),cor('esteira','17171A',.7),.006)); q.append(cx('leitor',(.30,-.92,.974),(.34,.34,.014),cor('vidrol','0B0E12',.06,coat=1),.004)); q.append(luzl:=cx('laser',(.30,-.92,.983),(.22,.006,.003),luz_emite('laser','FF2A1E',6),.001))
    # monitor do caixa
    q.append(cx('pedestal',(.80,-.72,1.07),(.09,.09,.22),pr,.02)); m=cx('monitor',(0,0,0),(.44,.035,.30),pr,.012); m.location=(.80,-.70,1.29); m.rotation_euler=(-.22,0,-.5); q.append(m); t=cx('costasm',(0,.028,0),(.26,.03,.18),pr,.01,pai=m); q.append(t)
    q.append(cx('gaveta',(.82,-.80,.995),(.42,.36,.06),pr,.012)); q.append(cx('maquin',(.02,-1.02,1.0),(.10,.17,.05),cor('maq','1F4FA8',.3,coat=.6),.015)); 
    Ps=[]
    for i,(x,y,tp,h,r) in enumerate(((-1.05,-.86,'caixa',.30,.07),(-.86,-.98,'garrafa',.33,.05),(-.70,-.84,'lata',.13,.045),(-1.24,-1.0,'saco',.26,.08))):
        V,F,C,e=produto(tp,h,r); Ps.append((V+np.array([x,y,.985]),F,C))
    n=0; Vv=[];Ff=[];Cc=[]
    for V,F,C in Ps: Vv.append(V);Ff.append(F+n);Cc.append(C);n+=len(V)
    C=np.concatenate(Cc); q.append(malha('compras',np.concatenate(Vv),np.concatenate(Ff),bpy.data.materials['prod'],{'c':np.concatenate([C,np.ones((len(C),1))],1)})); d['frente']=q; return d
def anel_luz(loc,rot=(0,0,0),R=.27,esc=1.0,f=14):
    e=vazio('ring',None,loc); e.rotation_euler=rot; t=np.linspace(0,2*np.pi,60); P=np.stack([R*np.cos(t),0*t,R*np.sin(t)],-1); V,F=tubo(P,np.full(60,.030),12,ref=(0,1,0),achata=(1,.6)); o=[malha('anel',V,F,luz_emite('anel','FFF3E2',f),pai=e)]; V,F=tubo(P*1.0+[0,.022,0],np.full(60,.036),12,ref=(0,1,0),achata=(1.05,.5)); pr=cor('grafite','26262A',.45,coat=.3); o.append(malha('casco',V,F,pr,pai=e)); o.append(cx('haste',(0,.02,-R-.55),(.026,.026,1.1),pr,.01,pai=e)); return e,o
def estudio():
    f=[]; f.append(piso('pisoe','2A2430','241F2A',.7,.22,rej='15121A')); fica=[f[-1]]; pa=Mat('paredee'); g=pa.n('TexCoord').outputs['Object']; pm=pa.pbr(pa.ramp(pa.noise(g,1.2,3),[(.3,srgb('2B2340')),(.7,srgb('342A4E'))]),.85,normal=pa.bump(pa.noise(g,40,3),.12,.004)); f.append(malha('parede',[[-6,2.6,0],[6,2.6,0],[6,2.6,5],[-6,2.6,5]],[[0,1,2,3]],pm)); fica.append(f[-1])
    # espuma acustica
    Ps=[]; 
    for i in range(6):
        for j in range(6):
            for k in range(4): Ps.append(caixa((-2.35+i*.36,2.55,1.55+j*.36+k*.085-.13),(.335,.09,.055),.02,1))
    V,F=junta(Ps); f.append(malha('espuma',V,F,cor('espuma','1C1826',.95)))
    # fitas de led e neon
    for x,c in ((.10,'FF3DB0'),(.24,'8A4CFF'),(.38,'32C8FF')): V,F=tubo([[x,2.52,.0],[x,2.52,4.6]],[.016,.016],8); f.append(malha('led',V,F,luz_emite('led'+c,c,9)))
    t=np.linspace(0,2*np.pi,90); q=np.stack([np.sign(np.cos(t))*np.abs(np.cos(t))**.45*.42,0*t,np.sign(np.sin(t))*np.abs(np.sin(t))**.45*.29],-1)+np.array([1.42,2.50,2.55]); V,F=tubo(q,np.full(90,.018),8,ref=(0,1,0)); f.append(malha('play1',V,F,luz_emite('neonr','FF2F4E',9))); a=np.array([[-.11,0,.15],[.17,0,0],[-.11,0,-.15],[-.11,0,.15]]); tt=np.linspace(0,3,60); q=np.stack([np.interp(tt,np.arange(4),a[:,j]) for j in range(3)],-1)+np.array([1.42,2.50,2.55]); V,F=tubo(q,np.full(60,.018),8,ref=(0,1,0)); f.append(malha('play2',V,F,luz_emite('neonb','FFF2F4',7)))
    # prateleira com objetos
    md=madeira('prate','6A4528','8E6238')
    for z in (1.25,1.80): f.append(cx('prat',(1.55,2.36,z),(1.5,.34,.045),md,.008))
    for i,c in enumerate(('D8502E','E8E2D4','2E5F8A','E8B23A','5A8A4A','222222','C93A5A')): f.append(cx('livro',(1.02+i*.062,2.36,1.27+.15),(.05,.24,.26+.03*(i%3)),cor('lv'+c,c,.6),.004))
    V,F=torno([[0,0],[.09,0],[.12,.20],[.11,.20],[.085,.03],[0,.03]],24); f.append(malha('vaso',V+[1.95,2.36,1.275],F,cor('vaso','EDE6DA',.5))); Ps=[]
    for i in range(26):
        a=i*2.4; L=.22+.10*RNG.random(); u=np.linspace(0,1,9)[:,None]; w=np.linspace(-1,1,3)[None]; d=np.array([np.cos(a),np.sin(a),0]); l=np.array([-np.sin(a),np.cos(a),0]); r=L*u*.8; z=.18+L*1.2*u-.5*L*u**2.2; P=r[...,None]*d+(w*.045*np.sin(np.pi*np.clip(u,.02,.98)))[...,None]*l+(z+0*w)[...,None]*np.array([0,0,1.]); Ps.append((P.reshape(-1,3),grade(9,3,False)))
    V,F=junta(Ps); f.append(malha('planta',V+[1.95,2.36,1.275],F,cor('planta','3E7A34',.5,sss=.1,ssss=.03)))
    tr=cor('ouro2','E8B23A',.25,metal=1); V,F=torno([[0,0],[.075,0],[.075,.03],[.02,.05],[.02,.10],[.075,.16],[.085,.25],[.08,.25],[.06,.17],[0,.14]],24); f.append(malha('trofeu',V+[1.25,2.36,1.825],F,tr)); f.append(cx('cam',(1.68,2.34,1.90),(.17,.10,.12),cor('camp','141416',.4,coat=.4),.015)); V,F=tubo([[1.68,2.28,1.90],[1.68,2.17,1.90]],[.045,.045],20,ref=(1,0,0)); f.append(malha('camlente',V,F,cor('camp','141416',.4,coat=.4)))
    # caixa de luz atras
    e=vazio('soft',None,(-1.75,1.55,2.65)); e.rotation_euler=(.35,0,.6); f.append(cx('softb',(0,0,0),(.75,.03,.55),luz_emite('softl','FFF0DC',4.5),.01,pai=e)); V,F=placa(np.array([[[-.38,-.02,-.28],[.38,-.02,-.28]],[[-.10,.30,-.08],[.10,.30,-.08]]]),.01); f.append(cx('softc',(0,.10,0),(.79,.17,.59),cor('camp','141416',.4,coat=.4),.03,pai=e)); f.append(cx('softh',(-1.75,1.70,1.2),(.03,.03,2.4),cor('camp','141416',.4,coat=.4)))
    luz=[area((-1.5,-3.0,2.7),(0,0,1.8),1.2,165,(1,.90,.78)),area((2.4,-1.8,2.2),(0,0,1.7),1.4,42,(.70,.62,1)),area((1.6,1.9,2.9),(0,0,1.8),.9,170,(1,.35,.75)),area((-1.7,1.9,2.5),(0,0,1.8),.9,130,(.35,.62,1))]; mundo((.16,.13,.26),(.10,.07,.13),.8)
    return dict(fundo=f,fica=fica,luz=luz,frente=[])
def escritorio(tela=None,mac=True,noite=False,mesa=True):
    f=[]; w=madeira('painel','3E2415','5E3821',.4,(8,8,1)); f.append(piso('pisoo','3A2A1E','33241A',.8,.25,rej='1E150F')); fica=[f[-1]]
    for i in range(9): f.append(cx('painel',(-3.6+i*.9,2.55,2.3),(.88,.05,4.6),w,.008)); 
    fica.append(malha('parx',[[-6,2.62,0],[6,2.62,0],[6,2.62,5],[-6,2.62,5]],[[0,1,2,3]],cor('parx','4A2C1A',.8))); f.append(fica[-1])
    # janela com persiana
    f.append(cx('moldj',(-1.45,2.50,2.35),(1.72,.07,2.1),cor('moldj','2A1A10',.4),.01)); f.append(ceu('ceuo',2.47,1.35,3.35,[(0,srgb('C85A22')),(.35,srgb('FF9A44')),(.7,srgb('FFD08A')),(1,srgb('FFE2B0'))] if not noite else [(0,srgb('0A1226')),(1,srgb('16264A'))],4.2 if not noite else 1.0,.80,(.22,.20,'5A2A14' if not noite else '050810'))); f[-1].location=(-1.45,0,0); la=cor('lamina','C9A078',.5)
    for z in np.arange(1.40,3.35,.085): o=cx('lam',(0,0,0),(1.62,.075,.006),la,.002); o.location=(-1.45,2.41,z); o.rotation_euler=(.55,0,0); f.append(o)
    # estante com livros, quadro e luminaria
    md=madeira('estl','3A2214','573320'); f.append(cx('estb',(1.55,2.42,1.7),(1.55,.06,3.3),md)); 
    for z in (.7,1.25,1.80,2.35,2.90): f.append(cx('estp',(1.55,2.26,z),(1.55,.36,.045),md,.006))
    for x in (.79,2.31): f.append(cx('estv',(x,2.26,1.7),(.05,.38,3.3),md,.006))
    cs=['6E1A1A','1E3A5A','2E5A34','8A6A2A','3A2A4A','C8B898','222222']; Ps={}
    for z in (.72,1.27,1.82,2.37):
        x=.85
        while x<2.2:
            l=RNG.uniform(.035,.065); h=RNG.uniform(.27,.40); 
            if RNG.random()<.10: x+=.14; continue
            Ps.setdefault(cs[int(RNG.integers(7))],[]).append(caixa((x+l/2,2.25,z+.022+h/2),(l*.94,.24,h),.004,1)); x+=l
    for c,p in Ps.items(): V,F=junta(p); f.append(malha('livros',V,F,cor('lv'+c,c,.55)))
    V,F=torno([[0,0],[.10,0],[.10,.03],[.03,.05],[.03,.16],[.11,.24],[.125,.38],[.115,.38],[.09,.25],[0,.2]],28); f.append(malha('trofeu',V+[1.2,2.22,2.925],F,cor('ouro2','E8B23A',.25,metal=1))); f.append(cx('quadro',(.28,2.50,2.75),(.62,.04,.80),cor('ourov','A8792E',.35,metal=.8),.01)); f.append(cx('tela',(.28,2.475,2.75),(.52,.02,.70),cor('telaq','2F5A2A',.6),.004)); V,F=elips((.28,2.45,2.72),(.17,.02,.17)); f.append(malha('melq',V,F,cor('melq','6FA23E',.5)))
    # cadeira de couro
    co=Mat('couro'); g=co.n('TexCoord').outputs['Object']; cm=co.pbr(srgb('2A1710'),.38,coat=.25,normal=co.bump(co.noise(g,34,3),.25,.006)); cad=[]
    V,F=caixa((0,.62,1.42),(1.12,.20,1.35),.095,6); cad.append(malha('enc',V,F,cm)); 
    for i in range(3):
        for j in range(4): V,F=elips((-.28+.28*i,.515,1.0+.27*j),(.018,.01,.018),6,10); cad.append(malha('bot',V,F,cm))
    for sg in (-1,1): V,F=caixa((sg*.60,.15,1.02),(.12,.75,.10),.045,4); cad.append(malha('braco',V,F,cm))
    f+=cad; q=[]
    if mesa:
        tm=madeira('mesa','4A2A18','6E4226',.22,(1,8,8),.7); q.append(cx('tampo',(0,-1.02,.905),(3.4,.95,.07),tm,.018)); q.append(cx('frentem',(0,-1.40,.43),(3.1,.05,.86),tm,.01)); q.append(cx('risque',(0,-1.0,.943),(1.05,.60,.008),cor('couro2','1A1210',.5),.003))
        if mac: m=macbook(None,tela); m.location=(0,-1.02,.948); m.rotation_euler=(0,0,math.pi); m.scale=(1.18,1.18,1.18); q+=[o for o in m.children_recursive if o.type=='MESH']
        V,F=torno([[0,0],[.05,0],[.055,.10],[.05,.10],[.046,.012],[0,.012]],24); q.append(malha('xic',V+[.72,-1.05,.942],F,cor('xic','F2EEE6',.2,coat=.6))); V,F=torno([[0,.085],[.047,.085]],24); q.append(malha('cafe',V+[.72,-1.05,.942],F,cor('cafe','2A140A',.1))); V,F=torno([[0,0],[.10,0],[.105,.012],[0,.010]],24); q.append(malha('pires',V+[.72,-1.05,.940],F,cor('xic','F2EEE6',.2,coat=.6)))
        q.append(cx('papel',(-.70,-1.02,.948),(.24,.33,.012),cor('papel','EFEAE0',.8),.002)); V,F=tubo([[-.80,-1.10,.962],[-.60,-.98,.962]],[.007,.007],10); q.append(malha('caneta',V,F,cor('ouro2','E8B23A',.25,metal=1)))
    luz=[area((-2.0,-3.4,3.1),(0,0,1.7),1.3,210 if not noite else 60,(1,.80,.58) if not noite else (.6,.72,1)),area((2.4,-2.4,2.1),(0,0,1.6),1.2,40 if not noite else 20,(.75,.84,1)),area((-1.2,2.1,3.0),(0,0,1.8),1.1,330 if not noite else 150,(1,.62,.30) if not noite else (.4,.58,1)),area((1.9,1.6,3.0),(0,0,1.8),.8,120 if not noite else 60,(1,.78,.55))]; mundo((.30,.22,.16) if not noite else (.05,.07,.13),(.20,.13,.09) if not noite else (.04,.03,.04),.7)
    return dict(fundo=f,fica=fica,luz=luz,frente=q)
def porta(aberta=True):
    f=[]; f.append(piso('molhado','3A4048','2E343C',.9,.03,rej='14171B')); fica=[f[-1]]; M=Mat('tijolo'); g=M.n('Mapping',{'Vector':M.n('TexCoord').outputs['Object'],'Rotation':(math.pi/2,0,0)}).outputs[0]; b=M.n('TexBrick',{'Vector':g,'Color1':srgb('6A4A3C'),'Color2':srgb('543A30'),'Mortar':srgb('8A8078'),'Scale':1.0,'Mortar Size':.010,'Brick Width':.30,'Row Height':.10}); n=M.noise(M.n('TexCoord').outputs['Object'],3,4); tm=M.pbr(M.mix(M.op('MULTIPLY',n,.5),b.outputs[0],srgb('2E221E')),.6,normal=M.bump(b.outputs[1],.6,-.02),coat=.3)
    X0,X1,ZT=.18,1.42,2.78
    for x0,x1,z0,z1 in ((-6,X0-.09,0,5),(X1+.09,6,0,5),(X0-.09,X1+.09,ZT+.09,5)): f.append(malha('par',[[x0,1.0,z0],[x1,1.0,z0],[x1,1.0,z1],[x0,1.0,z1]],[[0,1,2,3]],tm)); fica.append(f[-1])
    bt=cor('batente','E9E2D6',.5)
    for x in (X0-.045,X1+.045): f.append(cx('bat',(x,.97,ZT/2),(.10,.18,ZT),bt,.01))
    f.append(cx('bat',((X0+X1)/2,.97,ZT+.045),(X1-X0+.19,.18,.10),bt,.01)); f.append(cx('degrau',((X0+X1)/2,.62,.05),(1.7,.75,.10),cor('degrau','7A7670',.25),.02)); f.append(cx('tapete',((X0+X1)/2,.52,.108),(.95,.45,.016),cor('tapete','6A4A2A',.95),.005))
    if aberta:
        M=Mat('dentro'); uv=M.attr('uvt','Vector'); X,Y,Z=M.n('SeparateXYZ',{0:uv}).outputs; c=M.ramp(Y,[(0,srgb('6A3414')),(.4,srgb('D88A40')),(1,srgb('F0BC80'))]); e=M.n('Emission',{'Color':c,'Strength':1.25}); M.t.links.new(e.outputs[0],M.o.inputs[0]); f.append(plano('dentro',[[X0-.4,2.6,0],[X1+.4,2.6,0],[X1+.4,2.6,3],[X0-.4,2.6,3]],M.m)); f.append(cx('quadroi',(1.0,2.55,1.95),(.40,.03,.52),cor('qdi','4A2A1A',.5),.01)); f.append(cx('luzi',(.60,2.3,2.45),(.20,.20,.16),luz_emite('luzi','FFE2B0',9),.05)); o=cx('folha',(.60,0,0),(1.20,.055,ZT),madeira('port','2E4A3E','3E6454',.4,(8,8,1)),.01); o.location=(X1-.02,1.02,ZT/2); o.rotation_euler=(0,0,1.2+0*math.pi); f.append(o)
    else:
        pm=madeira('port','2E4A3E','3E6454',.4,(8,8,1)); f.append(cx('folha',((X0+X1)/2,1.0,ZT/2),(X1-X0,.055,ZT),pm,.01)); 
        for z in (.75,2.0):
            for x in (.50,1.10): f.append(cx('alm',(x,.965,z),(.42,.03,.85),pm,.02))
        V,F=elips((.32,.92,1.35),(.045,.045,.045)); f.append(malha('mac',V,F,cor('ouro2','E8B23A',.25,metal=1)))
    f.append(cx('camp',(-.02,.96,1.52),(.09,.05,.16),cor('campainha','E8E4DA',.3),.015)); V,F=elips((-.02,.93,1.53),(.022,.012,.022)); f.append(malha('campb',V,F,luz_emite('campb','FFB84A',5)))
    # luminaria e vasos
    f.append(cx('lums',(-.32,.95,2.62),(.10,.12,.16),cor('ferro','16161A',.4),.02)); V,F=elips((-.32,.80,2.50),(.085,.085,.11)); f.append(malha('lamp',V,F,luz_emite('lamp','FFC878',16))); V,F=torno([[0,0],[.16,0],[.21,.38],[.19,.38],[.15,.05],[0,.05]],28); f.append(malha('vaso',V+[-.42,.62,0],F,cor('vasoe','8A4A2E',.5,coat=.3))); Ps=[]
    for i in range(70):
        a=i*2.4; u=np.linspace(0,1,8)[:,None]; w=np.linspace(-1,1,3)[None]; L=.30+.30*RNG.random(); d=np.array([np.cos(a),np.sin(a),0]); l=np.array([-np.sin(a),np.cos(a),0]); r=L*u*.6; z=.36+L*1.5*u-.6*L*u**2; P=r[...,None]*d+(w*.03*np.sin(np.pi*np.clip(u,.02,.98)))[...,None]*l+(z+0*w)[...,None]*np.array([0,0,1.]); Ps.append((P.reshape(-1,3),grade(8,3,False)))
    V,F=junta(Ps); f.append(malha('planta',V+[-.42,.62,0],F,cor('plantan','2E5A34',.25,coat=.5)))
    luz=[area((-2.6,-3.6,3.4),(-.3,0,1.8),1.3,120,(.50,.66,1)),area((-2.2,.6,3.4),(-.8,0,1.8),.8,150,(.45,.62,1)),area((-.32,.55,2.5),(-.6,-.3,1.7),.25,42,(1,.70,.38)),area((1.8,-3.0,2.2),(.4,0,1.8),1.2,52,(1,.80,.60))]
    if aberta: luz.append(area((.80,1.9,2.3),(.5,-.5,1.5),1.0,170,(1,.70,.38)))
    mundo((.07,.10,.20),(.04,.05,.09),1.0); return dict(fundo=f,fica=fica,luz=luz,frente=[])
def fachada(fechada=False,cheia=False):
    f=[]; f.append(piso('calcada','B8B0A4','A8A094',.7,.55,x=14,rej='7A746A')); fica=[f[-1]]; f.append(ceu('ceuf',14,-1,13,[(0,srgb('E8D2B4')),(.30,srgb('BFDCF0')),(.65,srgb('6FB0E6')),(1,srgb('3E86CC'))],1.7,22)); pa=cor('parf','E9DFCF',.8); vd=cor('verdef','2E6A3A',.45,coat=.3)
    f.append(cx('topo',(0,1.75,3.75),(9,.5,1.5),vd,.02)); f.append(cx('plat',(0,1.46,3.05),(9,.14,.10),cor('creme','F3EAD8',.5),.02)); fica.append(f[-2])
    f.append(texto('SUPER MAGNO',.62,luz_emite('letr','FFF3D8',3.2),(0,1.44,3.72),ext=.05,bis=.008))
    for x in (-4.3,-1.75,1.75,4.3): f.append(cx('col',(x,1.75,1.5),(.36,.5,3.0),pa,.02))
    # vidro com loja dentro
    M=Mat('dentrol'); uv=M.attr('uvt','Vector'); X,Y,Z=M.n('SeparateXYZ',{0:uv}).outputs; vo=M.n('TexVoronoi',{'Vector':M.n('Mapping',{'Vector':uv,'Scale':(60,11,1)}).outputs[0],'Scale':1.0}); c=M.mix(.45,vo.outputs['Color'],srgb('7A4E22')); fa=M.op('GREATER_THAN',M.op('FRACT',M.op('MULTIPLY',Y,7.0)),.16); c=M.mix(M.op('SUBTRACT',1.0,fa),c,srgb('FFF6E6')); e=M.n('Emission',{'Color':c,'Strength':.85 if not fechada else .08}); M.t.links.new(e.outputs[0],M.o.inputs[0]); f.append(plano('dentrol',[[-4.2,3.3,0],[4.2,3.3,0],[4.2,3.3,3],[-4.2,3.3,3]],M.m))
    gl=Mat('vidrof'); f.append(malha('vidrof',[[-4.2,1.78,0],[4.2,1.78,0],[4.2,1.78,3],[-4.2,1.78,3]],[[0,1,2,3]],gl.pbr(srgb('C8DCE4'),.03,alpha=.16,coat=1.0,spec=1.0))); al=cor('alumf','3A3E42',.35,metal=.8)
    for x in (-3.0,-.86,0,.86,3.0): f.append(cx('alu',(x,1.74,1.5),(.06,.09,3.0),al,.01))
    for z in (.08,2.35): f.append(cx('alu',(0,1.74,z),(8.4,.09,.07),al,.01))
    for x in (-.12,.12): f.append(cx('pux',(x,1.66,1.25),(.03,.05,.55),cor('inox','A8A39A',.28,metal=1.0),.012))
    # toldo listrado
    n=22; Ps={0:[],1:[]}
    for i in range(n): x=-4.4+8.8*i/n; w=8.8/n; q=np.linspace(0,1,8)[:,None]; P=np.stack([np.stack([np.full(8,x),1.52-1.0*q[:,0],3.0-.42*q[:,0]**1.2],-1),np.stack([np.full(8,x+w),1.52-1.0*q[:,0],3.0-.42*q[:,0]**1.2],-1)],1); P=np.concatenate([P,P[-1:]+[0,-.01,-.16]]); Ps[i%2].append(placa(P,.012))
    for k,c in ((0,'C8322A'),(1,'F6F0E4')): V,F=junta(Ps[k]); f.append(malha('toldo',V,F,cor('told'+c,c,.8)))
    # caixotes de fruta e arvore
    for sx in (-1,1):
        for j in range(3): f.append(cx('cxt',(sx*(2.15+.58*j),1.15,.30),(.54,.5,.60),madeira('caixote','8A5A32','B07A48'),.01)); c=['C63A2A','E8942E','7FA23A'][j]; V,F=junta([elips((sx*(2.15+.58*j)+RNG.uniform(-.2,.2),1.15+RNG.uniform(-.18,.18),.64+RNG.uniform(0,.07)),(.07,.07,.065),8,12) for _ in range(26)]); f.append(malha('fruta',V,F,cor('fr'+c,c,.35,coat=.4)))
    if fechada: f.append(cx('aviso',(-.43,1.70,1.62),(.46,.015,.62),cor('papel','EFEAE0',.8),.003)); f.append(texto('AVISO',.10,cor('verm','C8201A',.6),(-.43,1.685,1.82),ext=.001,bis=0)); f+= [cx('lin',(-.43,1.688,1.70-.055*i),(.34 if i%3 else .26,.004,.014),cor('cinzl','6A6A6A',.8),.001) for i in range(6)]
    luz=[sol((.45,.75,-.75),3.4,(1,.90,.76),.05),area((-2.4,-4.2,3.4),(0,0,1.7),2.2,190,(1,.94,.86)),area((2.8,-2.2,2.4),(0,0,1.7),2.0,70,(.80,.90,1)),area((1.0,1.2,2.8),(0,-.3,1.9),1.0,90,(1,.86,.66))]; mundo((.55,.72,.95),(.52,.46,.38),.75)
    return dict(fundo=f,fica=fica,luz=luz,frente=[])
def guardachuva(pai=None):
    e=vazio('gch',pai); K=.50; n=8; t=np.linspace(0,1,14)[:,None]; w=np.linspace(0,2*np.pi,n*8,endpoint=False)[None]; r=.78*np.sin(t*1.45); c=1-.07*np.abs(np.sin(w*n/2))*t**1.5; z=K+.86+.36*np.cos(t*1.45)-.10+.045*np.abs(np.sin(w*n/2))*t**2; P=np.stack([r*c*np.cos(w),r*c*np.sin(w),z*np.ones_like(w)],-1); ob=[malha('pano',P.reshape(-1,3),grade(14,n*8),cor('pano','16181E',.45,coat=.4),pai=e)]
    V,F=tubo([[0,0,-.06],[0,0,1.18+K]],[.010,.010],10,ref=(1,0,0)); ob.append(malha('hastg',V,F,cor('inox','A8A39A',.28,metal=1.0),pai=e)); a=np.linspace(0,np.pi,14); V,F=tubo(np.stack([.05-.05*np.cos(a),0*a,-.06-.05*np.sin(a)],-1),np.full(14,.014),10,ref=(0,1,0)); ob.append(malha('cabog',V,F,madeira('cabg','4A2A18','6E4226'),pai=e))
    for i in range(n): b=i*2*np.pi/n; V,F=tubo([[0,0,.98+K],[.72*np.cos(b),.72*np.sin(b),.83+K]],[.004,.004],6); ob.append(malha('vareta',V,F,cor('inox','A8A39A',.28,metal=1.0),pai=e))
    return e
