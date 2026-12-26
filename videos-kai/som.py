# som.py vN  -> vN.json (tempos das falas, palavras e boca) e vN.wav (voz + música + sons)
import json, sys, subprocess, re, os, hashlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000; FPS = 30
V = sys.argv[1]
R = json.load(open("roteiros.json"))[V]
os.makedirs("cache", exist_ok=True)

# ---------- voz ----------
_k = _w = None
def modelos():
    global _k, _w
    if _k is None:
        from faster_whisper import WhisperModel
        _k = True
        _w = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=1)
    return _k, _w

def vozes(k):
    alex, santa, dora = [k.get_voice_style(x) for x in ("pm_alex", "pm_santa", "pf_dora")]
    return {"kai": dict(estilo=alex * 0.75 + dora * 0.25, vel=1.12, tom=1.13), "dono": dict(estilo=santa, vel=1.08, tom=0.96), "lara": dict(estilo=dora, vel=1.14, tom=1.05), "blu": dict(estilo=santa * 0.5 + alex * 0.5, vel=1.14, tom=0.9)}

def tempos(b, texto, w):
    a16 = resample_poly(b, 1, 3).astype(np.float32)
    seg, _ = w.transcribe(a16, language="pt", word_timestamps=True)
    ws = [(x.start, x.end) for s in seg for x in s.words]
    pal = texto.split(); dur = len(b) / SR
    if len(ws) == len(pal):
        return [[p, round(a, 3), round(min(e, dur), 3)] for p, (a, e) in zip(pal, ws)]
    ini = ws[0][0] if ws else 0; fim = min(dur, ws[-1][1]) if ws else dur
    pesos = [len(re.sub(r"[\W_]", "", p)) + 1.5 + (2 if p[-1] in ",.:?!" else 0) for p in pal]
    out = []; c = ini
    for p, x in zip(pal, pesos):
        d = (fim - ini) * x / sum(pesos); out.append([p, round(c, 3), round(c + d, 3)]); c += d
    return out

OUVIDO = {}
def limpa(s): return re.sub(r"[^a-zà-ú0-9 ]", "", s.lower()).split()
def fala(f):
    """A fala já gravada na voz nova (voz3/gera.py põe em cb/). Aqui só apara, mede as palavras e confere o que se ouve."""
    import difflib
    chave = hashlib.md5(json.dumps(["cb", f["q"], f["t"]], ensure_ascii=False).encode()).hexdigest()[:14]
    arq = f"cache/cb{chave}"; bruto = f"cb/{chave}.wav"
    if not os.path.exists(bruto): raise SystemExit(f"falta a voz de {V}:{f['id']}")
    if os.path.exists(arq + ".npy") and os.path.getmtime(arq + ".npy") >= os.path.getmtime(bruto):
        return np.load(arq + ".npy"), json.load(open(arq + ".json"))
    _, w = modelos()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", bruto, "-af", f"highpass=f=70,atempo={f.get('vel', 1.06)},aresample={SR}", "-ar", str(SR), "-ac", "1", f"_{V}b.wav"], check=True)
    b, _ = sf.read(f"_{V}b.wav", dtype="float32")
    seg, _ = w.transcribe(resample_poly(b, 1, 3).astype(np.float32), language="pt", word_timestamps=True)
    ws = [x for s in seg for x in s.words]
    if ws and len(b) / SR - ws[-1].end > 0.6: b = b[: int((ws[-1].end + 0.3) * SR)]   # sobra estranha no fim
    i = np.where(np.abs(b) > 0.008)[0]
    b = b[max(0, i[0] - int(.015 * SR)): min(len(b), i[-1] + int(.07 * SR))]
    b = b * np.minimum(np.arange(len(b)) / (.01 * SR), 1) * np.minimum((len(b) - np.arange(len(b))) / (.03 * SR), 1)
    p = tempos(b, f["t"], w)
    ouvido = " ".join(x.word.strip() for x in ws); nota = difflib.SequenceMatcher(None, limpa(f["t"]), limpa(ouvido)).ratio()
    if nota < 0.8: print(f"CONFERIR {V}:{f['id']} {nota:.2f} | {f['t']} | ouvido: {ouvido}")
    np.save(arq + ".npy", b.astype(np.float32)); json.dump(p, open(arq + ".json", "w"), ensure_ascii=False)
    return b.astype(np.float32), p

linha = []; t = 0.04
for f in R["falas"]:
    b, p = fala(f)
    linha.append(dict(id=f["id"], q=f["q"], t=f["t"], t0=round(t, 3), t1=round(t + len(b) / SR, 3), pal=[[x, round(a + t, 3), round(e + t, 3)] for x, a, e in p], som=b))
    t += len(b) / SR + f.get("p", 0.12)
DUR = round(t + 0.15, 3); N = int(DUR * SR)

faixas = {}
for l in linha:
    fx = faixas.setdefault(l["q"], np.zeros(N, np.float32)); i = int(l["t0"] * SR); fx[i:i + len(l["som"])] += l["som"][:N - i]
def rms(x): return float(np.sqrt(np.mean(x ** 2) + 1e-12))
for q, fx in faixas.items():
    ativo = np.abs(fx) > 0.01; fx *= 10 ** (-19 / 20) / rms(fx[ativo])
voz = sum(faixas.values()); voz = np.tanh(voz * 1.6) / 1.6 * 1.25

def boca(fx):
    q = SR // FPS; n = len(fx) // q
    e = np.sqrt(np.mean(fx[:n * q].reshape(n, q) ** 2, axis=1)); e = e / (np.percentile(e[e > 0.005], 80) + 1e-9)
    e = np.clip(e, 0, 1.25) / 1.25; s = e.copy()
    for i in range(1, n): s[i] = max(e[i], s[i - 1] * 0.55)   # abre rápido, fecha devagar
    return [round(float(x), 2) for x in s]

_T0 = {l["id"]: l["t0"] for l in linha}; _PT = {l["id"]: [x[1] for x in l["pal"]] for l in linha}
_dx = json.load(open("sfx.json")).get(V) if os.path.exists("sfx.json") else None
if _dx is None: _dx = [[l["id"], 0, "troca"] for l in linha[1:]]
SONS = [[round(_PT[o][min(int(d[1:]), len(_PT[o]) - 1)] if isinstance(d, str) else _T0[o] + d, 3), tipo] for o, d, tipo in _dx]
json.dump(dict(dur=DUR, sons=SONS, falas=[{k: v for k, v in l.items() if k != "som"} for l in linha], boca={q: boca(fx) for q, fx in faixas.items()}), open(f"{V}.json", "w"), ensure_ascii=False)
print(V, "dura", DUR, "s |", sum(len(l["pal"]) for l in linha), "palavras |", round(sum(len(l["pal"]) for l in linha) / DUR * 60), "por minuto")
if "--so-tempos" in sys.argv: sys.exit()

# ---------- música ----------
rng = np.random.default_rng(len(V) * 7 + int(V[1:]))
def nota(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, fc, o=2): return sosfilt(butter(o, fc, fs=SR, output="sos"), x)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, btype="high", fs=SR, output="sos"), x)
def tt(d): return np.arange(int(d * SR)) / SR
def ruido(d): return rng.standard_normal(int(d * SR))
ESC = [0, 2, 4, 5, 7, 9, 11]
def acorde(r):
    i = min(range(7), key=lambda j: abs(ESC[j] - r % 12)); base = r - r % 12
    return [base + ESC[i], base + ESC[(i + 2) % 7] + (12 if i + 2 >= 7 else 0), base + ESC[(i + 4) % 7] + (12 if i + 4 >= 7 else 0)]

def musica(dur, bpm, tons):
    n = int(dur * SR) + SR; E = np.zeros(n); D = np.zeros(n); bt = 60 / bpm
    def poe(x, quando, ge=1.0, gd=1.0):
        i = int(quando * SR)
        if i >= n: return
        j = min(n, i + len(x)); E[i:j] += x[:j - i] * ge; D[i:j] += x[:j - i] * gd
    x = tt(.32); bumbo = np.sin(2 * np.pi * (48 * x + (130 - 48) * .045 * (1 - np.exp(-x / .045)))) * np.exp(-x / .11)
    estalo = hp(ruido(.12), 1800) * np.exp(-tt(.12) / .03)
    chim = hp(ruido(.05), 8000) * np.exp(-tt(.05) / .012)
    for c in range(int(dur / (bt * 4)) + 1):
        t0 = c * bt * 4; ac = acorde(tons[c % len(tons)])
        x = tt(bt * 4 + .6); pad = sum(np.sign(np.sin(2 * np.pi * nota(m + 12) * x * d)) * .5 + np.sin(2 * np.pi * nota(m + 12) * x * d) for m in ac for d in (.997, 1.003))
        pad = lp(pad, 700) * np.minimum(x / .5, 1) * np.minimum((x[-1] - x) / .6, 1); poe(pad, t0, .030, .030)
        for k, b in enumerate([0, 1.5, 2, 3.5]):
            x = tt(bt * .9); g = np.sin(2 * np.pi * nota(ac[0] - 24) * x) + .3 * np.sin(4 * np.pi * nota(ac[0] - 24) * x); poe(g * np.exp(-x / .28) * np.minimum(x / .008, 1), t0 + b * bt, .17, .17)
        for b in (0, 2): poe(bumbo, t0 + b * bt, .5, .5)
        if c % 4 == 3: poe(bumbo, t0 + 3.5 * bt, .32, .32)
        for b in (1, 3): poe(estalo, t0 + b * bt, .10, .12)
        for h in range(8): poe(chim, t0 + h * bt / 2, .028 + .02 * (h % 2), .034 + .02 * (h % 2))
        seq = [0, 2, 1, 2, 0, 2, 1, 2, 0, 1, 2, 1, 0, 2, 1, 2]
        for s, q in enumerate(seq):
            if (c + s) % 5 == 4: continue
            m = ac[q] + 24; x = tt(.4); pl = (2 / np.pi) * np.arcsin(np.sin(2 * np.pi * nota(m) * x)) * np.exp(-x / .13); pl = lp(pl, 3200)
            lado = s % 2
            for eco, g in ((0, 1), (bt * .75, .38), (bt * 1.5, .15)):
                poe(pl, t0 + s * bt / 4 + eco, .045 * g * (1.3 - lado * .6), .045 * g * (.7 + lado * .6))
    return np.stack([E[:int(dur * SR)], D[:int(dur * SR)]], 1)

# ---------- sons de efeito ----------
def som(tipo):
    if tipo == "pop": x = tt(.11); return np.sin(2 * np.pi * (300 * x + 600 * .03 * (1 - np.exp(-x / .03)))) * np.exp(-x / .035) * .5
    if tipo == "troca": x = tt(.3); return lp(hp(ruido(.3), 700), 5000) * np.sin(np.pi * x / .3) ** 2 * .22
    if tipo == "clique": x = tt(.03); return (hp(ruido(.03), 3000) * .5 + np.sin(2 * np.pi * 2100 * x) * .5) * np.exp(-x / .006) * .4
    if tipo == "tecla": x = tt(.03); return hp(ruido(.03), 2500) * np.exp(-x / .005) * .22
    if tipo == "ding": x = tt(.7); return sum(np.sin(2 * np.pi * f * x) * g for f, g in ((1318, 1), (1976, .5), (2637, .25))) * np.exp(-x / .22) * .22
    if tipo == "certo": x = tt(.5); a = np.sin(2 * np.pi * 880 * x) * np.exp(-x / .09); b = np.sin(2 * np.pi * 1318 * x) * np.exp(-np.maximum(x - .09, 0) / .16) * (x > .09); return (a + b) * .25
    if tipo == "erro": x = tt(.3); f = np.where(x < .13, 185, 139); return lp(np.sign(np.sin(2 * np.pi * f * x)), 900) * np.minimum(x / .01, 1) * np.minimum((.3 - x) / .04, 1) * .2
    if tipo == "subida": x = tt(.7); return (hp(ruido(.7), 1200) * .25 + np.sin(2 * np.pi * (300 * x + 500 * x ** 2)) * .2) * (x / .7) ** 2 * .6
    if tipo == "baque": x = tt(.5); return (np.sin(2 * np.pi * (45 * x + 60 * .05 * (1 - np.exp(-x / .05)))) * np.exp(-x / .14) + lp(ruido(.5), 500) * np.exp(-x / .04) * .5) * .7
    if tipo == "vibra": x = tt(.55); return lp(np.sign(np.sin(2 * np.pi * 150 * x)), 500) * ((x % .19) < .12) * .2
    if tipo == "sobe": x = tt(.25); return np.sin(2 * np.pi * (500 * x + 1400 * x ** 2)) * np.sin(np.pi * x / .25) * .22
    if tipo == "impacto": x = tt(.9); return (np.sin(2 * np.pi * (34 * x + 90 * .07 * (1 - np.exp(-x / .07)))) * np.exp(-x / .28) + lp(ruido(.9), 900) * np.exp(-x / .07) * .6 + hp(ruido(.9), 4000) * np.exp(-x / .02) * .25) * .85
    if tipo == "whoosh": x = tt(.42); r = ruido(.42); k = x / .42; return (lp(hp(r, 300), 1200) * (1 - k) + lp(hp(r, 1500), 7000) * k) * np.sin(np.pi * k) ** 1.5 * .34
    if tipo == "brilho": x = tt(.6); return sum(np.sin(2 * np.pi * f * x) * np.exp(-np.maximum(x - i * .05, 0) / .12) * (x >= i * .05) for i, f in enumerate((1568, 1976, 2349, 3136))) * .09
    if tipo == "glitch": x = tt(.2); f = 90 + 900 * rng.random(len(x) // 400 + 1).repeat(400)[:len(x)]; return np.sign(np.sin(2 * np.pi * f * x)) * (ruido(.2) > -.3) * np.minimum((.2 - x) / .03, 1) * .1
    raise SystemExit("som desconhecido: " + tipo)

T0 = {l["id"]: l["t0"] for l in linha}; PALT = {l["id"]: [x[1] for x in l["pal"]] for l in linha}
deixas = json.load(open("sfx.json")).get(V) if os.path.exists("sfx.json") else None
if deixas is None: deixas = [[l["id"], 0, "troca"] for l in linha[1:]]
fxs = np.zeros((N, 2))
for onde, d, tipo in deixas:
    s = som(tipo); i = int((PALT[onde][min(int(d[1:]), len(PALT[onde]) - 1)] if isinstance(d, str) else T0[onde] + d) * SR)
    if 0 <= i < N: j = min(N, i + len(s)); fxs[i:j] += s[:j - i, None]

mus = musica(DUR, R["bpm"], R["tons"]); mus *= 10 ** (-31 / 20) / rms(mus)
q = SR // 100; ev = np.sqrt(np.mean(np.abs(voz[:N // q * q]).reshape(-1, q) ** 2, axis=1)); ev = np.repeat(lp(ev, 4, 1) if len(ev) > 30 else ev, q); ev = np.pad(ev, (0, N - len(ev)))
mus *= (1 - np.clip(ev / .09, 0, 1) * .4)[:, None]
fim = np.minimum((DUR - np.arange(N) / SR) / .5, 1).clip(0, 1); mus *= fim[:, None]
mix = voz[:, None] + mus + fxs * 0.8
mix = np.tanh(mix * 1.2) / 1.2
sf.write(f"{V}.wav", mix.astype(np.float32), SR)
print(V, "voz", round(20 * np.log10(rms(voz[np.abs(voz) > .01])), 1), "dB | música", round(20 * np.log10(rms(mus)), 1), "dB | pico", round(float(np.abs(mix).max()), 2))
