import sys,json,numpy as np,soundfile as sf,subprocess
from faster_whisper import WhisperModel
M=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4)
def tons(a,sr):
    f=[];n=int(sr*.04)
    for i in range(0,len(a)-n,n//2):
        x=a[i:i+n]
        if np.sqrt((x**2).mean())<.02: continue
        x=x-x.mean();c=np.correlate(x,x,'full')[n-1:];lo,hi=int(sr/500),int(sr/70);k=lo+np.argmax(c[lo:hi])
        if c[k]>.45*c[0]: f.append(sr/k)
    return np.array(f or [0])
out={}
for p in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],stdout=subprocess.PIPE).stdout,'<f4')
    s,_=M.transcribe(a,language='pt',word_timestamps=True);w=[[round(x.start,2),round(x.end,2),x.word.strip()] for g in s for x in g.words]
    t=tons(a,16000);sm=12*np.log2(np.percentile(t,90)/max(1,np.percentile(t,10))) if t[0] else 0
    out[p]=w;print(p,f"{len(a)/16000:.2f}s tom {np.median(t):.0f}Hz variacao {sm:.1f} semitons");print('   ',' '.join(f"{x[2]}[{x[0]}-{x[1]}]" for x in w))
json.dump(out,open('/tmp/claude-0/s/741264037278/scratchpad/novela/v4/medidas.json','w'),ensure_ascii=False)
