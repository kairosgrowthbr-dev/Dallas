# som5.py [vN]  -> vN.json (tempos das falas e palavras, marcas, sons, espectro para as barras) e vN.wav (voz + música + efeitos)
# A narração é UMA gravação só (roteiro5.json diz o arquivo e o tempo de cada palavra). Aqui ela é cortada entre as falas
# para ganhar as pausas pedidas, e a música é feita em numpy, com a virada ("uau") caindo num tempo forte.
import sys, json, subprocess, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

V = sys.argv[1] if len(sys.argv) > 1 else "v5"
SR, FPS = 48000, 30
R = json.load(open("roteiro5.json"))
rng = np.random.default_rng(55)

def lp(x, fc, o=2): return sosfilt(butter(o, fc, fs=SR, output="sos"), x)
def hp(x, fc, o=2): return sosfilt(butter(o, fc, btype="high", fs=SR, output="sos"), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], btype="band", fs=SR, output="sos"), x)
def tt(d): return np.arange(int(d * SR)) / SR
def ruido(d): return rng.standard_normal(int(d * SR))
def rms(x): return float(np.sqrt(np.mean(x ** 2) + 1e-12))
def nota(m): return 440 * 2 ** ((m - 69) / 12)

# ---------- voz: corta entre as falas e põe as pausas ----------
raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", R["voz"], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32).astype(np.float64)
raw = hp(raw, 60)
env = np.sqrt(np.convolve(raw ** 2, np.ones(480) / 480, mode="same"))
F = R["falas"]; cortes = [0]
for i in range(len(F) - 1):
    a = int((F[i]["pal"][-1][2] - 0.02) * SR); b = int((F[i + 1]["pal"][0][1] + 0.02) * SR); b = max(b, a + 480)
    cortes.append(a + int(np.argmin(env[a:b])))
cortes.append(len(raw))
t = R["inicio"]; pedacos = []; falas = []
for i, f in enumerate(F):
    seg = raw[cortes[i]:cortes[i + 1]].copy(); n = len(seg); r = int(0.006 * SR)
    seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r)
    d = t - cortes[i] / SR
    pal = [[w, round(a + d, 3), round(b + d, 3), k] for w, a, b, k in f["pal"]]
    falas.append(dict(id=f["id"], t0=pal[0][1], t1=pal[-1][2], pal=pal, ch=f["ch"]))
    pedacos.append((t, seg)); t += n / SR + f["pausa"]
DUR = round(falas[-1]["t1"] + R["fim"], 3); N = int(DUR * SR)
voz = np.zeros(N)
for q, seg in pedacos:
    i = int(q * SR); j = min(N, i + len(seg)); voz[i:j] += seg[:j - i]
ativo = np.abs(voz) > 0.01; voz *= 10 ** (-19 / 20) / rms(voz[ativo]); voz = np.tanh(voz * 1.5) / 1.5 * 1.2

# ---------- marcas e sons ----------
FT = {f["id"]: f for f in falas}
def quando(ref, d=0.0):
    if ":" in ref: i, p = ref.split(":p"); return FT[i]["pal"][int(p)][1] + d
    return FT[ref]["t0"] + d
M = {k: round(quando(*v), 3) for k, v in R["marcas"].items()}
NS = 7  # degraus da escada
M["sobe0"] = round(M["degrau"] + 0.02, 3); M["sobe1"] = round(M["uau"] - 0.1, 3)
SONS = [[round(M[m] + d, 3), tipo] for m, d, tipo in R["sons"]]
for j in range(1, NS): SONS.append([round(M["sobe0"] + j / (NS - 1) * (M["sobe1"] - M["sobe0"]), 3), "passo" if j < NS - 1 else "clique"])
SONS.sort()

# ---------- música ----------
bt = 60 / R["bpm"]; comp = 4 * bt
tW, tS = M["uau"], M["sozinho"]
c0 = tW - np.ceil(tW / comp) * comp           # o "uau" cai no primeiro tempo de um compasso
PROG = [(38, [38, 41, 45]), (34, [34, 38, 41]), (41, [41, 45, 48]), (36, [36, 40, 43])]   # Dm, Bb, F, C
E = np.zeros(N + SR * 4); Dd = np.zeros(N + SR * 4)
def poe(x, q, ge=1.0, gd=None):
    gd = ge if gd is None else gd; i = int(q * SR)
    if i < 0: x = x[-i:]; i = 0
    if i >= len(E) or len(x) == 0: return
    j = min(len(E), i + len(x)); E[i:j] += x[:j - i] * ge; Dd[i:j] += x[:j - i] * gd
def serra(f, x, det=0.0): ph = (f * (1 + det) * x) % 1; return 2 * ph - 1
def bumbo(g=1.0): x = tt(.4); return np.sin(2 * np.pi * (44 * x + (120 - 44) * .05 * (1 - np.exp(-x / .05)))) * np.exp(-x / .14) * g
def palma(): x = tt(.22); return bp(ruido(.22), 900, 4200) * np.exp(-x / .05) * .55
def chim(d=.05): x = tt(d); return hp(ruido(d), 7500) * np.exp(-x / (d / 4))
def tique(): x = tt(.05); return (np.sin(2 * np.pi * 1900 * x) * .6 + hp(ruido(.05), 4000) * .4) * np.exp(-x / .008)
def piano(m, d=1.6): x = tt(d); f = nota(m); y = sum(np.sin(2 * np.pi * f * h * x) * g for h, g in ((1, 1), (2, .45), (3, .2), (4, .08))); return y * np.exp(-x / (d / 3.2)) * np.minimum(x / .004, 1)
nc = int(np.ceil((DUR - c0) / comp)) + 1
for c in range(nc):
    q = c0 + c * comp; raiz, ac = PROG[c % 4]
    sec = 3 if q >= tW - 0.01 else 2 if q >= tS - comp * 0.5 else 1
    sub = np.clip((q - tS) / max(tW - tS, 1e-3), 0, 1) if sec == 2 else 0
    x = tt(comp + 1.2)
    # cama grave: serras desafinadas, filtro fechado no começo e aberto depois da virada
    corte = {1: 320, 2: 420 + 900 * sub, 3: 2600}[sec]; g = {1: .5, 2: .55 + .2 * sub, 3: .95}[sec]
    notas = [raiz + 12, ac[2] + 12] + ([ac[1] + 24] if sec > 1 else []) + ([ac[0] + 36, ac[2] + 24] if sec == 3 else [])
    for lado, det in ((0, -0.004), (1, 0.004)):
        cama = sum(serra(nota(m), x, det) + serra(nota(m), x, -det * 1.7) for m in notas) / len(notas)
        cama = lp(cama, corte) * np.minimum(x / .7, 1) * np.minimum((x[-1] - x) / 1.1, 1)
        poe(cama, q, g * (1 if lado == 0 else 0), g * (1 if lado == 1 else 0))
    # sub grave
    xb = tt(comp); poe(np.sin(2 * np.pi * nota(raiz - 12 if raiz > 36 else raiz) * xb) * np.minimum(xb / .05, 1) * np.minimum((comp - xb) / .3, 1), q, .5 if sec < 3 else .62)
    if sec == 1:
        for b in (0, 0.42): poe(bumbo(.8 if b == 0 else .5), q + b * bt, .42)          # coração
        poe(piano(ac[2] + 36, 2.6), q + 2 * bt, .10, .16); poe(piano(ac[0] + 48, 2.2), q + 3.5 * bt, .05, .03)
    elif sec == 2:
        for b in range(4): poe(bumbo(), q + b * bt, .34 + .3 * sub)
        for h in range(8): poe(tique(), q + h * bt / 2, .05 + .05 * sub, .07 + .05 * sub)     # relógio
        for s8 in range(8): poe(piano(ac[s8 % 3] + 36, .9), q + s8 * bt / 2, .05 + .05 * sub, .04 + .06 * sub)
    else:
        for b in (0, 2, 2.5): poe(bumbo(), q + b * bt, .78)
        for b in (1, 3): poe(palma(), q + b * bt, .30, .34)
        for h in range(8): poe(chim(), q + h * bt / 2, .05 + .03 * (h % 2), .06 + .03 * (h % 2))
        seq = [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 2, 1, 0, 2]
        for s16, k in enumerate(seq): poe(piano(ac[k] + 36 + (12 if s16 % 4 == 3 else 0), .7), q + s16 * bt / 4, .085 * (1.2 - .4 * (s16 % 2)), .085 * (.8 + .4 * (s16 % 2)))
        poe(piano(ac[2] + 48, 3.0), q, .12)
# subida até a virada + prato
d = 2.6; x = tt(d); sub_ = (hp(ruido(d), 900) * .5 + np.sin(2 * np.pi * (140 * x + 190 * x ** 2)) * .25) * (x / d) ** 2.4
poe(sub_, tW - d, .34, .34)
x = tt(3.2); prato = hp(ruido(3.2), 3500) * np.exp(-x / .9); poe(prato, tW, .22, .26)
mus = np.stack([E[:N], Dd[:N]], 1); mus *= 10 ** (-27 / 20) / rms(mus)
tx_ = np.arange(N) / SR
ganho = np.where(tx_ < tS, .78, np.where(tx_ < tW, .78 + .34 * (tx_ - tS) / max(tW - tS, 1e-3), 1.3)); ganho *= np.minimum(tx_ / .25, 1) * np.clip((DUR - tx_) / .9, 0, 1)
q100 = SR // 100; ev = np.sqrt(np.mean(np.abs(voz[:N // q100 * q100]).reshape(-1, q100) ** 2, axis=1)); ev = np.repeat(lp(ev, 4, 1), q100); ev = np.pad(ev, (0, N - len(ev)))
mus *= (ganho * (1 - np.clip(ev / .09, 0, 1) * .38))[:, None]

# ---------- efeitos ----------
def som(tipo):
    if tipo == "pop": x = tt(.12); return np.sin(2 * np.pi * (280 * x + 620 * .03 * (1 - np.exp(-x / .03)))) * np.exp(-x / .04) * .5
    if tipo == "clique": x = tt(.035); return (hp(ruido(.035), 3000) * .5 + np.sin(2 * np.pi * 2100 * x) * .5) * np.exp(-x / .006) * .38
    if tipo == "tecla": x = tt(.03); return hp(ruido(.03), 2500) * np.exp(-x / .005) * .22
    if tipo == "passo": x = tt(.09); return (np.sin(2 * np.pi * (150 * x + 90 * .02 * (1 - np.exp(-x / .02)))) * .8 + lp(ruido(.09), 1800) * .25) * np.exp(-x / .025) * .5
    if tipo == "ding": x = tt(.9); return sum(np.sin(2 * np.pi * f * x) * g for f, g in ((1175, 1), (1760, .5), (2349, .25))) * np.exp(-x / .26) * .22
    if tipo == "erro": x = tt(.3); f = np.where(x < .13, 185, 139); return lp(np.sign(np.sin(2 * np.pi * f * x)), 900) * np.minimum(x / .01, 1) * np.minimum((.3 - x) / .04, 1) * .17
    if tipo == "riso": x = tt(.26); f = np.where(x < .12, 520, 430); return lp(np.sign(np.sin(2 * np.pi * f * x)), 1500) * ((x % .13) < .08) * np.exp(-x / .2) * .09
    if tipo == "sobe": x = tt(.4); return np.sin(2 * np.pi * (300 * x + 900 * x ** 2)) * np.sin(np.pi * x / .4) * .2
    if tipo == "pulo": x = tt(.22); return np.sin(2 * np.pi * (260 * x + 1100 * x ** 2)) * np.sin(np.pi * x / .22) ** 1.5 * .2
    if tipo == "whoosh": x = tt(.5); cf = 400 + 5000 * np.sin(np.pi * x / .5) ** 2; y = ruido(.5); z = np.zeros_like(y); st = 0.0
    if tipo == "whoosh":
        a = np.clip(2 * np.pi * cf / SR, 0, 1)
        for i in range(len(y)): st += a[i] * (y[i] - st); z[i] = st
        return hp(z, 250) * np.sin(np.pi * x / .5) ** 2 * .5
    if tipo == "baque": x = tt(.7); return (np.sin(2 * np.pi * (40 * x + 70 * .06 * (1 - np.exp(-x / .06)))) * np.exp(-x / .2) + lp(ruido(.7), 500) * np.exp(-x / .05) * .5) * .75
    if tipo == "baque2": x = tt(.3); return (np.sin(2 * np.pi * (60 * x + 80 * .04 * (1 - np.exp(-x / .04)))) * np.exp(-x / .08) + lp(ruido(.3), 900) * np.exp(-x / .025) * .4) * .5
    if tipo == "glitch":
        x = tt(.16); y = np.sign(np.sin(2 * np.pi * (90 + 2400 * (np.floor(x * 60) * 0.618 % 1)) * x)) * ((np.floor(x * 45) % 3) > 0); return lp(y, 5000) * .16
    if tipo == "impacto":
        x = tt(2.4); boom = np.sin(2 * np.pi * (34 * x + 90 * .09 * (1 - np.exp(-x / .09)))) * np.exp(-x / .55)
        return boom * 1.0 + lp(ruido(2.4), 700) * np.exp(-x / .12) * .6 + hp(ruido(2.4), 2500) * np.exp(-x / .5) * .12
    if tipo == "brilho":
        x = tt(1.6); y = np.zeros_like(x)
        for k in range(14): f = nota(74 + [0, 3, 7, 10, 12, 15, 19][k % 7] + 12 * (k % 2)); a = k * .045; e = np.exp(-np.maximum(x - a, 0) / .35) * (x >= a); y += np.sin(2 * np.pi * f * x) * e
        return y * .035
    raise SystemExit("som desconhecido: " + tipo)
fxs = np.zeros((N, 2)); cache = {}
for q, tipo in SONS:
    s = cache.get(tipo); s = som(tipo) if s is None else s; cache[tipo] = s; i = int(q * SR)
    if 0 <= i < N: j = min(N, i + len(s)); pan = 0.5 + 0.18 * np.sin(i * 0.37); fxs[i:j, 0] += s[:j - i] * (1.15 - pan * .3); fxs[i:j, 1] += s[:j - i] * (.85 + pan * .3)

mix = voz[:, None] + mus + fxs * 0.85
mix = np.tanh(mix * 1.15) / 1.15
sf.write(f"{V}.wav", mix.astype(np.float32), SR)

# ---------- o que as barras leem: espectro do som final, 30 vezes por segundo ----------
mono = mix.mean(1); NB = 40; win = 4096; nq = int(DUR * FPS) + 1
bordas = np.geomspace(45, 9000, NB + 1); fr = np.fft.rfftfreq(win, 1 / SR); jan = np.hanning(win)
esp = np.zeros((nq, NB)); pad_ = np.pad(mono, (win // 2, win // 2))
for n in range(nq):
    i = int(n / FPS * SR); mag = np.abs(np.fft.rfft(pad_[i:i + win] * jan))
    for b in range(NB):
        m = mag[(fr >= bordas[b]) & (fr < bordas[b + 1])]; esp[n, b] = 20 * np.log10((m.mean() if len(m) else 0) + 1e-6)
lo = np.percentile(esp, 12, axis=0); hi = np.percentile(esp, 99, axis=0)
esp = np.clip((esp - lo) / (hi - lo + 1e-6), 0, 1)
for n in range(1, nq): esp[n] = np.maximum(esp[n], esp[n - 1] * 0.82)
nv = np.array([rms(voz[int(n / FPS * SR): int((n + 1) / FPS * SR)]) if int(n / FPS * SR) < N else 0 for n in range(nq)]); nv = np.clip(nv / (np.percentile(nv, 95) + 1e-9), 0, 1)
for n in range(1, nq): nv[n] = max(nv[n], nv[n - 1] * 0.7)

json.dump(dict(dur=DUR, falas=falas, m=M, sons=SONS, ns=NS, esp=["".join(f"{int(v * 99):02d}" for v in l) for l in esp], nv=[round(float(v), 2) for v in nv]), open(f"{V}.json", "w"), ensure_ascii=False)
pal = sum(len(f["pal"]) for f in falas)
print(V, "dura", DUR, "s |", pal, "palavras |", round(pal / (falas[-1]["t1"] - falas[0]["t0"]) * 60), "por minuto | uau em", tW)
print("voz", round(20 * np.log10(rms(voz[np.abs(voz) > .01])), 1), "dB | música", round(20 * np.log10(rms(mus)), 1), "dB | pico", round(float(np.abs(mix).max()), 2))
for k in ("t2", "t3", "deixa", "tent1", "tent2", "tent3", "sozinho", "degrau", "uau", "mesmos", "sorte", "nao", "foi", "t12"): print(" ", k, M[k], end="")
print()
