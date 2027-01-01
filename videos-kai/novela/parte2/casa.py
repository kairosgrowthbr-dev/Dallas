# casa.py: refaz a fala de um clipe. Escolhe quadro a quadro o ponto do clipe cuja boca combina com a voz nova, andando sempre de leve.
import numpy as np,subprocess
from boneco import env,FPS
def caminho(voz,n,t0,clipe,a,b,ini=None,fim=None):
    tot=int(float(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f'../clipes/{clipe}.mp4'],capture_output=True,text=True).stdout.strip(',\n')))
    O=env(f'../clipes/{clipe}.wav',tot);E=env(voz,n,t0) if isinstance(voz,str) else voz
    S=np.arange(a,b+1);C=np.full((n,len(S)),1e9);B=np.zeros((n,len(S)),int);P={1:0,0:.20,2:.12,-1:.30,3:.5,-2:.45}
    loc=2.2*(E[:,None]-O[S][None])**2
    C[0]=loc[0]+(0 if ini is None else .02*np.abs(S-ini))
    # ficar parado mais de 2 quadros custa caro: controla pelo passo medio
    for t in range(1,n):
        for d,c in P.items():
            p=np.arange(len(S))-d;ok=(p>=0)&(p<len(S));v=np.where(ok,C[t-1][np.clip(p,0,len(S)-1)]+c,1e9);m=v<C[t];C[t][m]=v[m];B[t][m]=np.clip(p,0,len(S)-1)[m]
        C[t]+=loc[t]
    k=int(np.argmin(C[-1]));R=[k]
    for t in range(n-1,0,-1): k=B[t][k];R.append(k)
    R=S[R[::-1]];d=np.diff(R);print(clipe,n,'erro medio %.2f'%np.abs(E-O[R]).mean(),'corr %.2f'%np.corrcoef(E,O[R])[0,1],'passos',{int(x):int((d==x).sum()) for x in np.unique(d)});return R
def quadros(clipe,R):
    W,H=1080,1920;p=subprocess.Popen(['ffmpeg','-v','error','-i',f'../clipes/{clipe}.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE);q={};need=set(int(x) for x in R);i=0
    while i<=max(need):
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3: break
        if i in need: q[i]=np.frombuffer(b,'u1').reshape(H,W,3)
        i+=1
    p.kill();return [q[int(x)] for x in R]
def grava(nome,Q,f=None):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-crf','12','-preset','fast','-pix_fmt','yuv420p',nome],stdin=subprocess.PIPE)
    for i,x in enumerate(Q): p.stdin.write((f(x,i) if f else x).tobytes())
    p.stdin.close();p.wait();print(nome,len(Q))
if __name__=='__main__':
    n=int(1.95*FPS);caminho('v_m1.wav',n,.1,'c3',0,82)
    n=int(4.75*FPS);caminho('v_b1.wav',n,.1,'c9',27,134)
    n=26;caminho('v_m2.wav',n,.1,'c8',4,28);n=46;caminho('v_m2.wav',n,.1-26/24,'c8',33,95)
    n=int(4.2*FPS);caminho('v_m3.wav',n,.15,'c8',33,95)
    n=int(3.2*FPS);caminho('v_m4.wav',n,.15,'c8',33,95)
