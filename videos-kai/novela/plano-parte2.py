import json
F=json.load(open('falas/falas.json'))
def pal(id,t,m={},v0=0): return [[round(t+a,2),round(t+b,2),{**{},**m}.get(x,(x,0))[0]]+([m[x][1]] if x in m else []) for a,b,x in F[id]['palavras']]
def fala(id,t,v0=0,g=0): return {"arquivo":f"../falas/{id}.wav","a":[0,F[id]['dur']],"t":round(t-v0,3),"ganho":g}
def amb(n,d,g): return {"arquivo":f"../sfx/{n}.wav","a":[0,d],"t":0,"ganho":g,"voz":False,"nivelar":False}
def c(a,v,**k): return {"arquivo":a+".mp4","v":v,"mudo":True,"cx":.5,"cy":.35,"zoom":[1.0,1.08],**k}
C=[
c("p2_01",[0,4.75],zoom=[1.0,1.12],cy=.33,socos=[[3.35,1.12]],flash=[3.35],sai="chicote",palavras=pal("o1",.15,{"demitiu":("demitiu",1),"viralizou":("viralizou",3)}),sons=[fala("o1",.15),amb("amb-loja",4.7,-10)],sfx=[[0.05,"batida",-12],[3.35,"impacto",-8]]),
c("p2_02",[0,4.25],entra="chicote",zoom=[1.05,1.12],socos=[[.12,1.12]],tremor=[[.12,.3,8]],sai="flash",palavras=pal("a1",.12,{"mentira":("mentira",1),"vazia":("vazia",3)}),sons=[fala("a1",.12),amb("amb-loja",4.2,-12)]),
c("p2_03",[0,4.3],entra="flash",zoom=[1.0,1.06],cy=.3,suspense=[[.1,1.9,.55]],socos=[[1.95,1.22]],tremor=[[1.95,.5,12]],flash=[1.95],sai="preto",palavras=pal("m1",1.95,{"clientes":("clientes",1),"loja":("loja",3)}),sons=[fala("m1",1.95,g=1)],sfx=[[1.95,"impacto",-5]]),
{"tipo":"cartao","texto":"enquanto isso...","dur":1.45},
c("p2_04",[0,3.9],entra="flash",zoom=[1.0,1.1],socos=[[1.85,1.12]],sai="zoom",palavras=pal("b1",.45,{"patrão":("patrão",1),"gravar":("gravar",3)}),sons=[fala("b1",.45)],sfx=[[3.0,"plim",-10],[3.3,"plim",-11]]),
{"tipo":"dividido","dur":2.1,"entra":"zoom","sai":"chicote","cima":{"arquivo":"p2_06.mp4","v":[0,2.1],"zoom":[1.0,1.1],"cx":.5,"cy":.36},"baixo":{"arquivo":"p2_07.mp4","v":[0,2.1],"zoom":[1.0,1.12],"cx":.5,"cy":.36},"sons":[{"arquivo":"../falas/b7.wav","a":[0,.8],"t":.05,"ganho":-1},{"arquivo":"../falas/b7.wav","a":[0,.8],"t":.95,"ganho":-3}]},
c("p2_08",[0,4.35],entra="chicote",zoom=[1.0,1.08],cy=.3,suspense=[[.1,.95,.5]],socos=[[.97,1.15],[1.75,1.12]],flash=[.97],tremor=[[2.25,.4,14]],sai="chicote",palavras=pal("m2",1.75,{"abacate":("abacate",3),"eu":("eu?!",1)}),sons=[fala("m2",1.75,g=1),amb("amb-escritorio",4.3,-12)],sfx=[[.97,"impacto",-6],[2.25,"batida",-6]]),
c("p2_09",[0,4.55],entra="chicote",zoom=[1.0,1.1],cy=.33,socos=[[1.6,1.12]],flash=[1.6],sai="zoom",palavras=pal("o2",.35,{"demito":("demito",1),"Beto":("Beto",3)}),sons=[fala("o2",.35),amb("amb-loja",4.5,-12)],sfx=[[1.6,"impacto",-7]]),
c("p2_10",[0,2.75],entra="zoom",zoom=[1.0,1.12],sai="flash",sons=[{"arquivo":"../falas/b7.wav","a":[0,.8],"t":.3,"ganho":-2},{"arquivo":"../falas/b7.wav","a":[0,.8],"t":1.3,"ganho":-3}],sfx=[[.4,"plim",-9],[.7,"plim",-10]]),
c("p2_11",[0,3.95],entra="flash",zoom=[1.0,1.2],cy=.33,sai="preto",palavras=pal("m3",.9,{"largou":("largou",1)}),sons=[fala("m3",.9)],sfx=[[2.5,"grave",-9]]),
{"tipo":"cartao","texto":"três meses depois...","dur":1.55,"sfx":[[.3,"trovao",-9]]},
c("p2_12",[0,4.35],entra="preto",zoom=[1.0,1.14],cy=.33,suspense=[[2.4,4.35,.5]],sai="corte",sons=[amb("chuva",4.3,-8)],sfx=[[3.45,"plim",-3],[3.7,"plim",-5]]),
c("p2_12",[4.35,5.35],vel=.5,entra="corte",sai="flash",zoom=[1.9,2.1],cx=.33,cy=.33,suspense=[[4.35,5.3,.8]],sons=[amb("chuva",2.0,-8)],sfx=[[4.4,"subida",-8]]),
c("p2_13",[0,2.65],entra="flash",zoom=[1.0,1.06],cx=.62,cy=.33,socos=[[.84,1.25]],tremor=[[.84,.4,14]],flash=[.84],sai="preto",palavras=pal("b2",.45,{"patrão":("patrão?!",2)}),sons=[fala("b2",.45,g=1),amb("chuva",2.6,-9)],sfx=[[.84,"impacto",-4]]),
{"tipo":"final","dur":3.5,"fundo":{"arquivo":"p2_13.mp4","t":2.2},"sfx":[[.02,"batida",-9]],"linhas":[{"texto":"continua...","tam":96,"y":.45,"t":.15},{"texto":"comente PARTE 3","tam":76,"y":.535,"t":.7,"cor":[255,222,40],"forte":True}]}]
d=[x.get('dur') or (x['v'][1]-x['v'][0])/x.get('vel',1) for x in C]; ini=[sum(d[:i]) for i in range(len(d))]; T=sum(d); print('total',round(T,2),[round(x,1) for x in ini])
tr=[[ini[i],ini[i]+d[i],3] for i in (5,8)]+[[ini[11],ini[12]+d[12],-7]]
json.dump({"fps":24,"crf":19,"lufs":-16,"selos":[[0,2.84,"parte 2 · a fofoca"]],"musica":"trilha-parte2.wav","musica_inicio":0,"musica_ganho":-7,"musica_abaixa":-6,"musica_trechos":tr,"cenas":C},open('plano-parte2.json','w'),ensure_ascii=False,indent=1)
