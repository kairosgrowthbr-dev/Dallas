# ouve.py clipe1.mp4 clipe2.mp4 ...  -> palavras com tempo, tom da voz e volume de cada clipe
import sys, subprocess, numpy as np, soundfile as sf, os
from faster_whisper import WhisperModel
M=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4)
def tom(a,sr):
    # tom médio da voz (autocorrelação em janelas com energia)
    f=[]; n=int(sr*0.04)
    for i in range(0,len(a)-n,n//2):
        x=a[i:i+n]
        if np.sqrt((x**2).mean())<0.02: continue
        x=x-x.mean(); c=np.correlate(x,x,'full')[n-1:]
        lo,hi=int(sr/400),int(sr/70); k=lo+np.argmax(c[lo:hi])
        if c[k]>0.4*c[0]: f.append(sr/k)
    return (np.median(f),np.percentile(f,20),np.percentile(f,80)) if f else (0,0,0)
for p in sys.argv[1:]:
    w=p[:-4]+'.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-vn','-ac','1','-ar','16000',w],check=True)
    a,sr=sf.read(w,dtype='float32')
    seg,_=M.transcribe(a,language='pt',word_timestamps=True)
    ws=[(x.start,x.end,x.word.strip()) for s in seg for x in s.words]
    t=tom(a,sr)
    print(os.path.basename(p),f"dur {len(a)/sr:.2f}s  pico {20*np.log10(abs(a).max()+1e-9):.1f} dB  tom {t[0]:.0f} Hz ({t[1]:.0f}-{t[2]:.0f})")
    print('  '+' '.join(f"{x[2]}[{x[0]:.2f}-{x[1]:.2f}]" for x in ws))
