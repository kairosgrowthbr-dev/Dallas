# som6.py  -> som-sem-musica.wav (voz + efeitos) e som-completo.wav (voz + efeitos + trilha própria)
import json,subprocess,os,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import uniform_filter1d as media
SR=48000; E=json.load(open("eventos.json")); T=json.load(open("tempo.json")); DUR=T["dur"]; N=int(DUR*SR); rng=np.random.default_rng(11); L=np.zeros(N+SR*4); Rr=np.zeros(N+SR*4)
lp=lambda x,f,o=2: sosfilt(butter(o,f,fs=SR,output="sos"),x); hp=lambda x,f,o=2: sosfilt(butter(o,f,btype="high",fs=SR,output="sos"),x); bp=lambda x,a,b,o=2: sosfilt(butter(o,[a,b],btype="band",fs=SR,output="sos"),x)
tt=lambda d: np.arange(int(d*SR))/SR; ru=lambda d: rng.standard_normal(int(d*SR)); nota=lambda m: 440*2**((m-69)/12)
def pan(x,p): return x*np.sqrt(.5*(1-p)),x*np.sqrt(.5*(1+p))
def poe(x,t,g=1.,p=0.):
    q=int(max(t,0)*SR); n=min(len(x),len(L)-q); a,b=pan(x[:n]*g,p if np.isscalar(p) else p[:n]); L[q:q+n]+=a*1.414; Rr[q:q+n]+=b*1.414
def varre(x,f0,f1,larg=.7): # passa-banda que anda de f0 a f1
    n=2048; h=n//4; w=np.hanning(n); y=np.zeros(len(x)+n); fr=np.fft.rfftfreq(n,1/SR); 
    for i in range(0,len(x)-n,h):
        c=f0*(f1/f0)**(i/len(x)); y[i:i+n]+=np.fft.irfft(np.fft.rfft(x[i:i+n]*w)*np.exp(-(np.log2(np.maximum(fr,1)/c)/larg)**2))*w
    y=y[:len(x)]; return y/(np.abs(y).max()+1e-9)
def sopro(d,f0,f1,pico=.5,curva=2.): x=tt(d)/d; e=np.where(x<pico,(x/pico)**curva,((1-x)/(1-pico))**curva); return varre(ru(d),f0,f1)*e
def grave(f0,f1,d,k=.05): x=tt(d); return np.sin(2*np.pi*(f1*x+(f0-f1)*k*(1-np.exp(-x/k))))*np.exp(-x/(d/4.2))*np.minimum(x/.002,1)
def sino(m,d=1.8,br=.4): x=tt(d); f=nota(m); return sum(np.sin(2*np.pi*f*h*x)*g*np.exp(-x*(1+h*.6)/(d/4)) for h,g in ((1,1),(2.0,.5*br),(3.01,.28*br),(5.4,.12*br)))*np.minimum(x/.003,1)
def tique(f=2100,d=.035): x=tt(d); return (np.sin(2*np.pi*f*x)*.6+hp(ru(d),4500)*.4)*np.exp(-x/.006)
def madeira(f=300): x=tt(.12); return (np.sin(2*np.pi*f*x)*np.exp(-x/.02)+bp(ru(.12),600,2600)*np.exp(-x/.008)*.8)
def coro(ms,d,at=.8): x=tt(d); e=np.minimum(x/at,1)*np.minimum((d-x)/(d*.45),1); y=sum(np.sin(2*np.pi*nota(m)*(1+dt)*x+rng.random()*6)*(1/(1+i*.25)) for i,m in enumerate(ms) for dt in (-.0022,0,.0025)); y=y+.3*sum(np.sin(4*np.pi*nota(m)*x) for m in ms); return y/np.abs(y).max()*e
# chão, folha e vento: fundo que muda de lugar com a história
x=tt(DUR+1); v=lp(ru(DUR+1),500,2); v/=np.sqrt(np.mean(v**2)); lento=np.interp(x,np.arange(0,DUR+2,.7),rng.uniform(.5,1.,int((DUR+2)/.7)+1)[:len(np.arange(0,DUR+2,.7))])
g=np.interp(x,[0,3,6,12.8,13.5,35,36,47,49,55,57,61,66,71,77,79,81.1,81.3,84,91,92.5,94],[.006,.007,.018,.018,.009,.009,.005,.008,.014,.016,.034,.036,.026,.018,.024,.034,.030,.0,.004,.004,.007,.006]); poe(v*lento*g,0,1.); w=bp(ru(DUR+1),700,1600); w/=np.sqrt(np.mean(w**2)); poe(w*lento[::-1]*g*.45,0,1.,.4*np.sin(x*.5))
cid=lp(ru(DUR+1),160,3); cid/=np.sqrt(np.mean(cid**2)); poe(cid*np.interp(x,[0,3.4,4,13.4,14,35,40,47,48],[.016,.016,0,0,.022,.022,.012,.008,0]),0,1.) # cidade longe
for i in range(26): # grilos na roça
    t=6.2+i*.27+rng.random()*.05
    if t<12.6: y=tt(.16); poe(np.sin(2*np.pi*4300*y)*(np.sin(2*np.pi*34*y)>0)*np.hanning(len(y)),t,.006,.6 if i%2 else -.5)
# passos
penta=[57,60,62,64,67,69,72,74,76,79,81,84]; k=0
for t,q,f in E["passos"]:
    a=rng.uniform(.8,1.1); d=-.12 if k%2 else .12; k+=1
    if q=="avo": poe(lp(ru(.16),900)*np.exp(-tt(.16)/.03),t,.16*a,d); poe(bp(ru(.12),1500,4200)*np.exp(-tt(.12)/.02),t+.012,.035*a,d); poe(grave(95,60,.14,.02),t,.13*a)
    else: poe(bp(ru(.07),900,3400)*np.exp(-tt(.07)/.011),t,.085*a,d); poe(grave(130,75,.12,.015),t,.13*a)
    if t>E["TOMBO"]: # no dourado, cada passo toca uma nota, sempre um pouco mais alta
        n=int((t-36)/21*(len(penta)-3)); poe(sino(penta[min(len(penta)-1,max(0,n+(k%3)))]+(0 if q=="voce" else -12),1.5,.35),t,.042,d*2)
    if q=="velho": poe(madeira(420),t+.19,.07,.15)
# começo: a câmera cai para o chão
poe(sopro(.5,900,160,.75),1.92,.30); poe(grave(110,38,1.1,.06),2.2,.62); poe(lp(ru(.5),300)*np.exp(-tt(.5)/.07),2.2,.5)
poe(sopro(3.3,240,1500,.55,1.6),3.35,.26,np.linspace(.7,-.7,int(3.3*SR))); [poe(tique(1500),t,.10) for t in (3.75,4.55,5.35)]
for i,c in enumerate((7.35,8.7,10.0)): poe(sopro(1.2,300,700,.5),c-.6,.075,np.linspace(.7,-.7,int(1.2*SR)))
for t in (11.95,18.6): poe(grave(85,42,.7,.04),t,.42); poe(tique(900,.05),t,.12)
# o relógio das cinco e os dois ônibus
for i in range(4): y=tt(.07); poe(np.sign(np.sin(2*np.pi*1760*y))*np.hanning(len(y)),14.2+i*.13,.018,.3)
poe(sopro(.9,180,500,.5),T1:=13.06-.45,.26,np.linspace(.8,-.8,int(.9*SR)))
def bus(c,d,g,s):
    y=tt(d); m=(lp(ru(d),230)*3+np.sign(np.sin(2*np.pi*46*y*(1+.02*np.sin(3*y))))*.12+bp(ru(d),500,1800)*.6)*np.exp(-((y-d/2)/(d*.17))**2); poe(m,c-d/2,g,s*np.linspace(-.9,.9,len(y)))
bus(15.68,1.7,.17,1); bus(16.62,1.7,.17,-1); bus(26.0,2.0,.34,1); poe(hp(ru(.35),3500)*np.exp(-tt(.35)/.09),26.45,.05,.6)
# o salário empilha e o mês come
for i in range(24): poe(tique(1300+i*38),21.66+.54*(1-(1-(i+1)/24)**(1/3)),.075,.25)
for i,t in enumerate((22.42,22.62,22.86,23.10)): poe(grave(210-i*28,70-i*6,.3,.03),t,.40); poe(bp(ru(.12),700,2600)*np.exp(-tt(.12)/.02),t,.17,.3); poe(sopro(.35,1800,400,.2),t,.05,.5)
for i in range(16): poe(tique(1000+i*95,.02),24.05+i*.065,.05,-.2+i*.05)
# o dia do salário
poe(sino(76,.9,.5),E["salario"],.10,.2); poe(sino(81,1.1,.5),E["salario"]+.11,.10,.2); [poe(madeira(520-i*60),E["contas"]+i*.22,.10,.45) for i in range(3)]
[poe(sino(m,1.3,.6),E["tijolo"]+i*.05,.040,-.2+i*.13) for i,m in enumerate((69,76,81,88))]
b=E["TOMBO"]; poe(sopro(.42,2200,300,.92),b-.4,.20); poe(grave(170,36,1.9,.05),b,.95); poe(lp(ru(.6),420)*np.exp(-tt(.6)/.06),b,.75); poe(sum(np.sin(2*np.pi*f*tt(2.2))*np.exp(-tt(2.2)/s)*q for f,s,q in ((523,.5,.5),(1318,.35,.3),(2093,.28,.2),(3140,.18,.14),(4400,.12,.1))),b,.16)
[poe(sino(m,2.2,.5),b+.10+i*.09,.05,-.5+i*.17) for i,m in enumerate((69,72,76,81,84,88,93))]; poe(sopro(1.2,300,1800,.25),b+.08,.09,np.linspace(0,.8,int(1.2*SR)))
# a turma volta
for i in range(26): t=40.0+rng.random()*2.3; poe(bp(ru(.06),700,2600)*np.exp(-tt(.06)/.012),t,.035*(1-(t-40)/3.2),-.9*rng.random())
# os anos correm
for a,z in ((43.1,44.3),(47.1,48.4),(55.35,56.7)): d=z-a+.2; poe(sopro(d,260,1700,.5 if a<44 else .62),a-.05,.10 if a<44 else .15,np.linspace(-.6,.6,int(d*SR))); poe(grave(70,40,.8,.05),z-.1,.35)
# o chão anda sozinho
y=tt(5.9); poe(lp(ru(5.9),130,3)*np.minimum(y/.9,1)*np.minimum((5.9-y)/.6,1),50.0,.42)
for i in range(44): t=50.5+i*.115; poe(tique(620+i*9,.018),t,.026,.25*np.sin(i))
bq=E['barras']; poe(sino(72,1.2,.4),bq-.1,.05,-.2); poe(sino(76,1.4,.5),bq+.35,.07,.2); poe(sino(81,1.6,.5),bq+.7,.07,.3)
poe(grave(80,45,.5,.05),59.3,.40); poe(lp(ru(.35),700)*np.exp(-tt(.35)/.06),59.3,.16)
# a luz sobe sozinha até passar de um milhão
d=5.2; y=tt(d); poe(sopro(d,220,2600,.93,2.2),61.2,.15,np.linspace(-.3,.5,int(d*SR)))
for i in range(28): t=61.4+4.5*(i/27)**.8; poe(sino(penta[i%5+min(6,i//4)],1.2,.4),t,.020+.0012*i,.5*np.sin(i*1.3))
[poe(sino(m,2.6,.5),66.05+i*.05,.055,-.4+i*.2) for i,m in enumerate((69,76,81,88,93))]; poe(grave(75,34,1.6,.08),66.05,.45)
poe(coro((45,52,57,60,64),6.2,2.2),65.4,.060)
# eclipse: é a sua filha
f=E["filha"]; poe(sopro(.8,3000,500,.95),f-.75,.10); poe(grave(120,32,2.4,.07),f-.06,.62); poe(coro((45,57,64,69,72,76),6.4,.12),f,.085); poe(sino(81,2.6,.5),f,.08); poe(sino(88,2.6,.4),f+.05,.05)
poe(sino(69,2.0,.4),E["avo"],.075,-.35); poe(sino(72,2.0,.4),E["pai"],.075,.35)
# quase silêncio, e então o chão inteiro aparece
y=tt(1.5); poe((hp(ru(1.5),900)*(y/1.5)**4)*.5,VS:=E["VIRA"]-1.5,.16)
z=E["VIRA"]; poe(grave(150,29,3.2,.07),z,1.05); poe(lp(ru(1.),350)*np.exp(-tt(1.)/.12),z,.8); poe(sopro(2.3,1500,150,.3,1.4),z,.24,np.linspace(.5,-.5,int(2.3*SR))); poe(coro((33,45,52,57,64,69),4.6,.05),z,.075)
for i,m in enumerate((57,60,64,76)): t=z+1.45+i*.39; poe(sino(m,2.4,.45),t,.115,-.6+i*.4); poe(tique(1200),t,.05,-.6+i*.4)
poe(sino(69,1.4,.4),z+2.6,.055,-.1); poe(sino(81,1.8,.5),z+3.15,.075,.15)
# tudo desce de novo até zero: só existe se você começar
poe(sopro(1.9,1300,130,.7,1.5),90.35,.22,np.linspace(.6,0,int(1.9*SR))); poe(grave(90,36,1.2,.06),92.28,.55); poe(lp(ru(.4),300)*np.exp(-tt(.4)/.06),92.28,.35)
# a caixinha da legenda fecha em volta da palavra: um clique curto
for i,t in enumerate(E['caixas']): poe(tique(2600,.03),t+.05,.045,.12 if i%2 else -.12); poe(sino(88,.25,.2),t+.05,.010)
fx=np.stack([L[:N],Rr[:N]],1); ir=np.stack([ru(1.6)*np.exp(-tt(1.6)/.32),ru(1.6)*np.exp(-tt(1.6)/.32)],1); ir=np.stack([hp(lp(ir[:,c],5200),220) for c in (0,1)],1); ir/=np.sqrt((ir**2).sum(0)); mol=np.stack([fftconvolve(fx[:,c],ir[:,c])[:N] for c in (0,1)],1); fx=fx+mol*.20
voz,_=sf.read("narracao.wav"); voz=voz[:N]; sala=np.stack([fftconvolve(voz,ir[:,c])[:N] for c in (0,1)],1); pres=voz+hp(voz,3200)*.22; V=np.stack([pres,pres],1)+sala*.045
e=np.sqrt(np.maximum(media(voz**2,4800),0)); fala=np.clip(e/.05,0,1); jan=int(.35*SR); fala=media(fala,jan)
# trilha própria: mesmo andamento da música do vídeo; a volta dela cai na revelação
raw=subprocess.run(["ffmpeg","-v","error","-i","voz/trilha.mp3","-ac","2","-ar",str(SR),"-af","atempo=0.9977","-f","f32le","-"],capture_output=True).stdout; tr=np.frombuffer(raw,np.float32).reshape(-1,2); M=np.zeros((N,2)); ca=int(.436*SR); fimA=int(80.9*SR); M[:fimA]=tr[ca:ca+fimA]; M[fimA-SR:fimA]*=np.linspace(1,0,SR)[:,None]
q=int((z-.012)*SR); src=int(82.55/.9977*SR); jj=np.sqrt(np.maximum(media(tr[src-SR//2:src+SR//2].mean(1)**2,240),0)); src=src-SR//2+int(np.argmax(jj>.12*jj.max()*1.0)); n=min(N-q,len(tr)-src); M[q:q+n]=tr[src:src+n]; M[-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))[:,None]
fx*=(1-.22*fala)[:,None]; ga=.20*(1-.50*fala); ga=ga*np.interp(np.arange(N)/SR,[0,3,35.4,35.6,77,81.1,81.3,94],[.9,.95,1.0,1.2,1.2,1.2,1.6,1.45])
def fecha(x,nome,alvo):
    x=np.tanh(x*1.05)/1.05; x[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None]; sf.write("tmp.wav",x,SR)
    o=subprocess.run(["ffmpeg","-hide_banner","-i","tmp.wav","-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr; I=float(o.rsplit("I:",1)[1].split("LUFS")[0]); gdb=alvo-I
    subprocess.run(["ffmpeg","-v","error","-y","-i","tmp.wav","-af",f"volume={gdb}dB,alimiter=limit=0.84:attack=4:release=90:level=disabled","-ar",str(SR),nome],check=True)
    o=subprocess.run(["ffmpeg","-hide_banner","-i",nome,"-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr; u=o[o.rfind("Summary"):]; print(nome,"|"," ".join(u.replace("\n"," ").split())[:230])
VG=1.0; fecha(V*VG+fx*.62,"som-sem-musica.wav",-15.5); fecha(V*VG+fx*.50+M*ga[:,None],"som-completo.wav",-14.5); os.remove("tmp.wav")
r=lambda x,a,b: 20*np.log10(np.sqrt(np.mean(x[int(a*SR):int(b*SR)]**2))+1e-9)
for a,c,nm in ((7,10.4,"avô"),(30.3,35.2,"salário"),(50.2,55,"ano 12"),(67,71.5,"filha"),(78.2,80,"lá embaixo"),(81.2,83.5,"revelação"),(85.2,89,"fim")): print(f"{nm:11s} voz {r(V,a,c):6.1f}  efeitos {r(fx*.5,a,c):6.1f}  trilha {r(M*ga[:,None],a,c):6.1f}")
print("trilha volta em", round(q/SR,3))
