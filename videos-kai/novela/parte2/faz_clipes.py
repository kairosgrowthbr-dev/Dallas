import sys;from casa import *;from efeitos import *
BOX=(270,440,830,800);V=(255,50,60);VF=(66,8,14);G=(60,255,110);GF=(8,50,22)
def magno(Q,txt):
    P=acha_ouro(Q,quadros('c8',[53])[0]);r=[];pi=pilula(txt,118,V,VF,1.5,400)
    for x,(px,py,v) in zip(Q,P): r.append((x,pi,px+183,py+108))
    return r
def f1():
    n=int(1.95*FPS);grava('s3.mp4',quadros('c3',caminho('v_m1.wav',n,.1,'c3',0,82)))
def f2():
    n=int(4.75*FPS);grava('s5.mp4',quadros('c9',caminho('v_b1.wav',n,.1,'c9',27,134)),lambda x,i:avisos(x,i/24))
def f3():
    A=caminho('v_m2.wav',25,.1,'c8',4,28);B=caminho('v_m2.wav',47,.1-25/24,'c8',33,95,ini=34);grava('s6.mp4',quadros('c8',np.r_[A,B]))
    n=int(1.75*FPS);R=np.r_[np.arange(0,42)]%80;grava('s7b.mp4',quadros('c8',np.minimum(78+np.arange(n)//3,95)))
def f4():
    n=int(4.2*FPS);Q=magno(quadros('c8',caminho('v_m3.wav',n,.15,'c8',36,95)),'-R$ 900K');grava('s9.mp4',Q,lambda q,i:poe(noite(q[0],i/24,1),q[1],q[2],q[3]))
    n=int(3.2*FPS);Q=magno(quadros('c8',caminho('v_m4.wav',n,.15,'c8',36,95)),'-R$ 900K');grava('s10.mp4',Q,lambda q,i:poe(noite(q[0],i/24+5),q[1],q[2],q[3]))
def f5():
    for nome,cl,R in (('s11a.mp4','c7',np.minimum(61+np.arange(30)*.55,79).astype(int)),('s11b.mp4','c9',caminho('v_b2.wav',int(3.1*FPS),-2.2,'c9',106,133,ini=112))):
        Q=quadros(cl,R);P=acha(Q,'verde',(330,120,1060,560));print(P[0])
        def f(x,i,P=P):
            cx,cy,w,h,a=P[i];return poe(x,pilula('R$ 300K',int(h*.97),G,GF,-a,w*1.0),cx,cy)
        grava(nome,Q,f)
{'1':f1,'2':f2,'3':f3,'4':f4,'5':f5}[sys.argv[1]]()
