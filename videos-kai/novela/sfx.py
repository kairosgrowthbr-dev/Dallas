# sfx.py  -> cria os efeitos sonoros da novela na pasta sfx/ (tudo sintetizado aqui, sem som de terceiros)
import os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sfx'); os.makedirs(D,exist_ok=True)
rng=np.random.default_rng(11)
def t(d): return np.arange(int(SR*d))/SR
def filtro(x,lo,hi):
    if lo and hi: s=butter(2,[lo,hi],'bandpass',fs=SR,output='sos')
    elif lo: s=butter(2,lo,'highpass',fs=SR,output='sos')
    else: s=butter(2,hi,'lowpass',fs=SR,output='sos')
    return sosfilt(s,x)
def grava(nome,x,pico=-3.0,pan=None):
    x=np.asarray(x,dtype='float64')
    if x.ndim==1:
        if pan is None: x=np.stack([x,x],1)
        else: x=np.stack([x*np.sqrt(1-pan),x*np.sqrt(pan)],1)
    x=x/np.abs(x).max()*10**(pico/20); n=int(SR*0.004); x[:n]*=np.linspace(0,1,n)[:,None]; x[-n*4:]*=np.linspace(1,0,n*4)[:,None]
    sf.write(os.path.join(D,nome+'.wav'),x.astype('float32'),SR); print(nome,round(len(x)/SR,2),'s')
# impacto: pancada grave para a palavra forte
x=t(0.9); f=38+60*np.exp(-x/0.05); fase=2*np.pi*np.cumsum(f)/SR
boom=np.sin(fase)*np.exp(-x/0.22); baque=filtro(rng.standard_normal(len(x)),None,900)*np.exp(-x/0.035)*0.7
estalo=filtro(rng.standard_normal(len(x)),1500,6000)*np.exp(-x/0.008)*0.25
grava('impacto',boom+baque+estalo)
# batida: pancada mais seca e curta (cartão de passagem de tempo)
x=t(1.2); f=52+40*np.exp(-x/0.04); boom=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x/0.3)
cauda=filtro(rng.standard_normal(len(x)),None,500)*np.exp(-x/0.4)*0.15
grava('batida',boom+cauda)
# whoosh: passagem de ar para as transições
x=t(0.42); env=np.sin(np.pi*x/x[-1])**2; r=rng.standard_normal(len(x)); n=len(x); sai=np.zeros(n)
for k in range(8):
    a,b=k*n//8,(k+1)*n//8; fc=400+2600*np.sin(np.pi*(k+0.5)/8); seg=filtro(r,fc*0.6,fc*1.6); sai[a:b]=seg[a:b]
pan=np.linspace(0.2,0.8,n); w=sai*env
sf.write(os.path.join(D,'whoosh.wav'),(np.stack([w*np.sqrt(1-pan),w*np.sqrt(pan)],1)/np.abs(w).max()*10**(-4/20)).astype('float32'),SR); print('whoosh',round(n/SR,2),'s')
# subida: tensão que cresce e corta seco
x=t(1.6); p=x/x[-1]; r=filtro(rng.standard_normal(len(x)),900,7000)*p**2.5
tom=np.sin(2*np.pi*np.cumsum(180+520*p**2)/SR)*p**2*0.5
y=r+tom; y[-int(SR*0.01):]*=np.linspace(1,0,int(SR*0.01)); grava('subida',y,-5)
# coracao: tum-tum
x=t(0.8); y=np.zeros(len(x))
for t0,g in ((0.0,1.0),(0.17,0.75)):
    u=np.clip(x-t0,0,None); y+=g*np.sin(2*np.pi*(48+25*np.exp(-u/0.03))*u)*np.exp(-u/0.07)*(x>=t0)
grava('coracao',filtro(y,None,160),-3)
# grave: fundo de suspense (3 s, emenda bem em sequência)
x=t(3.0); y=(np.sin(2*np.pi*55*x)+0.6*np.sin(2*np.pi*82.4*x+1)+0.3*np.sin(2*np.pi*110.3*x))*(0.75+0.25*np.sin(2*np.pi*0.7*x))
y*=np.minimum(1,x/0.5)*np.minimum(1,(3.0-x)/0.5); grava('grave',y,-8)
# vibra: celular vibrando na mesa (dois toques)
x=t(1.1); q=np.sign(np.sin(2*np.pi*165*x))*0.6+np.sin(2*np.pi*330*x)*0.3
env=((x<0.38)|((x>0.55)&(x<0.93))).astype(float); env=np.convolve(env,np.ones(480)/480,'same')
grava('vibra',filtro(q*env*(0.8+0.2*np.sin(2*np.pi*31*x)),90,1800),-9)
# plim: notificação
x=t(0.7); y=np.sin(2*np.pi*1318.5*x)*np.exp(-x/0.12)+0.8*np.sin(2*np.pi*1760*np.clip(x-0.11,0,None))*np.exp(-np.clip(x-0.11,0,None)/0.2)*(x>=0.11)
grava('plim',y,-9)
# toque: dedo na tela
x=t(0.09); grava('toque',np.sin(2*np.pi*(900+1500*np.exp(-x/0.01))*x)*np.exp(-x/0.015),-10)
# chuva (9 s) e trovão (3 s) da cena da noite
n=SR*9; x=np.arange(n)/SR; rng=np.random.default_rng(5)
L=filtro(rng.standard_normal(n),1800,9000)*(0.8+0.2*np.sin(2*np.pi*0.23*x)); R=filtro(rng.standard_normal(n),1800,9000)*(0.8+0.2*np.sin(2*np.pi*0.19*x+1))
for _ in range(260):
    i=rng.integers(0,n-2000); g=rng.uniform(0.3,1.0); d=np.exp(-np.arange(1500)/rng.uniform(80,260))*np.sin(2*np.pi*rng.uniform(1500,4200)*np.arange(1500)/SR)*g*3
    p=rng.uniform(0.1,0.9); L[i:i+1500]+=d*(1-p); R[i:i+1500]+=d*p
y=np.stack([L,R],1); fd=SR//2; y[:fd]*=np.linspace(0,1,fd)[:,None]; y[-fd:]*=np.linspace(1,0,fd)[:,None]
sf.write(os.path.join(D,'chuva.wav'),(y/np.abs(y).max()*10**(-10/20)).astype('float32'),SR)
n=int(SR*3.2); x=np.arange(n)/SR
r=filtro(rng.standard_normal(n),None,140)*np.exp(-x/0.9)*(0.6+0.4*np.sin(2*np.pi*3.1*x+0.5)**2)*np.minimum(1,x/0.08)
sf.write(os.path.join(D,'trovao.wav'),(np.stack([r,np.roll(r,700)],1)/np.abs(r).max()*10**(-4/20)).astype('float32'),SR)
