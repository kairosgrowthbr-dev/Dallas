# falas.py: corta as falas de cada personagem e guarda o tempo de cada palavra (falas/falas.json e falas/<id>.wav)
import json, os, subprocess
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'falas')
L={
'beto':[('b0',0.0,1.62,'agora .08 .44|é .48 .51|a .53 .56|minha .64 .88|vez .96 1.48'),
 ('b1',2.58,5.05,'dia 2.64 2.8|dois 2.96 3.08|sem 3.12 3.28|patrão 3.4 3.88|bora 4 4.16|gravar 4.24 4.4|mais 4.48 4.64|um 4.72 4.92'),
 ('b2',5.5,6.5,'patrão 5.89 6.36'),
 ('b3',7.06,8.2,'o 7.11 7.12|que 7.16 7.2|o 7.24 7.28|senhor 7.32 7.52|quer 7.6 7.68|aqui 7.72 8.04'),
 ('b4',8.95,11.35,'ensino 9.01 9.52|mas 9.68 9.76|agora 9.92 10.16|a 10.2 10.24|conversa 10.32 10.68|é 10.72 10.76|outra 10.8 11.16'),
 ('b5',11.88,13.36,'metade 11.92 12.48|da 12.56 12.64|loja 12.72 13.22'),
 ('b6',13.87,16.05,'vai 13.92 14.36|e 14.48 14.56|vai 14.64 14.72|voltar 14.8 15.12|pedindo 15.2 15.88'),
 ('b7',16.2,18.62,'olha 17.04 17.15|a 17.17 17.2|dancinha 17.24 17.6|do 17.68 17.76|patrão 17.88 18.44'),
 ('b8',19.05,21.25,'amanhã 19.09 19.72|então 19.92 20.16|chegou 20.24 20.48|a 20.52 20.56|hora 20.64 21.08'),
 ('b9',21.32,23.98,'fechado 21.36 21.96|sócio 22 22.52|agora 22.56 22.8|segura 22.88 23.12|o 23.16 23.2|celular 23.28 23.84'),
 ('b10',24.04,26.6,'gravando 24.08 24.48|em 24.6 24.72|três 24.84 25.4|dois 25.44 26.19|um 26.29 26.44'),
 ('b11',26.92,29.12,'viu 26.96 27.17|patrão 27.23 27.8|vídeo 27.84 28.08|paga 28.12 28.24|a 28.32 28.36|conta 28.4 28.68|sim 28.72 29.1')],
'magno':[('m1',0.0,1.95,'cadê .22 .32|os .4 .48|clientes .68 .88|dessa .96 1.12|loja 1.2 1.76'),
 ('m2',3.18,5.5,'esse 3.25 3.32|abacate 3.36 3.84|tá 3.92 4|ganhando 4.05 4.4|mais 4.48 4.64|do 4.72 4.8|que 4.88 4.96|eu 5.04 5.32'),
 ('m3',6.66,8.3,'até 6.72 7|a 7.04 7.12|Mô 7.2 7.36|me 7.44 7.52|largou 7.68 8.12'),
 ('m4',9.22,11.85,'Beto 9.28 9.96|me 10.24 10.28|ensina 10.32 10.56|a 10.64 10.68|fazer 10.72 10.88|esses 11.04 11.2|vídeos 11.28 11.7'),
 ('m5',12.74,13.75,'quanto 12.8 12.96|você 13.04 13.28|quer 13.44 13.62'),
 ('m6',14.4,18.3,'metade 15.22 15.96|nem 16 16.16|morto 16.32 16.92|eu 16.96 17.04|acho 17.16 17.28|outro 17.44 18.12'),
 ('m7',18.59,21.65,'achei 18.64 19.41|esse 19.47 19.56|guru 19.6 19.92|cobra 20.08 20.24|só 20.32 20.48|dez 20.6 20.72|mil 20.8 21.52'),
 ('m8',22.3,24.1,'isso 22.4 22.56|vai 22.64 22.8|mesmo 22.88 23.12|trazer 23.16 23.44|cliente 23.68 23.96'),
 ('m9',24.75,28.3,'doze 25.15 25.36|visualizações 25.52 26.52|eu 26.56 26.64|paguei 26.72 26.96|dez 27.04 27.28|mil 27.36 28.12'),
 ('m10',28.4,30.5,'perdi 28.64 29.2|tudo 29.28 30.16'),
 ('m11',30.5,34.6,'Beto 30.72 31.64|eu 31.68 31.76|aceito 31.88 32.68|metade 32.72 33.12|da 33.16 33.2|loja 33.28 33.44|é 33.52 33.56|sua 33.6 34.36'),
 ('m12',34.9,37.63,'cinco 34.96 35.36|milhões 35.44 35.92|de 36 36.08|visualizações 36.24 37.6'),
 ('m13',37.7,40.16,'eu 37.84 38.08|nunca 38.12 38.48|mais 38.56 38.8|rio 38.88 39.04|de 39.12 39.2|vídeo 39.28 39.52|nenhum 39.64 40.15')],
'mo':[('o1',0.0,4.4,'ficou .08 .32|sabendo .36 1.08|o 1.28 1.36|Beto 1.44 1.88|que 1.92 2|o 2.03 2.05|patrão 2.08 2.4|demitiu 2.48 3.08|viralizou 3.2 4.24'),
 ('o2',5.3,8.7,'patrão 5.74 6.16|eu 6.32 6.4|me 6.44 6.48|demito 6.56 7.2|vou 7.36 7.44|trabalhar 7.52 7.84|com 7.92 8|o 8.08 8.13|Beto 8.19 8.52'),
 ('o3',9.77,11.3,'será 9.82 9.88|que 9.92 10|ele 10.12 10.24|volta 10.32 10.68|Beto 10.72 11.14'),
 ('o4',12.35,15.12,'patrão 12.4 13.08|a 13.12 13.2|fila 13.28 13.44|tá 13.52 13.68|dobrando 13.84 14.24|a 14.27 14.29|esquina 14.32 15.1')],
'mamao':[('a1',0.0,4.0,'mentira .08 1.04|e 1.28 1.36|a 1.4 1.44|loja 1.52 1.68|aqui 1.76 2.48|vazia 2.52 2.96|desse 3.04 3.28|jeito 3.36 3.84'),
 ('a2',5.0,7.84,'Beto 5.11 5.52|o 5.92 5.96|banco 6 6.24|vai 6.27 6.32|tomar 6.4 6.64|a 6.67 6.69|loja 6.72 6.88|amanhã 6.96 7.8')],
'nanico':[('n1',0.0,3.45,'dança .29 .52|patrão .56 1.16|dancinha 1.28 1.84|sempre 2 2.4|viraliza 2.44 3.24'),
 ('n2',4.82,7.36,'faz 4.87 5.04|parte 5.12 5.49|patrão 5.52 6.19|o 6.21 6.24|algoritmo 6.32 6.8|é 6.84 6.88|assim 7 7.34')],
'gerente':[('g1',0.0,1.9,'o .08 .12|senhor .16 .48|tem .56 .64|até .72 1|meio-dia 1.04 1.76'),
 ('g2',3.45,5.6,'dívida 3.52 3.92|quitada 4.08 4.85|parabéns 4.91 5.58')]}
saida={}
for quem,ls in L.items():
    for i,a,b,ws in ls:
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-to',str(b),'-i',os.path.join(D,quem+'.mp3'),'-ac','1','-ar','48000',os.path.join(D,i+'.wav')],check=True)
        w=[]
        for x in ws.split('|'): t,p,q=x.rsplit(' ',2); w.append([round(float(p)-a,3),round(float(q)-a,3),t])
        saida[i]={'quem':quem,'dur':round(b-a,3),'palavras':w}
json.dump(saida,open(os.path.join(D,'falas.json'),'w'),ensure_ascii=False,indent=0); print(len(saida),'falas',round(sum(v['dur'] for v in saida.values()),1),'s')
