# casa_voz.py: encaixa cada fala nova no tempo da boca do clipe e escreve o plano v3
import json,copy,subprocess,os,numpy as np,soundfile as sf
V='v4/';M={}
for f in ('v4/med_todas.json',): M.update(json.load(open(f)))
SR=48000
def trecho(w,a,b,r):
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-to',str(b),'-i',V+w+'.wav','-af',f'rubberband=tempo={r:.4f}:formant=preserved:pitchq=quality','-ac','1','-ar',str(SR),'-f','f32le','-'],stdout=subprocess.PIPE,check=True)
    return np.frombuffer(p.stdout,'<f4').copy()
def casa(w,partes,dur,saida):
    bus=np.zeros(int(dur*SR),'float32');pal=[]
    for a,b,t0,t1 in partes:
        r=min(1.22,max(.86,(b-a)/(t1-t0)));x=trecho(w,a,b,r);n=int(.012*SR);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
        folga=max(0,(t1-t0)-(b-a)/r)/2;t=t0+min(folga,.06);i=int(t*SR);x=x[:len(bus)-i];bus[i:i+len(x)]+=x
        for s,e,p in M[w+'.wav']:
            if a-.03<=(s+e)/2<=b+.03: pal.append([round(t+(max(s,a)-a)/r,2),round(t+(min(e,b)-a)/r,2),p])
        print(saida,'%.2f-%.2f ritmo %.2f'%(t,t+(b-a)/r,r))
    sf.write('v4/'+saida+'.wav',bus,SR);return pal
P={}
P['c1']=casa('m1',[(0,1.12,.31,1.55),(1.33,2.47,1.95,3.0)],4,'f-c1')
P['c2']=casa('kb2',[(0,1.0,.38,1.36),(1.22,3.22,1.62,3.55)],4,'f-c2')
P['c3']=casa('m3',[(0,1.36,.02,1.42),(1.56,2.0,1.5,2.1),(2.14,3.1,2.46,3.4)],4,'f-c3')
P['c4']=casa('kb4',[(0,.62,2.39,2.95),(.94,2.76,3.0,5.05)],6,'f-c4')
P['c6']=casa('kb6',[(0,1.0,.13,1.02),(1.27,2.02,1.06,1.85),(2.46,3.68,2.42,3.6)],6,'f-c6')
P['c7']=casa('kb7',[(0,2.05,.05,2.12),(2.22,4.5,2.26,4.75)],6,'f-c7')
P['c8']=casa('m8',[(0,1.24,.27,1.2),(1.42,2.34,3.06,3.98)],4,'f-c8')
T={'c1':['larga','esse','celular!','te','pago','pra','trabalhar!'],'c2':['mas','patrão!','esse','vídeo','vai','lotar','a','loja!'],
'c3':['vídeo','não','paga','a conta,','rapaz','tá','demitido!'],'c4':['um','dia','o','senhor','ainda','vai','precisar','de','mim!'],
'c6':['sem','emprego','sem','dinheiro','só','me','resta','postar'],'c7':['2','milhões','de','visualizações?!','e','12','mil','reais','numa','noite?!'],'c8':['não','é','possível!','é','o','beto']}
F={'celular!','trabalhar!','lotar','demitido!','precisar','mim!','postar','milhões','12','mil','possível!','beto','2','minha','vez!'}
for k in P:
    ps=[p for p in P[k] if any(c.isalnum() for c in p[2])]
    if k=='c1': ps=[p for p in ps if p[2]!='eu']
    assert len(ps)==len(T[k]),(k,ps)
    P[k]=[[a,b,t,1 if t in F else 0] for (a,b,_),t in zip(ps,T[k])]
pl=json.load(open('plano-parte1b.json'));C=pl['cenas']
def w(c,a,b): return [x for x in P[c] if a-.05<=x[0]<b]
cam={ # indice: zoom, foco, soco suave
0:([1.0,1.13],(.72,.33),[]),1:([1.13,1.22],(.36,.27),[]),2:([1.03,1.20],(.6,.30),[]),4:([1.0,1.09],(.5,.32),[]),6:([1.0,1.10],(.5,.38),[]),
7:([1.10,1.34],(.48,.52),[]),9:([1.0,1.14],(.55,.33),[]),10:([1.0,1.06],(.5,.38),[]),11:([1.55,1.72],(.5,.42),[]),13:([1.04,1.18],(.62,.28),[])}
for i,c in enumerate(C):
    for k in ('tremor','flash','socos'): c.pop(k,None)
    if i in cam: z,f,s=cam[i];c['zoom']=z;c['cx'],c['cy']=f;c['socos']=s
    c['entra']='corte';c['sai']='corte'
    if c.get('arquivo') in ('c1.mp4','c2.mp4','c3.mp4','c4.mp4','c6.mp4','c7.mp4','c8.mp4') and c.get('som'):
        k=c['arquivo'][:2];c['som']='../v4/f-'+k+'.wav';c['a']=list(c['v']);c['palavras']=w(k,*c['v'])
C[2]['suspense']=[[1.45,2.42,.45]]

C[3]['cima'].update(zoom=[1.12,1.2],cx=.62,cy=.24);C[3]['baixo'].update(zoom=[1.1,1.18],cx=.52,cy=.33)
C[3]['sons']=[{"arquivo":"../v4/ris.wav","a":[.05,2.19],"t":.03,"ganho":0},{"arquivo":"../v4/kch.wav","a":[0,2.3],"t":0,"ganho":-9}]
C[3]['palavras']=[]
C[4]['sai']='preto';C[6]['entra']='preto';C[7]['suspense']=[[3.7,5.14,.6]];C[7]['flash']=[5.12]
C[5].update(fundo={"arquivo":"c6.mp4","t":0.0});C[8].update(fundo={"arquivo":"c7.mp4","t":0.0})
C[5]['texto']='naquela noite...';C[8]['texto']='no dia seguinte...'
for i in (1,12): C[i]['sai']='chicote';C[i+1]['entra']='chicote'
C[12]['cima'].update(zoom=[1.0,1.1],cx=.55,cy=.2);C[12]['baixo'].update(zoom=[1.2,1.42],cx=.5,cy=.36)
C[12]['sons']=[{"arquivo":"../v4/kb0.wav","a":[0,.8],"t":.35,"ganho":-1}]
C[13]['sons'][0]={"arquivo":"../v4/kb0.wav","a":[.84,2.1],"t":.4,"ganho":0}
v0=5.85;C[13]['palavras']=[[round(v0+(.4+a-.84)*.8,2),round(v0+(.4+b-.84)*.8,2),t,f] for a,b,t,f in [(.88,1.16,'agora',0),(1.16,1.36,'é',0),(1.36,1.42,'a',0),(1.42,1.6,'minha',1),(1.6,1.94,'vez!',1)]]
pl['selos']=[[0,2.84,'parte 1|demitido por gravar este vídeo']];pl['crf']=21
json.dump(pl,open('plano-v4.json','w'),ensure_ascii=False,indent=1)
