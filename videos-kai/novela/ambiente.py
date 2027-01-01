# ambiente.py: cria os sons de fundo de cada lugar da novela (tudo feito aqui, sem arquivo de terceiros).
# Saída em sfx/: amb-loja, amb-rua, amb-manha, amb-escritorio (a chuva e o trovão saem do sfx.py).
import os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sfx'); os.makedirs(D,exist_ok=True)
def faixa(x,lo=None,hi=None,ordem=2):
    if lo and hi: s=butter(ordem,[lo,hi],'bandpass',fs=SR,output='sos')
    elif hi: s=butter(ordem,hi,'lowpass',fs=SR,output='sos')
    else: s=butter(ordem,lo,'highpass',fs=SR,output='sos')
    return sosfilt(s,x)
def lento(rng,n,hz):                      # curva aleatória lenta entre 0 e 1
    k=max(4,int(n/SR*hz)+3); p=rng.random(k); return np.interp(np.arange(n),np.linspace(0,n,k),p)
def grava(nome,L,R,pico=-10.0):
    y=np.stack([L,R],1); f=int(0.4*SR); y[:f]*=np.linspace(0,1,f)[:,None]; y[-f:]*=np.linspace(1,0,f)[:,None]
    sf.write(os.path.join(D,nome+'.wav'),(y/np.abs(y).max()*10**(pico/20)).astype('float32'),SR)
def eco(x,atraso=0.045,g=0.35,vezes=4):
    y=x.copy()
    for k in range(1,vezes+1):
        d=int(atraso*k*SR); y[d:]+=x[:-d]*g**k
    return y
def loja(seg=14,seed=11):
    rng=np.random.default_rng(seed); n=SR*seg; t=np.arange(n)/SR; lados=[]
    for lado in range(2):
        base=faixa(rng.standard_normal(n),None,500)*0.5+0.05*np.sin(2*np.pi*120*t+lado)+0.03*np.sin(2*np.pi*60*t)
        conversa=np.zeros(n)
        for v in range(7):                # várias "vozes" ao longe: ruído na faixa da fala, com ritmo de sílaba
            f0=rng.uniform(350,900); s=faixa(rng.standard_normal(n),f0,f0*2.2)
            silaba=np.clip(lento(rng,n,rng.uniform(3,6))*2-0.7,0,1)**2; frase=np.clip(lento(rng,n,0.5)*2-0.6,0,1)
            conversa+=s*silaba*frase*rng.uniform(0.5,1.0)
        lados.append(base+eco(conversa,0.06,0.4)*0.9)
    L,R=lados
    for tb in rng.uniform(0.8,seg-0.8,7):  # bipe do caixa, baixinho
        i=int(tb*SR); m=int(0.085*SR); b=np.sin(2*np.pi*1180*np.arange(m)/SR)*np.hanning(m)**0.3*0.35
        b=eco(np.concatenate([b,np.zeros(int(0.4*SR))]),0.05,0.3); p=rng.uniform(0.2,0.8)
        L[i:i+len(b)]+=b[:n-i]*(1-p); R[i:i+len(b)]+=b[:n-i]*p
    grava('amb-loja',L,R)
def rua(seg=6,seed=12):
    rng=np.random.default_rng(seed); n=SR*seg; t=np.arange(n)/SR
    L=faixa(rng.standard_normal(n),None,220)*1.2; R=faixa(rng.standard_normal(n),None,220)*1.2
    for centro,dur,p0,p1 in ((1.6,2.6,0.1,0.9),(4.4,2.2,0.9,0.2)):   # dois carros passando
        env=np.exp(-((t-centro)/(dur/2.6))**2); car=faixa(rng.standard_normal(n),150,1400)*env*1.6; pan=np.clip(p0+(p1-p0)*(t-centro+dur/2)/dur,0,1)
        L+=car*(1-pan); R+=car*pan
    gr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*31*t)>0.2)*np.clip(lento(rng,n,1.2)*2-0.8,0,1)*0.05   # grilo ao longe
    grava('amb-rua',L+gr,R+gr*0.6)
def manha(seg=14,seed=13):
    rng=np.random.default_rng(seed); n=SR*seg; t=np.arange(n)/SR
    L=faixa(rng.standard_normal(n),None,400)*0.25; R=faixa(rng.standard_normal(n),None,400)*0.25
    tb=0.3
    while tb<seg-0.6:                      # passarinhos: frases de piados curtos que sobem e descem
        p=rng.uniform(0.1,0.9); f0=rng.uniform(2600,4600); g=rng.uniform(0.25,0.7); tt=tb
        for _ in range(rng.integers(2,6)):
            m=int(rng.uniform(0.05,0.12)*SR); u=np.arange(m)/m; f=f0*(1+rng.uniform(-0.25,0.35)*u+0.06*np.sin(2*np.pi*rng.uniform(2,5)*u))
            c=np.sin(2*np.pi*np.cumsum(f)/SR)*np.hanning(m)*g; i=int(tt*SR)
            if i+m<n: L[i:i+m]+=c*(1-p); R[i:i+m]+=c*p
            tt+=m/SR+rng.uniform(0.02,0.09)
        tb=tt+rng.uniform(0.25,1.1)
    grava('amb-manha',eco(L,0.07,0.25,3),eco(R,0.08,0.25,3))
def escritorio(seg=5,seed=14):
    rng=np.random.default_rng(seed); n=SR*seg; t=np.arange(n)/SR
    L=faixa(rng.standard_normal(n),None,700)+0.12*np.sin(2*np.pi*120*t); R=faixa(rng.standard_normal(n),None,700)+0.12*np.sin(2*np.pi*120*t+0.7)
    for k in range(seg):                   # relógio de parede
        i=int((k+0.3)*SR); m=int(0.02*SR); c=faixa(rng.standard_normal(m),2500,6000)*np.exp(-np.arange(m)/(0.004*SR))*0.5
        L[i:i+m]+=c; R[i:i+m]+=c*0.7
    grava('amb-escritorio',L,R)
if __name__=='__main__':
    loja(); rua(); manha(); escritorio(); print('ambientes ok')
