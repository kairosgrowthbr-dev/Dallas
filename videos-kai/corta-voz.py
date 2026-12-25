# corta.py v1:kai v2:dono ...  -> corta cada gravação longa em uma fala por arquivo (../vid/cb/<chave>.wav)
import sys, json, hashlib, re, difflib, subprocess, os, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
SR = 44100; R = json.load(open("../vid/roteiros.json")); w = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
lim = lambda s: re.sub(r"[^a-zà-ú0-9]", "", s.lower())
for alvo in sys.argv[1:]:
    v, q = alvo.split(":"); falas = [f for f in R[v]["falas"] if f["q"] == q]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{v}-{q}.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.float32); a16 = a[::1] ; 
    r16 = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{v}-{q}.mp3", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    seg, _ = w.transcribe(np.frombuffer(r16, dtype=np.float32), language="pt", word_timestamps=True)
    ws = [x for s in seg for x in s.words]; ouv = [lim(x.word) for x in ws]
    esp = []; dono = []
    for i, f in enumerate(falas):
        for p in f["t"].split(): esp.append(lim(p)); dono.append(i)
    ini = [None] * len(falas); fim = [None] * len(falas)
    for bl in difflib.SequenceMatcher(None, esp, ouv, autojunk=False).get_matching_blocks():
        for k in range(bl.size):
            i = dono[bl.a + k]; x = ws[bl.b + k]
            if ini[i] is None: ini[i] = x.start
            fim[i] = x.end
    falta = [falas[i]["id"] for i in range(len(falas)) if ini[i] is None]
    if falta: print("SEM ACHAR", alvo, falta); continue
    # o ponto de corte: o trecho mais silencioso entre o fim de uma fala e o começo da outra
    env = np.sqrt(np.convolve(a ** 2, np.ones(1323) / 1323, mode="same"))
    cortes = [0]
    for i in range(len(falas) - 1):
        lo = int(max(fim[i] - 0.12, 0) * SR); hi = int((ini[i + 1] + 0.12) * SR)
        if hi <= lo: hi = lo + 2205
        cortes.append(lo + int(np.argmin(env[lo:hi])))
    cortes.append(len(a))
    for i, f in enumerate(falas):
        ch = hashlib.md5(json.dumps(["cb", f["q"], f["t"]], ensure_ascii=False).encode()).hexdigest()[:14]
        sf.write(f"../vid/cb/{ch}.wav", a[cortes[i]:cortes[i + 1]], SR)
        print(alvo, f["id"], round((cortes[i + 1] - cortes[i]) / SR, 2), "s | folga antes", round(ini[i] - cortes[i] / SR, 2))
