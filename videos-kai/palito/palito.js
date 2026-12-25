// Motor "palito": bonecos de palito num palco escuro, com barras que dançam com o som.
// Tudo é desenhado a partir do tempo t (sem animação solta) e serve para qualquer proporção: W e H vêm da página.
let W = 1080, H = 1920, T = 0;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - cl(k), 3);
const ei = (k) => Math.pow(cl(k), 3);
const eio = (k) => ((k = cl(k)), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const volta = (k) => ((k = cl(k)), 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2));
const mola = (k) => ((k = cl(k)), k === 0 ? 0 : k === 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 10 - 0.75) * 2.094) + 1);
const A = (t, t0, d = 0.4) => cl((t - t0) / d);
const sn = Math.sin, cs = Math.cos, PI = Math.PI;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const entra = (t, t0, d = 0.4) => (t < t0 ? 0 : volta(A(t, t0, d)));
const some = (t, t1, d = 0.22) => 1 - eo(A(t, t1, d));
const vert = () => H > W;
/** Um valor para o vídeo em pé e outro para o deitado. */
const L = (v, h) => (H > W ? v : h);
const AMBAR = "#ffb02e", OURO = "#ffd27a";

let D = null, F = {}, ESP = [], CH = [];
function preparar(d) {
  D = d; F = {}; CH = [];
  for (const f of d.falas) { F[f.id] = f; f.ch.forEach((i0, n) => { const ws = f.pal.slice(i0, f.ch[n + 1] ?? f.pal.length); CH.push({ ws, a: ws[0][1], b: ws[ws.length - 1][2], gancho: f.id === "f1" }); }); }
  ESP = d.esp.map((l) => { const a = []; for (let i = 0; i < l.length; i += 2) a.push(+l.slice(i, i + 2) / 99); return a; });
}
const em = (id, d = 0) => F[id].t0 + d;
const pal = (id, n) => F[id].pal[Math.min(n, F[id].pal.length - 1)][1];
/** O instante de uma marca do roteiro (mais um atraso). */
const M = (k, d = 0) => D.m[k] + d;

// ---------- câmera ----------
// A "área" é a parte da tela onde a cena fica (abaixo da frase, acima do rodapé). Um plano é uma caixa do mundo
// (x0..x1, y0 em cima e negativo, y1 embaixo) que a câmera encaixa nessa área.
let CAM = { x: 0, y: -240, z: 1 }, AX = 540, AY = 1000;
const area = () => (vert() ? { x0: 60, x1: W - 60, y0: H * 0.3, y1: H * 0.8 } : { x0: 130, x1: W - 130, y0: H * 0.27, y1: H * 0.875 });
function plano(b) { const a = area(); return { z: Math.min((a.x1 - a.x0) / (b.x1 - b.x0), (a.y1 - a.y0) / (b.y1 - b.y0), b.zmax || 9), x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 }; }
const misturaCam = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: a.z * Math.pow(b.z / a.z, k) });
function usaCam(c, tremor = [0, 0]) { const a = area(); CAM = c; AX = (a.x0 + a.x1) / 2 + tremor[0]; AY = (a.y0 + a.y1) / 2 + tremor[1]; }
/** Ponto do mundo -> ponto da tela. */
const tela = (wx, wy) => [AX + (wx - CAM.x) * CAM.z, AY + (wy - CAM.y) * CAM.z];
/** O tremor da câmera nos sons de impacto. */
function tremor(t) { let m = 0; for (const [q, tipo] of D.sons) { const d = t - q; if (d < 0 || d > 0.6) continue; const f = { impacto: 34, baque: 20, baque2: 9, erro: 7 }[tipo]; if (f) m = Math.max(m, (1 - d / (tipo === "impacto" ? 0.6 : 0.4)) ** 2 * f); } const u = H / 1920 > 0.7 ? 1 : 0.7; return [sn(t * 71) * m * u, cs(t * 83) * m * u]; }

// ---------- boneco ----------
const RAD = PI / 180;
/** Mistura duas poses (ângulos em graus). */
function mistura(a, b, k) { const o = {}; for (const c of ["lean", "ar"]) o[c] = lerp(a[c] || 0, b[c] || 0, k); for (const c of ["bE", "bD", "pE", "pD", "cab"]) { const x = a[c] || [0, 0], y = b[c] || [0, 0]; o[c] = [lerp(x[0], y[0], k), lerp(x[1], y[1], k)]; } return o; }
/** Passa por uma lista de poses [[instante, pose], ...] com suavidade. */
function sequencia(t, lista) { let i = 0; while (i < lista.length - 1 && t >= lista[i + 1][0]) i++; if (i >= lista.length - 1) return lista[lista.length - 1][1]; const [t0, p0] = lista[i], [t1, p1] = lista[i + 1]; return t <= t0 ? p0 : mistura(p0, p1, eio((t - t0) / (t1 - t0))); }
const POSE = {
  parado: { lean: 0, bE: [-11, -4], bD: [11, 4], pE: [-7, 0], pD: [7, 0] },
  abre: { lean: -3, bE: [-78, -18], bD: [78, 18], pE: [-9, 0], pD: [9, 0] },
  murcho: { lean: 13, bE: [-4, 4], bD: [10, 6], pE: [-6, 0], pD: [6, 0], cab: [0.035, -0.03] },
  firme: { lean: -2, bE: [-38, 82], bD: [38, -82], pE: [-11, 0], pD: [11, 0] },
  dedo: { lean: -2, bE: [-12, -4], bD: [158, 12], pE: [-7, 0], pD: [7, 0] },
  cruzado: { lean: 0, bE: [22, 84], bD: [-22, -84], pE: [-6, 0], pD: [6, 0] },
  aponta: { lean: 3, bE: [-10, -6], bD: [92, 4], pE: [-7, 0], pD: [9, 0] },
  apontaAlto: { lean: -5, bE: [-12, -6], bD: [136, 6], pE: [-7, 0], pD: [9, 0], cab: [0.02, 0.012] },
  espanto: { lean: -7, bE: [-52, -34], bD: [52, 34], pE: [-9, 0], pD: [9, 0], cab: [0, 0.01] },
  agacha: { lean: 14, bE: [-40, -30], bD: [-20, -40], pE: [-34, 70], pD: [38, -72] },
  salto: { lean: 8, bE: [-150, -20], bD: [150, 20], pE: [-22, 50], pD: [30, -44] },
  tropeco: { lean: 30, bE: [-95, -30], bD: [70, 40], pE: [-30, 44], pD: [40, -50], cab: [0.03, -0.01] },
  vitoria: { lean: -3, bE: [-152, -8], bD: [152, 8], pE: [-12, 0], pD: [12, 0], cab: [0, 0.012] },
  punho: { lean: -2, bE: [-14, -6], bD: [150, -70], pE: [-9, 0], pD: [9, 0] },
  corte0: { lean: -6, bE: [-20, -10], bD: [150, 30], pE: [-10, 0], pD: [12, 0] },
  corte1: { lean: 10, bE: [-30, -10], bD: [38, 10], pE: [-10, 0], pD: [14, 0] },
  aceno: { lean: -2, bE: [-12, -5], bD: [146, 26], pE: [-7, 0], pD: [7, 0] },
};
/** As juntas do boneco em pixels (pés na origem, y para cima negativo). Pernas por ângulo ou, com p.pes, por alvo dos pés. */
function esqueleto(p, h) {
  const l = 0.235, lean = (p.lean || 0) * RAD; let hip, pernas;
  if (p.pes) {
    hip = [p.q[0], p.q[1]];
    pernas = p.pes.map(([fx, fy]) => { let dx = fx - hip[0], dy = hip[1] - fy, d = Math.hypot(dx, dy); const dd = cl(d, 0.02, 2 * l - 0.002); const fi = Math.atan2(dx, dy), a = Math.acos(dd / (2 * l)); const j = [hip[0] + sn(fi + a) * l, hip[1] - cs(fi + a) * l]; return [j, [hip[0] + (dx / d) * dd, hip[1] - (dy / d) * dd]]; });
  } else {
    const perna = (a) => { const a1 = a[0] * RAD, a2 = (a[0] + a[1]) * RAD; return [[sn(a1) * l, -cs(a1) * l], [sn(a1) * l + sn(a2) * l, -cs(a1) * l - cs(a2) * l]]; };
    const e = perna(p.pE), d = perna(p.pD), hy = Math.max(-e[1][1], -d[1][1]) + (p.ar || 0); hip = [0, hy];
    pernas = [e, d].map((q) => q.map(([x, y]) => [x, y + hy]));
  }
  const omb = [hip[0] + sn(lean) * 0.315, hip[1] + cs(lean) * 0.315];
  const cab = [omb[0] + sn(lean * 0.7) * 0.14 + ((p.cab || [0, 0])[0]), omb[1] + cs(lean * 0.7) * 0.14 + ((p.cab || [0, 0])[1])];
  const braco = (a) => { const a1 = a[0] * RAD, a2 = (a[0] + a[1]) * RAD, c = [omb[0] + sn(a1) * 0.16, omb[1] - cs(a1) * 0.16]; return [c, [c[0] + sn(a2) * 0.155, c[1] - cs(a2) * 0.155]]; };
  const px = ([x, y]) => [x * h, -y * h];
  return { hip: px(hip), omb: px(omb), cab: px(cab), pernas: pernas.map((q) => q.map(px)), bracos: [braco(p.bE || [0, 0]), braco(p.bD || [0, 0])].map((q) => q.map(px)) };
}
const f1 = (n) => n.toFixed(1);
/** Rosto desenhado na cabeça dos bonecos cinza. */
function rosto(tipo, r, olha = 0) {
  const c = "#17171c", ox = olha * r * 0.22, e = (x, y, rr) => `<circle cx="${f1(x + ox)}" cy="${f1(y)}" r="${f1(rr)}" fill="${c}"/>`, w = `stroke="${c}" stroke-width="${f1(r * 0.13)}" stroke-linecap="round" fill="none"`;
  if (tipo === "ri") return `<path d="M${f1(-0.52 * r + ox)} ${f1(-0.1 * r)} q${f1(0.17 * r)} ${f1(-0.22 * r)} ${f1(0.34 * r)} 0 M${f1(0.18 * r + ox)} ${f1(-0.1 * r)} q${f1(0.17 * r)} ${f1(-0.22 * r)} ${f1(0.34 * r)} 0" ${w}/><path d="M${f1(-0.4 * r + ox)} ${f1(0.22 * r)} h${f1(0.8 * r)} a${f1(0.4 * r)} ${f1(0.42 * r)} 0 0 1 ${f1(-0.8 * r)} 0z" fill="${c}"/>`;
  if (tipo === "espanto") return e(-0.34 * r, -0.14 * r, 0.15 * r) + e(0.34 * r, -0.14 * r, 0.15 * r) + `<ellipse cx="${f1(ox)}" cy="${f1(0.42 * r)}" rx="${f1(0.16 * r)}" ry="${f1(0.22 * r)}" fill="${c}"/>`;
  if (tipo === "bravo") return e(-0.34 * r, -0.02 * r, 0.12 * r) + e(0.34 * r, -0.02 * r, 0.12 * r) + `<path d="M${f1(-0.56 * r + ox)} ${f1(-0.36 * r)} l${f1(0.4 * r)} ${f1(0.16 * r)} M${f1(0.56 * r + ox)} ${f1(-0.36 * r)} l${f1(-0.4 * r)} ${f1(0.16 * r)} M${f1(-0.3 * r + ox)} ${f1(0.5 * r)} q${f1(0.3 * r)} ${f1(-0.22 * r)} ${f1(0.6 * r)} 0" ${w}/>`;
  return e(-0.34 * r, -0.1 * r, 0.12 * r) + e(0.34 * r, -0.1 * r, 0.12 * r) + `<path d="M${f1(-0.26 * r + ox)} ${f1(0.42 * r)} h${f1(0.52 * r)}" ${w}/>`;
}
/**
 * Um boneco. x,y é onde os pés tocam. O herói é branco com brilho (brilho > 0); os outros são cinza com rosto (cara).
 * espelho desenha também o reflexo no chão.
 */
function boneco({ x, y, h, p, cor = "#fff", tom = null, cara = null, olha = 0, brilho = 0, luz = "#fff", op = 1, dir = 1, espelho = true, traco = 0.042 }) {
  if (op <= 0.004) return "";
  const e = esqueleto(p, h), sw = h * traco, r = h * 0.085, P = (q) => `${f1(q[0])} ${f1(q[1])}`;
  const corpo = `<path d="M${P(e.hip)} L${P(e.omb)} M${P(e.omb)} L${P(e.bracos[0][0])} L${P(e.bracos[0][1])} M${P(e.omb)} L${P(e.bracos[1][0])} L${P(e.bracos[1][1])} M${P(e.hip)} L${P(e.pernas[0][0])} L${P(e.pernas[0][1])} M${P(e.hip)} L${P(e.pernas[1][0])} L${P(e.pernas[1][1])}" fill="none" stroke="${cor}" stroke-width="${f1(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cabeca = `<g transform="translate(${P(e.cab)})"><circle r="${f1(r)}" fill="${tom || cor}"/>${cara ? rosto(cara, r, olha) : ""}</g>`;
  const halo = brilho > 0 ? `<ellipse cx="${f1(e.hip[0])}" cy="${f1(e.hip[1] - h * 0.12)}" rx="${f1(h * 0.62)}" ry="${f1(h * 0.78)}" fill="url(#halo)" opacity="${f1(0.34 * brilho)}" style="mix-blend-mode:screen"/>` : "";
  const filtro = brilho > 0 ? ` style="filter:drop-shadow(0 0 ${f1(h * 0.03 * brilho)}px ${luz}) drop-shadow(0 0 ${f1(h * 0.1 * brilho)}px ${luz})"` : "";
  const rf = espelho && y > -6 ? `<g transform="translate(${f1(x)} ${f1(y)}) scale(${dir} -0.42)" opacity="${f1(op * (brilho > 0 ? 0.2 : 0.1))}">${corpo}${cabeca}</g>` : "";
  return `${rf}<g transform="translate(${f1(x)} ${f1(y)}) scale(${dir} 1)" opacity="${f1(op)}">${halo}<g${filtro}>${corpo}${cabeca}</g></g>`;
}

// ---------- palco ----------
const DEFS = () => `<defs>
<linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a" stop-opacity=".95"/><stop offset="1" stop-color="#ff8a1e" stop-opacity=".22"/></linearGradient>
<linearGradient id="gbr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb02e" stop-opacity=".3"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></linearGradient>
<linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".12" stop-color="#ffb02e"/><stop offset="1" stop-color="#8a4a08"/></linearGradient>
<linearGradient id="gdq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6dc"/><stop offset=".2" stop-color="#ffd27a"/><stop offset="1" stop-color="#c9750f"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="poca"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".95"/><stop offset=".4" stop-color="#ff9d2a" stop-opacity=".4"/><stop offset="1" stop-color="#ff9d2a" stop-opacity="0"/></radialGradient>
<radialGradient id="sol"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffe6a8"/><stop offset=".62" stop-color="#ffb02e" stop-opacity=".5"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>
<linearGradient id="feixe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a" stop-opacity="0"/><stop offset=".5" stop-color="#fff1cc" stop-opacity=".62"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>
</defs>`;
/** Faixa do mundo que aparece na tela (com folga). */
const visivel = (f = 1) => [CAM.x * f - AX / CAM.z - 60, CAM.x * f + (W - AX) / CAM.z + 60];
/**
 * As barras douradas: dançam com o som de verdade (ESP = espectro do áudio final, 30 vezes por segundo).
 * amp aumenta ou abaixa tudo; onda = função (x) que soma altura (a onda da virada); calma (0 a 1) deixa as barras baixas.
 */
function barras(t, { amp = 1, onda = null, op = 0.5 } = {}) {
  const q = ESP[Math.min(ESP.length - 1, Math.max(0, Math.round(t * 30)))] || [], P = 26; let s = "", r = "";
  const valor = (i, sem) => { const b = Math.floor(rnd(i * 3.1 + sem) * 40), v = (q[b] ?? 0) * 0.65 + (q[(b + 7) % 40] ?? 0) * 0.35; return v * (0.3 + 0.7 * (0.5 + 0.5 * sn(i * 0.21 + sem) * cs(i * 0.057 + 0.4 + sem))); };
  // fundo: barras menores e mais lentas, para dar profundidade
  const [f0, f1_] = visivel(0.55); let fundo = "";
  for (let i = Math.floor(f0 / 17); i <= Math.ceil(f1_ / 17); i++) { const hh = (10 + 190 * valor(i, 31)) * amp; fundo += `<rect x="${i * 17 - 4}" y="${f1(-hh)}" width="8" height="${f1(hh)}" rx="3"/>`; }
  const [x0, x1] = visivel();
  for (let i = Math.floor(x0 / P); i <= Math.ceil(x1 / P); i++) {
    const x = i * P, hh = (16 + 250 * valor(i, 7)) * amp + (onda ? onda(x) : 0);
    s += `<rect x="${x - 7}" y="${f1(-hh)}" width="14" height="${f1(hh)}" rx="4"/>`;
    r += `<rect x="${x - 7}" y="3" width="14" height="${f1(hh * 0.34)}"/>`;
  }
  return `<g transform="translate(${f1(-CAM.x * 0.45)} 0)" fill="url(#gb)" opacity="${f1(op * 0.42)}">${fundo}</g><g fill="url(#gbr)" opacity="${f1(op * 1.2)}">${r}</g><g fill="url(#gb)" opacity="${f1(op)}">${s}</g>`;
}
/** A linha do chão com a poça de luz embaixo do herói. */
function chao(hx, forca = 1, cor = "#ffb02e") {
  const [x0, x1] = visivel();
  return `<defs><linearGradient id="gch" gradientUnits="userSpaceOnUse" x1="${f1(hx - 1100)}" y1="0" x2="${f1(hx + 1100)}" y2="0"><stop offset="0" stop-color="${cor}" stop-opacity=".12"/><stop offset=".5" stop-color="#ffd27a" stop-opacity="1"/><stop offset="1" stop-color="${cor}" stop-opacity=".12"/></linearGradient></defs>
  <rect x="${f1(x0)}" y="-2" width="${f1(x1 - x0)}" height="4.5" fill="url(#gch)" opacity="${f1(0.85 * forca)}"/><rect x="${f1(x0)}" y="-7" width="${f1(x1 - x0)}" height="14" fill="url(#gch)" opacity="${f1(0.18 * forca)}"/>
  <ellipse cx="${f1(hx)}" cy="2" rx="330" ry="30" fill="url(#poca)" opacity="${f1(0.8 * forca)}"/>`;
}
/** Anel que abre a partir de um ponto. */
function anel(wx, wy, t, t0, { r0 = 20, r1 = 300, dur = 0.7, cor = AMBAR, w = 5 } = {}) { const k = (t - t0) / dur; if (k < 0 || k > 1) return ""; const e = eo(k); return `<circle cx="${f1(wx)}" cy="${f1(wy)}" r="${f1(lerp(r0, r1, e))}" fill="none" stroke="${cor}" stroke-width="${f1(w * (1 - k) + 0.6)}" opacity="${f1(1 - k)}"/>`; }
/** Faíscas: riscos que saem de um ponto. */
function faiscas(wx, wy, t, t0, { n = 18, v = 520, dur = 0.7, cor = AMBAR, sem = 1, g = 500, a0 = -PI, a1 = PI, tam = 26 } = {}) {
  const d = t - t0; if (d < 0 || d > dur) return ""; let s = ""; const k = d / dur;
  for (let i = 0; i < n; i++) { const a = lerp(a0, a1, rnd(sem * 17 + i)), vv = v * (0.45 + rnd(sem * 5 + i * 3) * 0.8), e = eo(k), px = wx + cs(a) * vv * e * dur, py = wy + sn(a) * vv * e * dur + g * d * d, c = tam * (1 - k) * (0.5 + rnd(i + sem)); s += `<path d="M${f1(px)} ${f1(py)} l${f1(cs(a) * c)} ${f1(sn(a) * c)}" stroke="${i % 3 ? cor : "#fff"}" stroke-width="${f1(5 * (1 - k) + 1)}" stroke-linecap="round" opacity="${f1(1 - k * k)}"/>`; }
  return s;
}
/** Brasas subindo devagar numa faixa do mundo. */
function brasas(t, t0, { x0, x1, y0 = 0, n = 46, op = 1 }) { const d = t - t0; if (d < 0 || op <= 0) return ""; let s = ""; for (let i = 0; i < n; i++) { const vida = 2.2 + rnd(i * 3) * 2.2, f = ((d + rnd(i) * vida) % vida) / vida; if (d < f * vida - 0.01 && d < vida) continue; const x = lerp(x0, x1, rnd(i * 7 + 2)) + sn(t * 1.3 + i) * 22, y = y0 - f * (520 + rnd(i * 5) * 520), r = 2.5 + rnd(i * 11) * 4.5; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${i % 4 ? "#ffc24a" : "#fff"}" opacity="${f1(op * sn(f * PI) * (0.35 + rnd(i * 13) * 0.6))}"/>`; } return s; }

// ---------- o que fica por cima, em HTML ----------
/** Etiqueta em pílula presa a um ponto do mundo. */
function pilula(txt, wx, wy, t, t0, t1, { bg = AMBAR, tinta = "#1a1205", rot = -4, tam = 34, borda = "", icone = "", riscado = 0 } = {}) {
  const k = entra(t, t0, 0.36) * some(t, t1, 0.2); if (k <= 0.004) return "";
  const [x, y] = tela(wx, wy), s = cl(CAM.z, 0.72, 1.5) * (H / (vert() ? 1920 : 1000)), fs = tam * s;
  return `<div style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;transform:translate(-50%,-50%) scale(${f1(k * 100) / 100}) rotate(${f1(rot + sn(t * 2.1 + wx) * 1.4)}deg);white-space:nowrap;padding:${f1(fs * 0.3)}px ${f1(fs * 0.62)}px;border-radius:${f1(fs * 1.2)}px;background:${bg};color:${tinta};font:800 ${f1(fs)}px/1 'Outfit',sans-serif;letter-spacing:.045em;text-transform:uppercase;box-shadow:0 ${f1(fs * 0.18)}px ${f1(fs * 0.7)}px rgba(0,0,0,.55)${bg === AMBAR ? `,0 0 ${f1(fs)}px rgba(255,176,46,.35)` : ""};${borda ? `border:${f1(fs * 0.07)}px solid ${borda};` : ""}">${icone}${txt}${riscado > 0 ? `<div style="position:absolute;left:8%;top:48%;height:${f1(fs * 0.14)}px;width:${f1(84 * riscado)}%;background:#ff4d4d;border-radius:9px;transform:rotate(-3deg)"></div>` : ""}</div>`;
}
/** Texto solto preso ao mundo (ex.: "HA HA", "?!"). */
function solto(txt, wx, wy, t, t0, t1, { cor = "#ff5a4d", tam = 44, rot = 0, peso = 900 } = {}) {
  const k = entra(t, t0, 0.3) * some(t, t1, 0.18); if (k <= 0.004) return ""; const [x, y] = tela(wx, wy), fs = tam * cl(CAM.z, 0.72, 1.5) * (H / (vert() ? 1920 : 1000));
  return `<div style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;transform:translate(-50%,-50%) scale(${f1(k * 100) / 100}) rotate(${f1(rot)}deg);white-space:nowrap;color:${cor};font:${peso} ${f1(fs)}px/1 'Outfit',sans-serif;letter-spacing:.02em;text-shadow:0 0 ${f1(fs * 0.5)}px ${cor}66">${txt}</div>`;
}
/** A folhinha "DIA n". */
function folhinha(n, wx, wy, t, t0, t1, { rot = -5, esc = 1 } = {}) {
  const k = entra(t, t0, 0.4) * some(t, t1, 0.2); if (k <= 0.004) return ""; const [x, y] = tela(wx, wy), u = 1.5 * esc * cl(CAM.z, 0.72, 1.45) * (H / (vert() ? 1920 : 1000)), txt = String(n);
  return `<div style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(92 * u)}px;transform:translate(-50%,-50%) scale(${f1(k * 100) / 100}) rotate(${f1(rot + sn(t * 1.8) * 1.5)}deg);border-radius:${f1(13 * u)}px;overflow:hidden;background:#fdf6e8;box-shadow:0 ${f1(8 * u)}px ${f1(26 * u)}px rgba(0,0,0,.6),0 0 ${f1(30 * u)}px rgba(255,176,46,.3);text-align:center"><div style="background:${AMBAR};color:#1a1205;font:800 ${f1(17 * u)}px/1 'Outfit';letter-spacing:.14em;padding:${f1(6 * u)}px 0 ${f1(5 * u)}px">DIA</div><div style="color:#17130c;font:900 ${f1((txt.length > 2 ? 36 : 50) * u)}px/1 'Outfit';padding:${f1(7 * u)}px 0 ${f1(10 * u)}px">${txt}</div></div>`;
}
/**
 * A frase no alto: palavras leves e palavras-chave em negrito, entrando uma a uma na hora em que são ditas.
 * A frase anterior sai desfocando. O gancho (primeira fala) vem maior, em maiúsculas.
 */
function legenda(t) {
  let s = "";
  CH.forEach((c, n) => {
    const prox = CH[n + 1], sai = prox ? Math.min(prox.a - 0.1, c.b + 1.3) : c.b + 9; if (t < c.a - 0.12 || t > sai + 0.24) return;
    const o = 1 - eo(A(t, sai, 0.22)), fs = c.gancho ? L(92, 86) : L(76, 62), yc = c.gancho ? L(0.175, 0.155) * H : L(0.18, 0.155) * H; let h = "";
    c.ws.forEach(([w, a, , key], i) => {
      const k = eo(A(t, a - 0.05, 0.17)), novo = 1 - cl((t - a) / 0.5), forte = key > 0;
      const cor = c.gancho ? (key === 2 ? AMBAR : "#fff") : forte ? "#fff" : "rgba(255,255,255,.8)";
      h += `<span style="display:inline-block;margin:0 ${c.gancho ? ".17em" : ".13em"};opacity:${f1(k * 100) / 100};transform:translateY(${f1((1 - k) * fs * 0.3)}px) scale(${f1((forte ? 1 + (c.gancho ? 0.05 : 0.1) * novo * k : 1) * 100) / 100});filter:blur(${f1((1 - k) * 7)}px);color:${cor};font-weight:${c.gancho ? 900 : forte ? 800 : 300};${forte ? `text-shadow:0 0 ${f1(26 * novo + 2)}px rgba(255,176,46,${f1((0.85 * novo + (c.gancho && key === 2 ? 0.45 : 0)) * 100) / 100})` : ""}">${c.gancho ? w.toUpperCase() : w}</span>${c.gancho && i === 1 ? "<br>" : ""}`;
    });
    s += `<div style="position:absolute;left:${L(5, 8)}%;width:${L(90, 84)}%;top:${f1(yc)}px;transform:translateY(-50%) translateY(${f1(-(1 - o) * 18)}px);text-align:center;font-size:${fs}px;line-height:${c.gancho ? 1.1 : 1.24};letter-spacing:${c.gancho ? ".012em" : "-.005em"};opacity:${f1(o * 100) / 100};filter:blur(${f1((1 - o) * 12)}px)">${h}</div>`;
  });
  return s;
}
/** O risco de luz vertical que cruza a tela nas trocas de cena. */
function risco(t, t0, dur = 0.34) { const k = (t - t0) / dur; if (k < 0 || k > 1) return ""; const x = lerp(-0.1, 1.1, eio(k)) * W, o = sn(k * PI); return `<div style="position:absolute;left:${f1(x - 150)}px;top:0;width:300px;height:${H}px;background:linear-gradient(90deg,transparent,rgba(255,176,46,${f1(0.3 * o)}) 42%,rgba(255,240,200,${f1(0.95 * o)}) 50%,rgba(255,176,46,${f1(0.3 * o)}) 58%,transparent)"></div><div style="position:absolute;inset:0;background:#ffb02e;opacity:${f1(0.07 * o)}"></div>`; }
/** Poeira ao fundo e bolhas de luz na frente: dão profundidade quando a câmera anda. */
function poeira(t) {
  let s = "";
  for (let i = 0; i < 46; i++) { const f = 0.25 + rnd(i * 3) * 0.3, x = (((rnd(i) * 1.6 - 0.3) * W - CAM.x * CAM.z * f + sn(t * 0.3 + i) * 18) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * 0.1, y = ((rnd(i + 40) * H * 0.9 - CAM.y * CAM.z * f * 0.5 - t * (5 + rnd(i * 7) * 14)) % (H * 0.9) + H * 0.9) % (H * 0.9), r = 1.5 + rnd(i * 5) * 3; s += `<div style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${f1(r * 2)}px;height:${f1(r * 2)}px;border-radius:50%;background:${i % 3 ? "#ffcf8a" : "#fff"};opacity:${f1((0.1 + rnd(i * 9) * 0.28) * (0.6 + 0.4 * sn(t * 1.7 + i)))}"></div>`; }
  return s;
}
function bolhas(t) {
  let s = "";
  for (let i = 0; i < 7; i++) { const f = 1.5 + rnd(i * 3) * 0.7, x = (((rnd(i + 3) * 1.8 - 0.4) * W - CAM.x * CAM.z * f * 0.5 + sn(t * 0.21 + i * 2) * 60) % (W * 1.6) + W * 1.6) % (W * 1.6) - W * 0.3, y = rnd(i + 20) * H * 0.9 + cs(t * 0.17 + i) * 50, r = (90 + rnd(i * 5) * 150) * (H / 1920 > 0.7 ? 1 : 0.75); s += `<div style="position:absolute;left:${f1(x - r)}px;top:${f1(y - r)}px;width:${f1(r * 2)}px;height:${f1(r * 2)}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,176,46,.085),rgba(255,176,46,.03) 55%,transparent)"></div>`; }
  return s;
}
/** Junta tudo. glitch (0 a 1) separa as cores por alguns quadros. */
function compor({ fundo, palco, frente, glitch = 0, t }) {
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0">${DEFS()}<g transform="translate(${f1(AX)} ${f1(AY)}) scale(${CAM.z.toFixed(4)}) translate(${f1(-CAM.x)} ${f1(-CAM.y)})">${palco}</g></svg>`;
  const tudo = fundo + svg + frente;
  if (glitch <= 0.01) return tudo;
  const d = glitch * 22 * (Math.min(W, H) / 1080), j = sn(t * 190) * 0.5 + 0.5, e = ` scale(${(1 + 0.075 * glitch).toFixed(4)})`, fatia = `<div style="position:absolute;left:0;right:0;top:${f1(H * (0.2 + 0.5 * rnd(Math.floor(t * 30))))}px;height:${f1(H * 0.07)}px;background:rgba(255,255,255,.05);transform:translateX(${f1((j - 0.5) * 80 * glitch)}px)"></div>`;
  return `<div style="position:absolute;inset:0;mix-blend-mode:screen;filter:url(#canalR);transform:translate(${f1(-d * (0.6 + j))}px,${f1(d * 0.15)}px)${e}">${tudo}</div><div style="position:absolute;inset:0;mix-blend-mode:screen;filter:url(#canalG);transform:${e}">${tudo}</div><div style="position:absolute;inset:0;mix-blend-mode:screen;filter:url(#canalB);transform:translate(${f1(d * (0.6 + j))}px,${f1(-d * 0.15)}px)${e}">${tudo}</div>${fatia}`;
}
window.motor = { preparar };
