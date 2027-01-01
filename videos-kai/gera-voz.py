# gera.py v1 v2 ... [--refazer id,id]  -> ../vid/cb/<chave>.wav  (uma fala por arquivo, voz nova)
import sys, json, os, hashlib, time, torch, torchaudio as ta
torch.set_num_threads(4)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
VOZ = {"kai": ("cadu", 0.7), "dono": ("faber", 0.75), "lara": ("pf_dora", 0.7), "blu": ("pm_santa", 0.7)}
R = json.load(open("../vid/roteiros.json")); os.makedirs("../vid/cb", exist_ok=True)
refazer = set(); vs = []
for a in sys.argv[1:]:
    if a.startswith("--refazer="): refazer = set(a.split("=")[1].split(","))
    else: vs.append(a)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for v in vs:
    for f in R[v]["falas"]:
        chave = hashlib.md5(json.dumps(["cb", f["q"], f["t"]], ensure_ascii=False).encode()).hexdigest()[:14]
        arq = f"../vid/cb/{chave}.wav"; marca = f"{v}:{f['id']}"
        if os.path.exists(arq) and marca not in refazer: continue
        n = 1
        while os.path.exists(f"{arq}.{n}"): n += 1
        if os.path.exists(arq): os.rename(arq, f"{arq}.{n}")
        ref, ex = VOZ[f["q"]]; torch.manual_seed(int(chave[:6], 16) + n * 101)
        t = time.time(); w = m.generate(f.get("fala", f["t"]), language_id="pt", audio_prompt_path=f"ref/{ref}.wav", exaggeration=ex, cfg_weight=0.4)
        ta.save(arq, w, m.sr); print(marca, round(time.time() - t), "s ->", round(w.shape[-1] / m.sr, 2), "s", flush=True)
print("FIM", flush=True)
