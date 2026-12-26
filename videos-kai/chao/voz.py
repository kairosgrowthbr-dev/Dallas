# voz.py  -> narracao.wav (cada fala no seu lugar) e tempo.json (quando cada palavra é dita)
import json,re,difflib,subprocess,numpy as np,soundfile as sf
SR=48000; R=json.load(open("roteiro.json")); a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",R["voz"],"-ac","1","-ar",str(SR),"-af","highpass=f=60","-f","f32le","-"],capture_output=True).stdout,dtype=np.float32).copy()
ws=json.load(open(R["voz"]+".json")); lim=lambda s:re.sub(r"[^a-zà-ú0-9]","",s.lower())
ouv=[]; oi=[]
for k,(w,_,_) in enumerate(ws):
    v=lim(w); v={"50":"cinquenta","500":"quinhentos","12":"doze","5":"cinco","30":"trinta","13":"treze","1":"um"}.get(v,v); ouv.append(v); oi.append(k)
esp=[];dono=[];fal=[]
for i,(id_,t0,tx) in enumerate(R["falas"]):
    g=[x.split() for x in tx.split("|")]; p=[(w.replace("*",""),n,None) for n,q in enumerate(g) for w in q]
    # destaque: tudo entre asteriscos
    dentro=False; pp=[]
    for n,q in enumerate(g):
        for w in q:
            ab=w.startswith("*"); fe=w.endswith("*"); e=dentro or ab
            if ab: dentro=True
            if fe: dentro=False
            pp.append([w.replace("*",""),n,1 if e else 0])
    fal.append(pp)
    for j,(w,_,_) in enumerate(pp): esp.append(lim(w)); dono.append((i,j))
T={}
for b in difflib.SequenceMatcher(None,esp,ouv,autojunk=False).get_matching_blocks():
    for k in range(b.size): T[dono[b.a+k]]=ws[oi[b.b+k]][1:]
env=np.sqrt(np.convolve(a**2,np.ones(960)/960,"same")); falta=0
ini=[];fim=[]
for i,p in enumerate(fal):
    c=[T[(i,j)] for j in range(len(p)) if (i,j) in T]; ini.append(c[0][0] if (i,0) in T else c[0][0]-.3); fim.append(c[-1][1])
    falta+=len(p)-len(c)
cortes=[0]
for i in range(len(fal)-1):
    lo=int(max(fim[i]-.10,0)*SR); hi=int((ini[i+1]+.10)*SR); hi=max(hi,lo+2400); cortes.append(lo+int(np.argmin(env[lo:hi])))
cortes.append(len(a)); N=int(R["fim"]*SR); n=np.zeros(N,np.float32); S=[]; aviso=[]
for i,(id_,t0,_) in enumerate(R["falas"]):
    x=a[cortes[i]:cortes[i+1]].copy(); viva=np.where(env[cortes[i]:cortes[i+1]]>.006)[0]; i0=max(0,viva[0]-int(.02*SR)); i1=min(len(x),viva[-1]+int(.12*SR)); x=x[i0:i1]
    x*=np.minimum(np.arange(len(x))/(.008*SR),1)*np.minimum((len(x)-np.arange(len(x)))/(.06*SR),1)
    d=len(x)/SR; q=int(t0*SR); n[q:q+len(x)]+=x[:N-q]; base=t0-(cortes[i]+i0)/SR; p=fal[i]; tt=[list(T[(i,j)]) if (i,j) in T else None for j in range(len(p))]
    for j in range(len(p)):
        if tt[j] is None:
            e=next((k for k in range(j-1,-1,-1) if tt[k]),None); s=next((k for k in range(j+1,len(p)) if tt[k]),None); A=tt[e][1] if e is not None else (cortes[i]+i0)/SR; B=tt[s][0] if s is not None else (cortes[i]+i1)/SR; m=(s if s is not None else len(p))-(e if e is not None else -1)-1; r=j-(e if e is not None else -1)-1; tt[j]=[A+(B-A)*r/m,A+(B-A)*(r+1)/m]
    pal=[[w,round(max(t0,x_[0]+base),3),round(min(t0+d,x_[1]+base),3),g,e] for (w,g,e),x_ in zip(p,tt)]
    S.append(dict(id=id_,t0=t0,t1=round(t0+d,3),pal=pal))
    if i and t0<S[i-1]["t1"]-.05: aviso.append((S[i-1]["id"],id_,round(S[i-1]["t1"]-t0,2)))
v=np.abs(n)>.01; n*=10**(-19/20)/np.sqrt(np.mean(n[v]**2)); n=np.tanh(n*1.5)/1.5*1.2
sf.write("narracao.wav",n,SR); q=SR//30; e=np.sqrt(np.mean(n[:N//q*q].reshape(-1,q)**2,axis=1)); e=np.clip(e/np.percentile(e[e>.01],85),0,1)
json.dump(dict(dur=R["fim"],falas=S,voz=[round(float(x),2) for x in e]),open("tempo.json","w"),ensure_ascii=False)
print("palavras",len(esp),"| sem tempo próprio",falta,"| encostadas",aviso)
print(" ".join(f"{s['id']} {s['t0']:.2f}-{s['t1']:.2f}" for s in S))
