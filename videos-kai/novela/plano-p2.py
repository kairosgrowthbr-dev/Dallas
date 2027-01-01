import json
M=json.load(open('p2n/med.json'));tempo=dict(o1=1.10,a1=1.05,b1=1.06,m3=1.10,m1=1,m2=1.05,o2=1.06,m4=1,b2=1)
T=dict(o1='menino ficou sabendo o beto que o patrão demitiu* viralizou*',a1='mentira* e a loja aqui vazia* desse jeito',m1='cadê* os clientes* dessa loja',b1='fala galera dia dois sem patrão* e hoje já caiu mais 20 mil* na conta',m2='esse abacate* tá ganhando mais do que eu*',o2='quer saber eu me demito* vou trabalhar com o beto*',m3='três meses sem vender nada* amanhã o banco* toma a_loja',m4='alô beto* eu preciso* de você*',b2='patrão* eu avisei* que esse dia ia chegar*')
def pal(k,t0,a=0,b=99):
    ws=[w for w in M[k+'.wav'] if any(c.isalnum() for c in w[2])];ts=T[k].split();assert len(ws)==len(ts),(k,ws,ts);o=[]
    for (x,y,_),t in zip(ws,ts):
        x,y=x/tempo[k]+t0,y/tempo[k]+t0
        if a<=x<b: o.append([round(x,2),round(y,2),t.strip('*').replace('_',' '),1 if t.endswith('*') else 0])
    return o
def c(arq,d,pl,sons,**k): return dict(arquivo=f'../p2n/{arq}.mp4',v=[0,d],mudo=True,cx=k.pop('cx',.5),cy=k.pop('cy',.32),zoom=k.pop('zoom',[1,1]),palavras=pl,sons=sons,**k)
def v(k,t,g=0): return dict(arquivo=f'../p2n/v_{k}.wav',a=[0,9],t=t,ganho=g)
def amb(n,d,g): return dict(arquivo=f'../sfx/{n}.wav',a=[0,d],t=0,ganho=g,voz=False,nivelar=False)
C=[
c('s1',4.9,pal('o1',.12),[v('o1',.12),amb('amb-loja',8.3,-9)],sfx=[[.05,'batida',-13],[4.05,'impacto',-13]]),
c('s2',3.4,pal('a1',.10),[v('a1',.10)]),
c('s3',1.9,pal('m1',.10),[v('m1',.10),amb('amb-loja',1.9,-10)],zoom=[1.17,1.30],cx=1.0,cy=.27,sfx=[[.02,'impacto',-12]]),
dict(tipo='cartao',texto='enquanto isso...',dur=1.2,fundo=dict(arquivo='../p2n/s5.mp4',t=0)),
c('s5',4.7,pal('b1',.10),[v('b1',.10),amb('amb-manha',4.7,-11)],zoom=[1.0,1.13],cx=.55,cy=.25,sfx=[[.5,'plim',-12],[.95,'plim',-14],[1.5,'plim',-13],[2.1,'plim',-14],[2.6,'plim',-13],[3.1,'plim',-12],[3.6,'plim',-14]],sai='chicote'),
c('s6',3.0,pal('m2',.10),[v('m2',.10),amb('amb-escritorio',3,-12)],zoom=[1.0,1.32],cx=.5,cy=.36,entra='chicote',sfx=[[1.12,'impacto',-11]]),
c('s7',1.78,pal('o2',.10,0,1.78),[v('o2',.10),amb('amb-loja',3.5,-10)]),
dict(tipo='dividido',dur=1.72,cima=dict(arquivo='../p2n/s7.mp4',v=[1.78,3.5],zoom=[1.0,1.05],cx=.5,cy=.36),baixo=dict(arquivo='../p2n/s7b.mp4',v=[0,1.72],zoom=[1.25,1.42],cx=.5,cy=.36),palavras=pal('o2',.10-1.78,0,9)),
dict(tipo='cartao',texto='três meses depois...',dur=1.45,fundo=dict(arquivo='../p2n/s9.mp4',t=0),sfx=[[.25,'trovao',-9]]),
c('s9',4.1,pal('m3',.15),[v('m3',.15),amb('chuva',7.2,-9)],zoom=[1.0,1.18],cy=.36,sfx=[[.9,'trovao',-13],[3.1,'trovao',-15]]),
c('s10',3.1,pal('m4',.15),[v('m4',.15,1)],zoom=[1.42,1.62],cx=.5,cy=.38,sfx=[[1.35,'grave',-14]]),
c('s11a',1.2,pal('b2',.12,0,1.2),[dict(arquivo='../p2n/v_b2.wav',a=[0,1.0],t=.12,ganho=1),amb('amb-manha',4.2,-12)],zoom=[1.12,1.26],cx=.6,cy=.22,sfx=[[.03,'impacto',-10]]),
c('s11b',2.95,pal('b2',-2.2,0,9),[dict(arquivo='../p2n/v_b2.wav',a=[2.2,5.2],t=0,ganho=0)],zoom=[1.05,1.25],cx=.58,cy=.24,sai='preto'),
dict(tipo='final',dur=2.8,fundo=dict(arquivo='../p2n/s11b.mp4',t=2.6),sfx=[[.02,'batida',-9]],linhas=[dict(texto='continua...',tam=96,y=.45,t=.15),dict(texto='comente PARTE 3',tam=76,y=.535,t=.6,cor=[255,222,40],forte=True)])]
json.dump(dict(fps=24,crf=20,lufs=-14,selos=[[0,2.8,'parte 2|demitido por gravar este vídeo']],musica='trilha-parte2.wav',musica_inicio=0,musica_ganho=-7,musica_abaixa=-7,musica_trechos=[],cenas=C),open('plano-p2v4.json','w'),ensure_ascii=False,indent=1)