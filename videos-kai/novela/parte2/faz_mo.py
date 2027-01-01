from boneco import *
n=int(4.95*FPS);b=env('v_o1.wav',n,.12)*.95;q=vida(n,3,np.clip(b-.05,0,1),1,(1.45,3.0),.6,5);o=vida(n,5,np.zeros(n),.6,(.9,2.2,4.1));
for i,e in enumerate(o): e['testa']=8*ss(i/FPS,3.7,4.1)
grava('s1.mp4',cam(n,(512,840,1.10),(432,800,1.72)),[(MO,q),(MA,o)])
n=int(3.45*FPS);b=env('v_a1.wav',n,.10)*.95;o=vida(n,8,b,1,(1.0,2.7),.4,9);q=vida(n,9,np.zeros(n),.6,(.6,2.0));grava('s2.mp4',cam(n,(655,790,1.42),(705,770,1.72)),[(MO,q),(MA,o)])
n=int(3.55*FPS);b=env('v_o2.wav',n,.10)*.95;q=vida(n,12,b,1.3,(.75,2.0),.6,7);o=vida(n,14,np.zeros(n),.6,(1.3,2.9));
for i,e in enumerate(o): e['testa']=8*ss(i/FPS,1.1,1.4)
grava('s7.mp4',cam(n,(415,800,1.50),(425,815,1.78)),[(MO,q),(MA,o)])
