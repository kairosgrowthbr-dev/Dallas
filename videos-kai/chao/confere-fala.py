# compara o que se ouve no áudio final com o roteiro
import json,re,sys,subprocess,difflib,numpy as np
from faster_whisper import WhisperModel
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
m=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=3); s,_=m.transcribe(a,language="pt",beam_size=5,vad_filter=False,condition_on_previous_text=False); o=" ".join(x.text.strip() for x in s)
n=lambda t:[{"50":"cinquenta","500":"quinhentos","5":"cinco","12":"doze","30":"trinta","13":"treze","1":"um","r":""}.get(w,w) for w in re.sub(r"[^a-zà-ú0-9 ]"," ",t.lower()).split()]
R=n(" ".join(f[2].replace("*","").replace("|","") for f in json.load(open("roteiro.json"))["falas"])); O=[w for w in n(o) if w]
print(sys.argv[1],"igual ao roteiro:",round(difflib.SequenceMatcher(None,R,O,autojunk=False).ratio()*100,1),"%"); 
for t,i,j,k,l in difflib.SequenceMatcher(None,R,O,autojunk=False).get_opcodes():
    if t!="equal": print("  roteiro:"," ".join(R[max(0,i-1):j+1]),"| ouvi:"," ".join(O[max(0,k-1):l+1]))
