// cenas.js: a história. Primeiro quem anda e quando; depois o cenário; por último a câmera e a montagem do quadro.
const NUM = "#f9ab1f", OURO = "#ffbb33", OURO2 = "#ffe6a3", AMBAR = "#c27a16", BATE = 0.78, B0 = 0.39, V0 = PASSO / (BATE / 2);
const bat = (n) => B0 + BATE * n; // o instante da batida n
const TOMBO = bat(45), VIRA = 81.17; // o tijolo cai no chão; a música volta
let TAB = {}, XF = 0, NZ = [], VIN = null, NUV = null, LUZ = null, LC = null, X1 = {};

/** Tabela de posição: soma a velocidade v(t) a partir de x0. */
function tabela(t0, t1, x0, v) { const n = Math.ceil((t1 - t0) * 120) + 1, a = new Float64Array(n); let x = x0; for (let i = 0; i < n; i++) { a[i] = x; x += v(t0 + (i + 0.5) / 120) / 120; } return { t0, t1, a, x(t) { const k = cl((t - t0) * 120, 0, n - 1), i = Math.min(Math.floor(k), n - 2); return lerp(a[i], a[i + 1], k - i); }, v } }
const rampa = (t, a, b, e = 0.5) => suave(R(t, a, a + e)) * (1 - suave(R(t, b - e, b)));

const T1 = 13.06, T2 = 25.98, PARA1 = 19.9, VOLTA1 = bat(31) - 0.25;
/** Tudo que faz barulho, com o instante certo: os passos saem da mesma conta que move os pés. */
function eventos() {
  const pa = []; let a = null; for (let t = 5; t < 88; t += 1 / 240) { arruma(t); const h = heroi(t), k = Math.floor(h.x / PASSO + 1e-6); if (a !== null && k > a && k - a < 2 && h.par < 0.6 && !(t > 49.4 && t < 55.7)) pa.push([+t.toFixed(3), h.quem, +(1 - h.par).toFixed(2)]); a = k; }
  return { passos: pa, TOMBO, VIRA, filha: pal("m2", 3), avo: pal("n1", 6), pai: pal("n2", 5), salario: pal("g1", 5), contas: pal("g1", 6), tijolo: pal("g1", 13), barras: pal("j3", 5), caixas: caixas(), bate: BATE, b0: B0 };
}
function iniciar(d) {
  prepara(d, [{ id: "x1", t0: VIRA + 1.0, t1: VIRA + 3.3, pal: [["O", VIRA + 1.0, VIRA + 1.1, 0, 0], ["chão", VIRA + 1.12, VIRA + 1.4, 0, 0], ["era", VIRA + 1.32, VIRA + 1.6, 0, 0], ["o", VIRA + 1.66, VIRA + 1.8, 1, 0], ["gráfico.", VIRA + 1.8, VIRA + 2.5, 1, 1]] }]);
  TAB.a = tabela(4, 34.9, 1.8, (t) => V0 * (1 - rampa(t, PARA1, VOLTA1 + 0.5, 0.5)) * (1 - suave(R(t, 34.3, 34.9))));
  // acerta a fase: o pé toca o chão na batida
  const f = TAB.a.x(bat(10)); const des = Math.round(f / PASSO) * PASSO - f; TAB.a = tabela(4, 34.9, 1.8 + des, TAB.a.v);
  XF = TAB.a.x(34.9); GX = XF + 0.42;
  TAB.b = tabela(36.05, 44, XF, (t) => V0 * 0.78 * suave(R(t, 36.05, 36.6)));                       // ano 0 a 2
  TAB.c = tabela(43.6, 48.4, xDe(5) - 0.6, () => V0 * 0.82);                                         // ano 5
  TAB.d = tabela(47.6, 50.1, xDe(11.2), (t) => V0 * 0.8 * (1 - suave(R(t, 48.8, 49.4))));             // ano 12, para
  X1.d = TAB.d.x(50.1); TAB.e = tabela(50.1, 56.4, X1.d, (t) => 1.15 * suave(R(t, 50.1, 51)));         // o chão leva sozinho
  TAB.f = tabela(55.6, 58.6, xDe(29.0), (t) => V0 * 0.5 * (1 - suave(R(t, 57.7, 58.5)))); X1.f = TAB.f.x(58.6);
  X1.filha = xDe(43) + 1.1;
  // grão, vinheta e nuvem prontos
  const nova = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  for (let k = 0; k < 5; k++) { const n = nova(540, 540), x = n.getContext("2d"), im = x.createImageData(540, 540); let s = k * 7919 + 1; for (let i = 0; i < im.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s & 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); NZ.push(n); }
  VIN = nova(W, H); { const x = VIN.getContext("2d"), g = x.createRadialGradient(W / 2, H * 0.56, Math.min(W, H) * 0.42, W / 2, H * 0.54, Math.hypot(W, H) * 0.56); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.72)"); x.fillStyle = g; x.fillRect(0, 0, W, H); const q = x.createLinearGradient(0, 0, 0, H * 0.32); q.addColorStop(0, "rgba(0,0,0,.62)"); q.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = q; x.fillRect(0, 0, W, H * 0.32); }
  NUV = [0, 1, 2].map((k) => { const n = nova(900, 420), x = n.getContext("2d"); for (let i = 0; i < 26; i++) { const a = rnd(i * 3 + k * 91), px = 130 + rnd(i + k * 17) * 640, r = (70 + a * 95) * (1 - Math.abs(px - 450) / 700), py = 255 - rnd(i * 7 + k) * 90 * (1 - Math.abs(px - 450) / 460), g = x.createRadialGradient(px, py - r * 0.2, 0, px, py, r); g.addColorStop(0, "rgba(255,255,255,.34)"); g.addColorStop(0.5, "rgba(230,232,238,.15)"); g.addColorStop(1, "rgba(200,205,215,0)"); x.fillStyle = g; x.fillRect(0, 0, 900, 420); } return n; });
  LUZ = nova(Math.round(W / 4), Math.round(H / 4)); LC = LUZ.getContext("2d");
}

// ---------- a câmera ----------
const U = () => L(1, 0.62);
/** O herói de cada momento: quem é, onde está e como está. */
function heroi(t) {
  const s = { quem: "voce", x: XF, par: 1, luz: 1, vis: 1 };
  if (t < 5) return s;
  if (t < 34.9) { s.x = TAB.a.x(t); s.par = 1 - cl(TAB.a.v(t) / (V0 * 0.6)); s.quem = t < T1 ? "avo" : t < T2 ? "pai" : "voce"; return s; }
  if (t < 36.05) return s;
  if (t < 43.55) { s.x = TAB.b.x(t); s.par = 1 - cl(TAB.b.v(t) / (V0 * 0.5)); return s; }
  if (t < 47.55) { s.x = TAB.c.x(t); s.par = 0; return s; }
  if (t < 50.1) { s.x = TAB.d.x(t); s.par = 1 - cl(TAB.d.v(t) / (V0 * 0.5)); return s; }
  if (t < 55.7) { s.x = TAB.e.x(t); s.par = 1; return s; }
  s.quem = "velho";
  if (t < 88) { s.x = TAB.f.x(t); s.par = 1 - cl(TAB.f.v(t) / (V0 * 0.35)); s.senta = suave(R(t, 58.5, 59.5)); return s; }
  s.quem = "voce"; s.x = XF; s.par = 1; s.senta = 0; return s;
}
const CHART = () => (vert() ? { x: 69.5, y: 0, zx: W / 170, zy: 22, zf: 84, ax: 0.5, ay: 0.705 } : { x: 69.5, y: 0, zx: W / 176, zy: 17, zf: 78, ax: 0.5, ay: 0.83 });
const mistura = (a, b, k) => { const o = {}; for (const q of ["x", "y", "ax", "ay"]) o[q] = lerp(a[q], b[q], k); for (const q of ["zx", "zy", "zf"]) o[q] = a[q] * Math.pow(b[q] / a[q], k); return o; };
function camera(t) {
  const z = 240 * U(), base = (x, o = {}) => ({ x, y: G(x), zx: z, zy: z, zf: z, ax: 0.5, ay: L(0.6, 0.67), ...o });
  const zoom = (c, k) => ({ ...c, zx: c.zx * k, zy: c.zy * k, zf: c.zf * k });
  const abre = zoom(base(XF), 1.12);
  if (t < 6.6) { // começo: olha o boneco, cai para o chão, corre para trás no tempo
    const chao = { ...zoom(base(XF + 0.1), 1.5), ay: L(0.53, 0.58) }, q = 2.18; if (t < q) return zoom(abre, 1 + 0.02 * suave(t / q));
    if (t < 3.45) return mistura(zoom(abre, 1.02), chao, volta(R(t, q, q + 0.42)) * 0.97 + 0.03 * R(t, q, 3.45));
    const k = eio(R(t, 3.4, 6.55)); const alvo = base(TAB.a.x(6.55)); const c = mistura(chao, alvo, suave(R(t, 5.1, 6.55))); c.x = lerp(XF + 0.1, TAB.a.x(t), k); return c;
  }
  const h = heroi(t);
  if (t < 35) { let c = base(h.x + 0.12); const k = 1 + 0.05 * Math.sin((t - 6.6) * 0.32) + 0.2 * jan(t, 11.0, 13.1, 0.5, 0.35) * L(1, 0.5) + 0.2 * jan(t, 17.6, 19.8, 0.5, 0.4) * L(1, 0.5) - 0.13 * jan(t, 20.4, 25.2, 0.9, 0.7) + 0.22 * suave(R(t, 33.4, 35)); c = zoom(c, k); c.x += 0.42 * jan(t, 20.4, 25.0, 0.8, 0.7) + 0.2 * suave(R(t, 33.4, 35)); c.ay -= 0.05 * jan(t, 11.0, 13.1, 0.5, 0.35) + 0.05 * jan(t, 17.6, 19.8, 0.5, 0.4) + 0.04 * suave(R(t, 33.4, 35)); return c; }
  const tj = zoom({ ...base(XF + 0.32), ay: L(0.57, 0.64) }, 1.22 + 0.03 * R(t, 35, 36));
  if (t < 36.3) return tj;
  const seg = (t) => { const h = heroi(t); return zoom(base(h.x + 0.15), 1); };
  if (t < 43.2) { const k = eio(R(t, 36.3, 37.6)); const c = mistura(tj, zoom(seg(t), 0.86), k); return zoom(c, 1 + 0.2 * suave(R(t, 41.5, 42.8))); }
  if (t < 44.1) { const a = zoom(seg(43.2), 0.86 * 1.2), b = zoom(seg(t < 43.6 ? 43.6 : t), 0.8), k = eio(R(t, 43.2, 44.1)); const c = mistura(a, b, k); c.y = G(c.x); return c; }
  if (t < 47.2) return zoom(seg(t), 0.8 + 0.04 * R(t, 44, 47));
  if (t < 48.2) { const a = zoom(seg(47.2), 0.84), b = zoom(seg(t < 47.6 ? 47.6 : t), 0.92), k = eio(R(t, 47.2, 48.2)); const c = mistura(a, b, k); c.y = G(c.x); return c; }
  if (t < 55.45) { const c = zoom(seg(t), 0.92 + 0.1 * suave(R(t, 48.8, 50.2))); c.ay = L(0.6, 0.67) - L(0.09, 0.14) * suave(R(t, 49.2, 50.4)); return c; }
  if (t < 56.6) { const a = { ...zoom(seg(55.45), 1.02), ay: L(0.51, 0.53) }, b = zoom(seg(t < 55.7 ? 55.7 : t), 0.94), k = eio(R(t, 55.45, 56.5)); const c = mistura(a, b, k); c.y = G(c.x); return c; }
  const par = zoom(seg(Math.min(t, 61.1)), 0.94 + 0.14 * suave(R(t, 57.4, 60.4)));
  if (t < 61.15) return par;
  const topo = { x: X1.filha - 0.1, y: G(X1.filha), zx: 205 * U(), zy: 205 * U(), zf: 205 * U(), ax: 0.5, ay: L(0.66, 0.73) };
  if (t < 66.6) { const k = eio(R(t, 61.15, 66.5)), c = mistura(par, topo, k); c.y = lerp(G(c.x), topo.y, suave(R(t, 65.6, 66.6))); c.zx *= 1 - 0.22 * Math.sin(PI * k); c.zy = c.zx; return c; }
  if (t < 76.9) { const c = zoom(topo, 1 + 0.16 * suave(R(t, 66.6, 76.9))); return c; }
  const fim = zoom(topo, 1.16), meio = { ...fim, x: X1.filha - 3.2, y: fim.y - 3.0, zx: 78 * U(), zy: 78 * U(), zf: 150 * U(), ay: L(0.58, 0.6) };
  if (t < VIRA) return mistura(fim, meio, suave(R(t, 76.9, VIRA)));
  const g = CHART(); if (t < 89.9) return mistura(meio, { ...g, zx: g.zx * (1 + 0.012 * R(t, 83, 90)), zy: g.zy * (1 + 0.012 * R(t, 83, 90)) }, eio(R(t, VIRA - 0.02, VIRA + 2.1)));
  return mistura({ ...g, zx: g.zx * 1.012, zy: g.zy * 1.012 }, abre, eio(R(t, 90.6, 92.35)));
}

// ---------- o cenário, por camadas ----------
/** Em que ponto da tela fica algo que está "atrás do herói quando ele passa por a", numa camada de profundidade p (0 longe, 1 perto). */
const camX = (a, p) => CAM.ax * W + (a - CAM.x) * CAM.zx * p, camY = (p) => CAM.ay * H + CAM.y * CAM.zy * (0.12 + 0.88 * p) - (1 - p) * 26 * U(), camZ = (p) => U() * Math.pow(CAM.zx / (240 * U()), 0.35 + 0.65 * p);
function ceu(c, t) {
  const cor = (m) => marcas(t, m, suave), g = c.createLinearGradient(0, 0, 0, H);
  const claro = cor([[0, 0.05], [3.4, 0.05], [6.6, 0.34], [11, 0.3], [13.2, 0.1], [17, 0.1], [20, 0.16], [26, 0.13], [35.3, 0.1], [36.2, 0.2], [44, 0.24], [48.4, 0.2], [55.4, 0.16], [57, 0.2], [61, 0.17], [64.5, 0.42], [67, 0.3], [71, 0.4], [77, 0.24], [81.2, 0.03], [94, 0.05]]), ouro = cor([[35.4, 0], [36.4, 0.35], [48, 0.45], [56.5, 0.6], [62, 0.5], [67, 1], [77, 0.8], [81.5, 0.2], [90, 0.1], [92, 0]]);
  const hz = cl(camY(0.1) / H, 0.3, 1.1), h = mix(mix("#000000", "#8d929c", claro), mix("#000000", "#d99a3a", claro), ouro), m = mix(mix("#000000", "#4a4e57", claro), mix("#000000", "#7a4f1c", claro), ouro);
  g.addColorStop(0, "#020203"); g.addColorStop(cl(hz - 0.42), "#040506"); g.addColorStop(cl(hz - 0.17), m); g.addColorStop(cl(hz), h); g.addColorStop(1, h); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const es = cor([[0, 0.25], [6, 0.1], [13.4, 0.6], [26, 0.45], [44, 0.4], [60, 0.5], [66, 0.9], [71, 0.5], [77, 0.6], [81, 0]]); // estrelas
  if (es > 0.01) for (let i = 0; i < 130; i++) { const x = (rnd(i) * W * 1.3 - CAM.x * 3) % (W * 1.1), y = (rnd(i + 200) * H * 0.62 + CAM.y * 9) % (H * 0.66), r = 0.8 + rnd(i * 3) * 1.6; c.globalAlpha = es * (0.2 + 0.8 * rnd(i * 5)) * (0.65 + 0.35 * Math.sin(t * 2 + i * 3)); c.fillStyle = "#fff"; c.beginPath(); c.arc(x < 0 ? x + W * 1.1 : x, y, r, 0, 7); c.fill(); } c.globalAlpha = 1;
}
function disco(c, x, y, r, cor, forca) { if (forca <= 0.01) return; const g = c.createRadialGradient(x, y, r * 0.3, x, y, r * 4.2); g.addColorStop(0, cor); g.addColorStop(0.22, cor); g.addColorStop(1, "rgba(0,0,0,0)"); c.save(); c.globalCompositeOperation = "lighter"; c.globalAlpha = 0.42 * forca; c.fillStyle = g; c.fillRect(x - r * 4.2, y - r * 4.2, r * 8.4, r * 8.4); c.restore(); c.save(); c.globalAlpha = forca; c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }
function sois(c, t) {
  const hz = camY(0.1);
  if (t > 5.6 && t < 13.6) { const v = 3, k = R(t, 6.9, 10.7), a = t < 6.9 ? 0.2 : frac(0.2 + (v - 0.12) * suave(k)), an = PI * a; disco(c, W * (1.02 - 1.04 * a), hz + 60 - Math.sin(an) * H * L(0.36, 0.5), L(74, 58), "#cfd4de", R(t, 5.6, 6.6) * (1 - R(t, 12.7, 13.3)) * Math.min(1, Math.sin(an) * 5)); }
  if (t > 13.2 && t < 35) disco(c, W * L(0.8, 0.84) - (t - 13) * 7, H * L(0.33, 0.3), L(42, 34), "#aeb6c6", 0.75 * R(t, 13.2, 14.4) * (1 - R(t, 34, 35))); // lua
  for (const [a, b, n] of [[43.1, 44.3, 2], [47.1, 48.4, 3], [55.35, 56.7, 5]]) if (t > a && t < b) { const v = (q) => n * eio(R(q, a, b)), k0 = v(t - 1 / 70), k1 = v(t + 1 / 70), k = frac((k0 + k1) / 2), on = (q) => [W * (1.1 - 1.2 * q), hz - Math.sin(PI * q) * H * 0.32], r = 54 * U(), d = (k1 - k0) / 2, f = Math.sin(PI * k); c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = c.lineJoin = "round"; c.strokeStyle = OURO2; for (const [w, o] of [[4.6, 0.05], [3.2, 0.08], [2, 0.5 / (1 + d * 9)]]) { c.globalAlpha = o * f; c.lineWidth = r * w; c.beginPath(); for (let i = 0; i <= 12; i++) { const q = on(k - d + (d * i) / 6); i ? c.lineTo(...q) : c.moveTo(...q); } c.stroke(); } c.restore(); } // os anos passando
  const s = suave(R(t, 63.6, 69.6)), sai = 1 - suave(R(t, 77.2, 81.1)); if (s > 0) { const y = lerp(H * 1.02, H * L(0.55, 0.56), s) + (CAM.ay * H - H * L(0.66, 0.73)) * 0.6 + (CAM.y - G(X1.filha)) * CAM.zy * 0.25, r = L(330, 235) * (1 + 0.06 * s), x = W * 0.5; const g = c.createRadialGradient(x, y, r * 0.2, x, y, r * 3.4); g.addColorStop(0, "rgba(255,214,120,.95)"); g.addColorStop(0.3, "rgba(255,178,62,.5)"); g.addColorStop(1, "rgba(255,150,30,0)"); c.save(); c.globalCompositeOperation = "lighter"; c.globalAlpha = sai; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); const e = suave(R(t, pal("m2", 3) - 0.08, pal("m2", 3) + 0.62)), d = c.createLinearGradient(0, y - r, 0, y + r); d.addColorStop(0, mix("#fff6da", "#1a0e04", e)); d.addColorStop(0.5, mix("#ffd873", "#2c1605", e)); d.addColorStop(1, mix("#ff9f2e", "#5a2c07", e)); c.save(); c.globalAlpha = sai; c.fillStyle = d; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (e > 0) { c.globalAlpha = sai * e; for (const [w, o] of [[34, 0.16], [16, 0.35], [6, 1]]) { c.strokeStyle = `rgba(255,232,178,${o})`; c.lineWidth = w * U(); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } } c.restore(); }
}
/** Uma linha de morros (ou o que sobra deles) em profundidade p. */
function morros(c, p, alt, passo, cor, sem, forca) { const z = camZ(p), y0 = camY(p); c.fillStyle = cor; c.beginPath(); c.moveTo(0, H); for (let sx = -10; sx <= W + 14; sx += 14) { const l = (sx - camX(0, p)) / z, a = CAM.x + (sx - CAM.ax * W) / (CAM.zx * p); c.lineTo(sx, y0 - z * alt * forca(a) * (0.35 + 0.65 * ruido(l / passo + sem) + 0.16 * ruido(l / passo * 3.1 + sem))); } c.lineTo(W + 14, H); c.closePath(); c.fill(); }
const atras = (a, p, larg) => { const x = camX(a, p), z = camZ(p); return x + larg * z < -40 || x - larg * z > W + 40 ? null : { x, y: camY(p), z }; };
function predio(c, a, p, w, h, cor, sem, acesa, teto = 0) { const q = atras(a, p, w); if (!q) return; const x = q.x - (w / 2) * q.z, y = q.y - h * q.z; c.fillStyle = cor; c.fillRect(x, y, w * q.z, h * q.z + 60); if (teto === 1) c.fillRect(x + w * q.z * 0.3, y - 34 * q.z, w * q.z * 0.4, 36 * q.z); if (teto === 2) { c.fillRect(q.x - 2 * q.z, y - 90 * q.z, 4 * q.z, 92 * q.z); } const cx = 24, cy = 30, nx = Math.floor((w - 18) / cx), ny = Math.floor((h - 26) / cy); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const r = rnd(sem * 31 + i * 7.3 + j * 13.7); if (r < 0.62) continue; c.globalAlpha = acesa * (0.25 + 0.75 * rnd(r * 91)); c.fillStyle = "#eef1f7"; c.fillRect(x + (14 + i * cx) * q.z, y + (18 + j * cy) * q.z, 9 * q.z, 13 * q.z); } c.globalAlpha = 1; }
function arvore(c, a, p, h, cor, sem) { const q = atras(a, p, h * 0.6); if (!q) return; const z = q.z * h; c.fillStyle = cor; c.fillRect(q.x - 0.03 * z, q.y - 0.5 * z, 0.06 * z, 0.5 * z + 20); for (let i = 0; i < 9; i++) { const r = (0.13 + rnd(sem + i) * 0.13) * z; c.beginPath(); c.arc(q.x + (rnd(sem * 3 + i) - 0.5) * 0.5 * z, q.y - (0.5 + rnd(sem * 7 + i) * 0.4) * z, r, 0, 7); c.fill(); } }
function cenario(c, t) {
  const op = 1 - suave(R(t, 77.4, VIRA)) * (1 - suave(R(t, 91.2, 92.3))); if (op <= 0.003 || (t > VIRA && t < 91.2)) return; c.save(); c.globalAlpha = 1;
  const nev = marcas(t, [[0, 0.32], [3.4, 0.4], [6.6, 1], [13.2, 0.55], [26, 0.5], [35, 0.4], [44, 0.6], [60, 0.55], [66, 1], [92, 0.32]], suave), tom = (k) => mix("#040405", t > 35.5 && t < 91 ? "#3a3129" : "#363a42", k * nev);
  morros(c, 0.12, 250, 620, tom(0.95), 3, (a) => lerp(1, 0.32, suave(R(a, 14, 34)))); morros(c, 0.24, 170, 430, tom(0.7), 9, (a) => lerp(1, 0.2, suave(R(a, 12, 30))));
  // cidade longe
  for (let i = 0; i < 46; i++) { const a = 24 + i * 1.5 + rnd(i) * 0.7; if (a > 62) break; const cresce = suave(R(a, 22, 34)); predio(c, a, 0.3, 96 + rnd(i * 3) * 84, (150 + rnd(i * 7) * 480) * (0.35 + 0.65 * cresce), tom(0.52), i, 0.5, i % 5 === 2 ? 2 : i % 3 === 0 ? 1 : 0); }
  // fábricas do tempo do pai
  for (const [a, w, h] of [[11.5, 330, 120], [16.4, 420, 150], [21, 300, 130]]) { const q = atras(a, 0.42, w); if (!q) continue; c.fillStyle = tom(0.42); const x = q.x - (w / 2) * q.z; c.fillRect(x, q.y - h * q.z, w * q.z, h * q.z + 40); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x + (i * w * q.z) / 4, q.y - h * q.z + 1); c.lineTo(x + (i * w * q.z) / 4, q.y - (h + 46) * q.z); c.lineTo(x + ((i + 1) * w * q.z) / 4, q.y - h * q.z + 1); c.fill(); } for (const [k, hh] of [[0.18, 330], [0.36, 400]]) { const cx = x + w * k * q.z; c.fillStyle = tom(0.42); c.fillRect(cx - 13 * q.z, q.y - hh * q.z, 26 * q.z, hh * q.z); for (let s = 0; s < 9; s++) { const f = frac(s / 9 + t * 0.09 + k), r = (18 + f * 95) * q.z; c.globalAlpha = 0.17 * (1 - f) * nev * 2; c.fillStyle = "#aab0bc"; c.beginPath(); c.arc(cx + f * 190 * q.z + Math.sin(s * 3 + t) * 8, q.y - (hh + 18 + f * 170) * q.z, r, 0, 7); c.fill(); } c.globalAlpha = 1; } for (let i = 0; i < 7; i++) if (rnd(i + a) > 0.35) { c.fillStyle = "#e8ebf2"; c.globalAlpha = 0.65; c.fillRect(x + (24 + i * (w - 40) / 7) * q.z, q.y - h * 0.55 * q.z, 22 * q.z, 14 * q.z); } c.globalAlpha = 1; }
  // cidade no meio
  for (let i = 0; i < 18; i++) { const a = 26.5 + i * 1.75; predio(c, a, 0.52, 150 + rnd(i * 5) * 120, 210 + rnd(i * 11) * 430, tom(0.3), i + 60, 0.85, i % 4 === 1 ? 2 : i % 2); }
  // roça do avô: casa, cata-vento e árvores
  { const q = atras(4.6, 0.5, 260); if (q) { const z = q.z; c.fillStyle = tom(0.36); c.fillRect(q.x - 95 * z, q.y - 92 * z, 190 * z, 130 * z); c.beginPath(); c.moveTo(q.x - 122 * z, q.y - 88 * z); c.lineTo(q.x - 40 * z, q.y - 158 * z); c.lineTo(q.x + 62 * z, q.y - 158 * z); c.lineTo(q.x + 124 * z, q.y - 88 * z); c.fill(); c.fillRect(q.x + 44 * z, q.y - 184 * z, 20 * z, 40 * z); c.fillStyle = "#f3f5fa"; c.globalAlpha = 0.85; c.fillRect(q.x - 56 * z, q.y - 62 * z, 24 * z, 26 * z); c.fillRect(q.x + 30 * z, q.y - 62 * z, 24 * z, 26 * z); c.globalAlpha = 1; } }
  { const q = atras(8.9, 0.46, 200); if (q) { const z = q.z, yy = q.y - 300 * z; c.strokeStyle = c.fillStyle = tom(0.38); c.lineWidth = 7 * z; c.beginPath(); c.moveTo(q.x - 34 * z, q.y + 20); c.lineTo(q.x, yy); c.lineTo(q.x + 34 * z, q.y + 20); c.moveTo(q.x - 20 * z, q.y - 120 * z); c.lineTo(q.x + 20 * z, q.y - 120 * z); c.stroke(); for (let i = 0; i < 10; i++) { const a = (i * PI) / 5 + t * 0.9; c.beginPath(); c.moveTo(q.x, yy); c.lineTo(q.x + Math.cos(a) * 66 * z, yy + Math.sin(a) * 66 * z); c.lineTo(q.x + Math.cos(a + 0.34) * 62 * z, yy + Math.sin(a + 0.34) * 62 * z); c.fill(); } } }
  for (const [a, h] of [[-1, 330], [2.2, 240], [6.6, 280], [11.2, 360], [14.2, 250]]) arvore(c, a, 0.56, h, tom(0.32), a + 9);
  // casas da rua do pai
  for (let i = 0; i < 8; i++) { const a = 13.4 + i * 1.75, q = atras(a, 0.64, 170); if (!q) continue; const z = q.z, h = 120 + rnd(i) * 40; c.fillStyle = tom(0.22); c.fillRect(q.x - 86 * z, q.y - h * z, 172 * z, h * z + 30); c.beginPath(); c.moveTo(q.x - 100 * z, q.y - (h - 3) * z); c.lineTo(q.x, q.y - (h + 62) * z); c.lineTo(q.x + 100 * z, q.y - (h - 3) * z); c.fill(); if (rnd(i * 5) > 0.3) { c.fillStyle = "#f5f7fb"; c.globalAlpha = 0.8; c.fillRect(q.x - 50 * z, q.y - (h - 34) * z, 30 * z, 32 * z); c.fillRect(q.x + 22 * z, q.y - (h - 34) * z, 30 * z, 32 * z); c.globalAlpha = 1; } }
  // plantação e cerca, perto
  for (let i = 0; i < 70; i++) { const a = -2.5 + i * 0.21, q = a < 12.6 ? atras(a, 0.82, 30) : null; if (!q) continue; const z = q.z, h = 86 + rnd(i) * 34, v = Math.sin(t * 1.6 + i * 0.7) * 5; c.strokeStyle = tom(0.16); c.lineWidth = 5 * z; c.beginPath(); c.moveTo(q.x, q.y + 26); c.quadraticCurveTo(q.x, q.y - h * 0.5 * z, q.x + v * z, q.y - h * z); for (const [k, d] of [[0.35, 1], [0.55, -1], [0.75, 1]]) { c.moveTo(q.x, q.y - h * k * z); c.quadraticCurveTo(q.x + d * 20 * z, q.y - h * (k + 0.24) * z, q.x + d * 34 * z, q.y - h * (k - 0.02) * z); } c.stroke(); }
  // postes com luz (rua do pai e a sua)
  for (let i = 0; i < 12; i++) { const a = 14.6 + i * 2.7, q = atras(a, 0.9, 260); if (!q || a > 46) continue; const z = q.z, yy = q.y - 560 * z, lx = q.x + 74 * z; c.strokeStyle = tom(0.3); c.lineWidth = 9 * z; c.beginPath(); c.moveTo(q.x, q.y + 26); c.lineTo(q.x, yy + 20 * z); c.quadraticCurveTo(q.x, yy, q.x + 24 * z, yy); c.lineTo(lx, yy); c.stroke(); const g = c.createLinearGradient(0, yy, 0, q.y); g.addColorStop(0, "rgba(235,240,250,.34)"); g.addColorStop(1, "rgba(235,240,250,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(lx - 12 * z, yy + 6); c.lineTo(lx + 12 * z, yy + 6); c.lineTo(lx + 150 * z, q.y + 20); c.lineTo(lx - 150 * z, q.y + 20); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(lx, yy + 5 * z, 20 * z, 7 * z, 0, 0, 7); c.fill(); }
  // relógios de rua: cinco da manhã, dez e quarenta da noite
  for (const [a, h] of [[TAB.a.x(14.75) + 0.9, "05:00"], [TAB.a.x(17.0) + 0.5, "22:40"]]) { const q = atras(a, 0.94, 160); if (!q) continue; const z = q.z, yy = q.y - 505 * z; c.fillStyle = tom(0.34); c.fillRect(q.x - 6 * z, yy, 12 * z, 525 * z); c.fillStyle = "#050506"; c.strokeStyle = tom(0.7); c.lineWidth = 6 * z; c.beginPath(); c.roundRect(q.x - 118 * z, yy - 60 * z, 236 * z, 104 * z, 16 * z); c.fill(); c.stroke(); texto(c, h, q.x, yy - 6 * z, { tam: 76 * z, peso: 800, op: 1 }); }
  c.restore();
  // nuvens: aparecem quando a câmera sobe
  if (CAM.y > 5) for (let i = 0; i < 22; i++) { const p = 0.35 + rnd(i * 3) * 0.5, a = 70 + i * 3.1, al = 9 + rnd(i * 7) * 16, x = CAM.ax * W + (a - CAM.x) * CAM.zx * p * 0.8 + t * 6, y = CAM.ay * H - (al - CAM.y) * CAM.zy * p * 0.62, e = (0.8 + rnd(i) * 0.9) * U(); if (y < -300 || y > H + 300 || x < -1100 || x > W + 1100) continue; c.globalAlpha = (0.2 + 0.2 * rnd(i * 11)) * op * suave(R(CAM.y, 5, 11)) * suave(R(y, H * 0.24, H * 0.42)); c.drawImage(NUV[i % 3], x - 760 * e, y - 150 * e, 1520 * e, 300 * e); } c.globalAlpha = 1;
}
/** Ônibus: comprido, janelas acesas, gente dentro. perto = passa na frente de todo mundo. */
function onibus(c, x, y, z, dir, perto) { const w = 1500 * z, h = 430 * z; c.save(); c.translate(x, y); c.scale(dir, 1); if (perto) c.filter = "blur(5px)"; c.fillStyle = perto ? "#08090b" : "#1b1d22"; c.beginPath(); c.roundRect(-w / 2, -h - 40 * z, w, h, 44 * z); c.fill(); for (const k of [-0.32, 0.3]) { c.beginPath(); c.arc(w * k, -44 * z, 52 * z, 0, 7); c.fill(); } for (let i = 0; i < 9; i++) { const a = -w / 2 + (50 + i * 160) * z; c.fillStyle = perto ? "#eef2fa" : "#7d838f"; c.globalAlpha = perto ? 0.9 : 0.75; c.beginPath(); c.roundRect(a, -h + 6 * z, 128 * z, 150 * z, 12 * z); c.fill(); c.globalAlpha = 1; if (rnd(i * 3) > 0.25) { c.fillStyle = "#15171b"; c.beginPath(); c.arc(a + 62 * z, -h + 88 * z, 26 * z, 0, 7); c.fill(); c.beginPath(); c.roundRect(a + 26 * z, -h + 112 * z, 74 * z, 60 * z, 24 * z); c.fill(); } } c.fillStyle = "#fff"; c.beginPath(); c.ellipse(w / 2 - 12 * z, -96 * z, 12 * z, 20 * z, 0, 0, 7); c.fill(); c.restore(); }

// ---------- o chão ----------
const topoFim = () => xDe(43) + 6.4 + 70 * suave(R(CAM.zx, 16, 70));
function chao(c, t) {
  const ini = -20, fimx = WX(W + 20), esq = WX(-20), longe = CAM.zx < 40, passo = longe ? 4 : 8, ys = []; for (let sx = -16; sx <= W + 16; sx += passo) ys.push([sx, SY(G(WX(sx)))]);
  const caminho = () => { c.beginPath(); c.moveTo(-16, H + 20); for (const [x, y] of ys) c.lineTo(x, y); c.lineTo(W + 20, H + 20); c.closePath(); };
  const yb = SY(0), g = c.createLinearGradient(0, Math.min(yb, SY(CAM.y)), 0, H); g.addColorStop(0, "#15171b"); g.addColorStop(0.35, "#0a0b0d"); g.addColorStop(1, "#020203"); caminho(); c.fillStyle = longe ? "#020203" : g; c.globalAlpha = longe ? 1 - suave(R(CAM.zx, 40, 12)) * 0.9 : 1; c.fill(); c.globalAlpha = 1;
  if (!longe) { c.save(); caminho(); c.clip(); c.lineWidth = 2; for (let k = 1; k < 7; k++) { c.strokeStyle = `rgba(200,208,225,${0.13 - k * 0.013})`; c.beginPath(); for (let sx = -16; sx <= W + 16; sx += 16) { const wx = WX(sx), y = SY(Math.min(0, G(wx)) - 0.16 * k - 0.1 * ruido(wx * 0.6 + k * 9)); sx < 0 ? c.moveTo(sx, y) : c.lineTo(sx, y); } c.stroke(); } for (let i = Math.floor(esq * 4); i < fimx * 4; i++) { const x = i / 4 + rnd(i) * 0.2, d = 0.1 + rnd(i * 3) * 1.6; c.fillStyle = `rgba(190,198,215,${0.07 + rnd(i * 7) * 0.12})`; c.beginPath(); c.ellipse(SX(x), SY(-d), (4 + rnd(i * 5) * 13) * U(), (3 + rnd(i * 9) * 6) * U(), 0, 0, 7); c.fill(); } c.restore(); }
  const op = ERGUE > 0.004 && FRENTE > GX ? 1 : 0;
  const some = 1 - suave(R(t, 91.0, 91.75)), ap = (k) => (c.globalAlpha = k * some); ap(1);
  if (op) { // a parte que sobe: barras, uma por mês
    const a0 = Math.max(GX, esq), a1 = Math.min(FRENTE, topoFim(), fimx); let pm = 1 / 12; while (pm * ANO * CAM.zx < 11) pm *= pm < 0.3 ? 3 : pm < 0.9 ? 4 : 2; const pw = pm * ANO, pulso = 0.5 + 0.5 * Math.exp(-frac((t - B0) / BATE) * 5);
    c.save(); caminho(); c.clip(); const n0 = Math.floor((a0 - GX - ESC) / pw), n1 = Math.ceil((a1 - GX - ESC) / pw);
    for (let n = n0; n <= n1; n++) { let xa = GX + ESC + n * pw, xb = xa + pw * 0.84; if (xb < GX) continue; xa = Math.max(xa, GX); xb = Math.min(xb, a1); if (xb <= xa) continue; const xm = (xa + xb) / 2, yt = SY(G(xm)), yd = SY(GD(xm)), sx = SX(xa), w = (xb - xa) * CAM.zx, br = 0.72 + 0.28 * rnd(n * 3.3) + 0.12 * pulso * rnd(n * 7.7);
      const pf = longe ? Math.max(60, SY(0) - yt) : 620 * U(), q = c.createLinearGradient(0, yt - 10, 0, yt + pf); q.addColorStop(0, `rgba(252,180,52,${0.98 * br})`); q.addColorStop(longe ? 1 : 0.4, `rgba(236,160,38,${(longe ? 0.62 : 0.5) * br})`); if (!longe) q.addColorStop(1, "rgba(120,70,8,.10)"); c.fillStyle = q; c.fillRect(sx, yt - 60, w, H - yt + 80);
      if (yd < SY(0) - 0.5 || !longe) { const r = c.createLinearGradient(0, yd, 0, yd + (longe ? Math.max(20, SY(0) - yd) : 620 * U())); r.addColorStop(0, `rgba(120,68,10,${0.95})`); r.addColorStop(1, `rgba(${longe ? "96,54,8" : "30,17,3"},.96)`); c.fillStyle = r; ap(longe ? 1 : suave(R(anoDe(xm), 1.6, 5))); c.fillRect(sx - 0.5, yd, w + 1, H - yd + 40); ap(1); } }
    c.restore(); if (longe) { c.fillStyle = "#020203"; c.fillRect(0, SY(0) + 2, W, H); }
  }
  c.globalAlpha = 1;
  // a linha
  const apaga = marcas(t, [[0, 0.72], [2.1, 0.72], [2.3, 1], [94, 0.72]], suave), flash = Math.max(0, 1 - Math.abs(t - 2.24) / 0.5) + Math.max(0, 1 - Math.abs(t - TOMBO - 0.05) / 0.6);
  c.lineJoin = "round"; for (const [w, a] of [[26, 0.1 + 0.18 * flash], [12, 0.2 + 0.2 * flash], [longe ? 5 : 6, 1]]) { c.lineWidth = w * L(1, 0.8); c.globalAlpha = a * apaga; c.beginPath(); let nova = true; for (const [x, y] of ys) { if (op && WX(x) > GX) { c.lineTo(x, y); break; } nova ? c.moveTo(x, y) : c.lineTo(x, y); nova = false; } c.strokeStyle = "#fff"; c.stroke();
    if (op) { c.beginPath(); nova = true; for (const [x, y] of ys) { const wx = WX(x); if (wx < GX) continue; if (wx > Math.min(FRENTE, topoFim())) break; if (nova) { c.moveTo(SX(GX) > x - passo ? SX(GX) : x, nova && SX(GX) > x - passo ? SY(0) : y); nova = false; } c.lineTo(x, y); } c.strokeStyle = mix(w > 10 ? OURO : OURO2, "#ffffff", 1 - some); c.stroke(); } }
  c.globalAlpha = 1;
  if (op && FRENTE < xDe(43)) { // a ponta acesa e o caminho que ainda não existe
    const x = SX(FRENTE), y = SY(G(FRENTE)); if (x < W + 200) { c.setLineDash([3, 20]); c.lineCap = "round"; c.lineWidth = 5; c.strokeStyle = "rgba(255,230,170,.42)"; c.beginPath(); c.moveTo(x, y); c.lineTo(W + 20, y); c.stroke(); c.setLineDash([]); c.lineCap = "butt"; disco(c, x, y, 9 * U(), OURO, 1); }
  }
}

// ---------- o número que mora dentro do chão ----------
function numero(c, t) {
  const h = heroi(t), foco = t > 61.1 && t < 80 ? CAM.x : h.x; let v = saldo(anoDe(foco)), op = 0, tam = L(148, 104), cor = "#fff", rot = "", y = SY(CAM.y) + L(160, 132), x = W * CAM.ax, tr = 0;
  if (t < 34.95) { op = jan(t, 2.2, 6.7, 0.12, 0.5) + jan(t, 11.7, 13.0, 0.14, 0.3) + jan(t, 18.3, 19.75, 0.14, 0.3) + jan(t, 21.7, 26.0, 0.2, 0.35); v = 0; const b = Math.min(...[2.2, 11.95, 18.6].map((q) => (t >= q ? t - q : 9))); tr = Math.exp(-b * 7) * 0.22; if (t > 21.6 && t < 26.1) v = 2400 * suave(R(t, 21.75, 22.25)) - [[22.42, 900], [22.62, 800], [22.86, 450], [23.1, 250]].reduce((s, [q, k]) => s + k * eo(R(t, q, q + 0.16)), 0); y = SY(CAM.y) + L(160, 132); }
  else if (t < 35.49) op = 0; else if (t < 43.2) { op = R(t, 35.49, 35.6); v = Math.max(500, v); cor = NUM; tr = Math.exp(-(t - TOMBO) * 6) * 0.3; }
  else if (t < 60.95) { op = 1 - jan(t, pal("j3", 5) - 0.35, 55.6, 0.25, 0.3); cor = NUM; } else if (t < 78) { op = 1 - R(t, 77.2, 78); cor = NUM; v = t > 66.4 ? saldo(43) : Math.min(saldo(43), saldo(anoDe(Math.min(CAM.x, xDe(43))))); if (t < 61.4) v = Math.max(v, saldo(30)); }
  if (op <= 0.01) return; const a = anoDe(foco); if (t > 35.4) rot = a < 1 ? "ano 1" : `ano ${Math.min(43, Math.round(a))}`; if (t >= 56.2 && t < 61.15) { rot = "ano 30"; v = saldo(30); } if (t > 43.9 && t < 47.2) { rot = t < 45.6 ? "ano 5" : rot; }
  const e = 1 + tr; c.save(); c.globalAlpha = op; c.translate(x, y); c.scale(e, e); const g = c.createRadialGradient(0, 14, 20, 0, 14, L(430, 330)); g.addColorStop(0, "rgba(0,0,0,.8)"); g.addColorStop(0.55, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.save(); c.scale(1, 0.42); c.fillRect(-460, -460, 920, 920); c.restore();
  dinheiro(c, v, 0, 0, { tam, cor }); const sub = t < 3.4 ? "" : t < 6.7 ? "o dinheiro da família" : t > 21.7 && t < 22.42 ? "o salário do mês" : t >= 22.42 && t < 26 ? "o que sobra do mês" : rot; if (sub) texto(c, sub, 0, L(104, 78), { tam: L(38, 29), mono: true, cor: t > 35 ? OURO2 : "#c9ced8", sombra: 14 }); c.restore();
}

// ---------- o que acontece em volta do herói ----------
function coisas(c, t, h, pos) {
  const u = U();
  // a viagem para trás no tempo: as datas passam
  if (t > 3.3 && t < 6.7) for (const [x, s] of [[XF - 0.5, "hoje"], [19, "1995"], [5.2, "1965"]]) texto(c, s, SX(x), SY(0) - L(572, 372), { tam: L(112, 80), peso: 800, op: 0.9 * jan(t, 3.3, 6.65, 0.2, 0.3) });
  // o salário entra e o mês leva embora
  if (t > 21.55 && t < 24.9) { const x = SX(TAB.a.x(PARA1 + 0.6) + 1.12), y0 = SY(0), n = 24; let q = 24 * eo(R(t, 21.66, 22.2)); for (const [k, f] of [[22.42, 9], [22.62, 8], [22.86, 4], [23.1, 3]]) q -= f * eo(R(t, k, k + 0.18)); for (let i = 0; i < n; i++) { const k = cl(q - i); if (k <= 0) break; c.fillStyle = mix("#b9bec9", "#ffffff", i / n); c.globalAlpha = k; c.beginPath(); c.roundRect(x - 78 * u, y0 - (i + 1) * 17 * u, 156 * u, 12.5 * u, 4); c.fill(); } c.globalAlpha = 1; [["aluguel", 22.36, 350, 128], ["mercado", 22.56, 250, 150], ["luz e água", 22.8, 150, 140], ["remédio", 23.04, 56, 134]].forEach(([s, k, yy, dx]) => etiqueta(c, s, x + dx * u + (dx > 0 ? 1 : -1) * 60 * u * eo(R(t, k + 0.06, k + 0.9)), y0 - yy * u - 40 * u * R(t, k, k + 1.2), { k: volta(R(t, k, k + 0.2)), tam: L(38, 28), op: 1 - R(t, k + 0.75, k + 1.05) })); }
  // o caminho que podia ter sido
  if (t > 24.0 && t < 26.2) { const o = jan(t, 24.0, 26.1, 0.3, 0.3), k = eo(R(t, 24.05, 25.1)), x0 = SX(h.x + 0.3); c.save(); c.globalAlpha = o * 0.9; c.setLineDash([2, 17]); c.lineCap = "round"; c.lineWidth = 7 * u; c.strokeStyle = "#fff"; c.beginPath(); for (let i = 0; i <= 40; i++) { const q = (i / 40) * k; const px = x0 + q * W * 0.52, py = SY(0) - Math.pow(q, 2.1) * 520 * u; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore(); }
  // o celular, as contas na fila e o tijolo de ouro
  if (t > 30.6 && t < 36.2) { const m = pos.mao, k = volta(R(t, 30.75, 31.1)) * (1 - R(t, 35.0, 35.25)); if (k > 0.01) { c.save(); c.translate(m[0] + 8 * u, m[1] - 24 * u); c.rotate(0.18); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-15 * u, -27 * u, 30 * u, 54 * u, 7 * u); c.fill(); c.restore(); }
    etiqueta(c, "salário caiu", m[0] + 150 * u, m[1] - 190 * u, { k: volta(R(t, pal("g1", 5), pal("g1", 5) + 0.25)), tam: L(42, 30), op: 1 - R(t, 34.6, 34.95) }); ["aluguel", "cartão", "mercado"].forEach((s, i) => { const a = pal("g1", 6) + i * 0.22, f = R(t, pal("g1", 11), pal("g1", 11) + 0.35); etiqueta(c, s, W * L(0.8, 0.72) + 90 * u * f, SY(0) - (330 - i * 84) * u, { k: volta(R(t, a, a + 0.22)), tam: L(36, 26), fundo: mix("#8f95a1", "#3a3d45", f), op: (1 - 0.55 * f) * (1 - R(t, 34.7, 35.1)) }); });
    const a = pal("g1", 13), k2 = volta(R(t, a, a + 0.3)); if (t > a && t < TOMBO + 0.02) { const cai = R(t, TOMBO - 0.24, TOMBO), bx = lerp(m[0] + 66 * u, SX(GX + 0.32), eo(R(t, TOMBO - 0.5, TOMBO))), by = lerp(m[1] - 60 * u, SY(0) - 18 * u, cai * cai); c.save(); c.translate(bx, by); c.rotate(lerp(-0.12, 0, cai)); c.scale(k2, k2); disco(c, 0, 0, 34 * u, OURO, 0.55); c.fillStyle = OURO; c.beginPath(); c.roundRect(-74 * u, -28 * u, 148 * u, 56 * u, 9 * u); c.fill(); texto(c, "R$ 500", 0, 2, { tam: 36 * u, peso: 800, cor: "#241500" }); c.restore(); } }
  if (t >= TOMBO && t < TOMBO + 1.5) { const d = t - TOMBO, x = SX(GX + 0.32), y = SY(0); for (const [r, w, a] of [[620, 9, 0], [420, 5, 0.09]]) { const k = R(d, a, a + 0.85); if (k > 0 && k < 1) { c.globalAlpha = 1 - k; c.strokeStyle = OURO; c.lineWidth = w * (1 - k) + 1; c.beginPath(); c.ellipse(x, y, r * eo(k) * u, r * eo(k) * 0.32 * u, 0, 0, 7); c.stroke(); } } for (let i = 0; i < 38; i++) { const a = -PI * (0.08 + 0.84 * rnd(i)), v = (320 + rnd(i * 3) * 620) * u, vida = 0.55 + rnd(i * 5) * 0.75; if (d > vida) continue; const px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 780 * u * d * d; if (py > y + 4) continue; c.globalAlpha = 1 - d / vida; c.fillStyle = i % 3 ? OURO : "#fff"; c.beginPath(); c.arc(px, py, (2 + rnd(i * 7) * 5) * u, 0, 7); c.fill(); } c.globalAlpha = 1; }
  // ano 12: quem põe mais por mês
  if (t > 51.8 && t < 55.75) { const o = jan(t, pal("j3", 5) - 0.25, 55.7, 0.25, 0.3), a = anoDe(h.x), rende = saldo(a) * JM, y0 = SY(CAM.y) + L(205, 150), x0 = W * L(0.125, 0.27), larg = W * L(0.75, 0.46), esc = larg / 690; c.save(); c.globalAlpha = o; const g = c.createLinearGradient(0, y0 - 120 * u, 0, y0 + 60 * u); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.8)"); c.fillStyle = g; c.fillRect(0, y0 - 120 * u, W, H); const tit = [["você", 500, "#ffffff", pal("j3", 5) - 0.15], ["o dinheiro", rende, NUM, pal("j3", 5) + 0.25]]; tit.forEach(([s, v, cor, q], i) => { const y = y0 + i * L(168, 116), k = eo(R(t, q, q + 0.6)); texto(c, s, x0, y, { tam: L(46, 33), alinha: "left", peso: 700, cor, op: R(t, q - 0.1, q + 0.2), sombra: 12 }); texto(c, reais(v * k) + " por mês", x0 + larg, y, { tam: L(46, 33), alinha: "right", peso: 700, cor, op: R(t, q - 0.1, q + 0.2), sombra: 12 }); c.fillStyle = "rgba(255,255,255,.14)"; c.beginPath(); c.roundRect(x0, y + L(38, 27), larg, L(30, 22), 15); c.fill(); c.fillStyle = cor; c.beginPath(); c.roundRect(x0, y + L(38, 27), Math.max(30, v * esc * k), L(30, 22), 15); c.fill(); }); c.restore(); }
}

// ---------- o gráfico ----------
function grafico(c, t) {
  if (t < VIRA + 0.5 || t > 92) return; const o = R(t, VIRA + 1.1, VIRA + 1.8) * (1 - R(t, 90.1, 90.7)), alt = saldo(43) * VM; c.save(); c.globalAlpha = o; c.lineWidth = 2; c.setLineDash([4, 12]); c.strokeStyle = "rgba(255,255,255,.2)"; for (const v of [250000, 500000, 750000, 1000000]) { const y = SY(v * VM); c.beginPath(); c.moveTo(SX(L(0, -11)), y); c.lineTo(SX(xDe(43) + 6), y); c.stroke(); texto(c, v === 1e6 ? "1 milhão" : `${v / 1000} mil`, SX(L(0, -11)), y - 22, { tam: L(29, 22), peso: 500, alinha: "left", cor: "#aab0bc" }); } c.setLineDash([]); c.restore();
  const qs = [["avo", 4, "avô", 0], ["pai", 20.5, "pai", 1], ["voce", XF - 0.4, "você", 2], ["filha", X1.filha + 1.2, "filha", 3]];
  qs.forEach(([q, x, s, i]) => { const a = VIRA + 1.45 + i * BATE / 2, k = R(t, a, a + 0.25), fica = q === "voce"; const some = fica ? 1 - R(t, 90.6, 91.2) : 1 - R(t, 90.0, 90.7); let luz = 1; if (t > 86.4 && t < 90) { luz = lerp(1, q === "filha" || q === "voce" ? 1 : 0.35, R(t, 86.4, 86.9)); if (q === "voce") luz = lerp(luz, 0.4, R(t, 88.5, 89)); } if (t >= 89.6) luz = fica ? lerp(0.4, 1, R(t, 89.7, 90.0)) : lerp(q === "filha" ? 1 : 0.35, 0.15, R(t, 89.7, 90.3));
    if (!(fica && t > 90.6)) pessoa(c, { quem: q, X: x, px: SX(x), py: SY(G(x)) - 2, s: CAM.zf, luz: luz * k, op: k * (fica ? 1 : some), par: 1, t, plano: true, bf: q === "avo" ? [56, 74] : null });
    const yy = SY(G(x)) + (i === 3 ? -CAM.zf * 1.95 - 26 : 42); texto(c, s, SX(x), yy, { tam: L(38, 30), peso: 700, op: k * some, cor: luz > 0.6 ? "#fff" : "#8b909b", sombra: 10 }); });
  const v = eo(R(t, VIRA + 2.55, VIRA + 2.95)), w = eo(R(t, VIRA + 3.1, VIRA + 3.5)), fim = 1 - R(t, 90.0, 90.5), xd = SX(xDe(vert() ? 24.5 : 23)), y1 = SY(L(640000, 690000) * VM), pas = L(64, 48);
  texto(c, "você guardou", xd, y1, { tam: L(34, 26), peso: 500, alinha: "right", cor: "#d4d8e0", op: v * fim }); texto(c, "R$ 180 mil", xd, y1 + pas * 0.78, { tam: L(58, 44), peso: 800, alinha: "right", op: v * fim });
  texto(c, "o tempo pôs", xd, y1 + pas * 2.05, { tam: L(34, 26), peso: 500, alinha: "right", cor: OURO2, op: w * fim }); texto(c, "R$ 859 mil", xd, y1 + pas * 2.83, { tam: L(58, 44), peso: 800, alinha: "right", cor: NUM, op: w * fim });
}

// ---------- o quadro ----------
/** Põe o mundo no estado do instante t (quanto o chão subiu e até onde) e devolve o herói. */
function arruma(t) {
  ERGUE = t < TOMBO ? 0 : t < 60 ? 1 : 1 - suave(R(t, 89.95, 91.7)); ESC = t < 50.1 ? 0 : t < 56 ? TAB.e.x(t) - X1.d : 0; const h = heroi(t);
  if (t < TOMBO || t > 91.8) FRENTE = -1; else if (t >= 61.15) FRENTE = 1e4;
  else FRENTE = t < 36.6 ? lerp(GX + 0.05, XF + 2.4, eo(R(t, TOMBO, 36.6))) : Math.max(h.x, t > 43.1 && t < 44.2 ? xDe(5) : 0, t > 47.1 && t < 48.3 ? xDe(11.5) : 0, t > 55.4 && t < 56.7 ? xDe(29.4) : 0) + 2.0 + 0.4 * Math.sin(t);
  return h;
}
function mundo(c, t) {
  const h = arruma(t); CAM = camera(t); if (t >= 61.15 && t < 66.2) FRENTE = Math.max(h.x + 2, CAM.x + lerp(0.6, 9, R(t, 65, 66.2)) + 1.1);
  c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; ceu(c, t); sois(c, t); cenario(c, t);
  if (t > 14.9 && t < 17.4) { const y = SY(0) + 6; const k = R(t, 15.2, 16.15), k2 = R(t, 16.15, 17.1); if (k > 0 && k < 1) onibus(c, lerp(-900, W + 900, k), y, U() * 1.02, 1, false); if (k2 > 0 && k2 < 1) onibus(c, lerp(W + 900, -900, k2), y, U() * 1.02, -1, false); }
  chao(c, t); grafico(c, t);
  if (t > 82.5 && t < 90.6) return;
  const s = CAM.zf, P = (x) => ({ px: SX(x), py: SY(G(x)) }), fora = t > VIRA + 0.3 && t < 90.6;
  // gente que anda junto e volta
  if (t > 36.6 && t < 43.2) for (let i = 0; i < 8; i++) { const vira = 39.75 + rnd(i * 3) * 0.75, x0 = XF + (i - 4.4) * 0.92 + rnd(i) * 0.5, ida = V0 * (0.68 + rnd(i * 5) * 0.12), x = t < vira ? x0 + ida * Math.max(0, t - 36.6) : x0 + ida * (vira - 36.6) - V0 * (0.95 + 0.25 * rnd(i * 7)) * Math.max(0, t - vira - 0.3), d = t < vira ? 1 : lerp(1, -1, suave(R(t, vira, vira + 0.3))), pr = i % 2; if (Math.abs(d) < 0.08) continue; pessoa(c, { quem: "gente", sem: i, X: x, ...P(x), s: s * (0.93 + 0.1 * rnd(i * 9)), luz: 0.2 + 0.12 * rnd(i), dir: d, par: Math.abs(d) < 1 ? 1 : 0, op: R(t, 36.6 + i * 0.05, 37.1 + i * 0.05) * (1 - R(t, 42.4, 43.1)) }); }
  // o avô e o pai na mesma rua, no mesmo passo
  if (t > 27.7 && t < 30.6) [["avo", -1.0, 27.84], ["pai", 0.98, 28.1]].forEach(([q, d, a]) => { const x = h.x + d; pessoa(c, { quem: q, X: h.x, ...P(x), s, luz: 0.22 * jan(t, a, 30.5, 0.35, 0.5) - 0.02, op: Math.min(1, 6 * jan(t, a, 30.5, 0.35, 0.5)), par: h.par, t, bf: q === "avo" ? [62, 70] : null }); });
  let pos = null;
  if (!fora && !(t > 3.55 && t < 5.2)) {
    let luz = 1, bf = null, bt = null, olha = 0, lean = 0; if (h.quem === "avo") bf = [62, 70];
    if (t < 5) { luz = lerp(1, 0.16, eo(R(t, 2.14, 2.4))); const ac = jan(t, 0.18, 1.62, 0.3, 0.3); bf = ac > 0 ? [148 + Math.sin(t * 13) * 13, 16, ac] : [62, 4, jan(t, 1.72, 3, 0.22, 0.2)]; olha = 0.75 * jan(t, 1.8, 3.4, 0.25, 0.2); if (t > 3.3) luz = 0; }
    if (h.quem === "pai" && t > 20 && t < 21.7) { const k = jan(t, 20.1, 21.5, 0.35, 0.35); bf = [118, 78, k]; olha = 0.35 * k; } if (h.quem === "pai" && t > 21.7 && t < 24.6) olha = 0.28 * jan(t, 21.9, 24.4, 0.3, 0.4) + 0.4 * jan(t, 23.1, 24.4, 0.3, 0.3);
    if (t > 30.5 && t < 35.6) { const k = jan(t, 30.55, 35.55, 0.4, 0.25); bf = [38, 74, k]; olha = 0.42 * jan(t, 30.7, 34.4, 0.3, 0.3); } if (t > 35.0 && t < 36.4) olha = 0.7 * jan(t, 35.2, 36.4, 0.2, 0.3);
    if (t > 42 && t < 43.6) luz = 1; if (t > 48.9 && t < 55.6) olha = 0.7 * jan(t, 49.0, 51.6, 0.3, 0.4) + 0.25 * R(t, 51.4, 52) + 0.0; if (h.quem === "velho") { bf = h.senta ? [lerp(22, 48, h.senta), lerp(28, 44, h.senta)] : [20, 30]; olha = 0.2 + 0.15 * h.senta; luz = lerp(1, 0.55, R(t, 60, 61)); }
    if (t > 90) { luz = 1; if (t > 92.4) { bf = [62, 4, jan(t, 92.5, 93.75, 0.25, 0.3)]; olha = 0.75 * jan(t, 92.45, 93.8, 0.25, 0.3); } }
    pos = pessoa(c, { quem: h.quem, X: h.x, ...P(h.x), s, par: h.par, senta: h.senta || 0, luz, bf, bt, olha, lean, t });
  }
  if (t > 65.4 && t < VIRA + 1.7) { const x = X1.filha, acende = eo(R(t, pal("m2", 3) - 0.05, pal("m2", 3) + 0.5)); // a silhueta contra o sol, depois a filha
    for (const [q, d, a, b] of [["avo", -1.35, pal("n1", 6), 77.6], ["pai", 1.35, pal("n2", 5), 77.6]]) if (t > a - 0.1 && t < b) pessoa(c, { quem: q, X: 0.3, ...P(x + d * 0.98), s, luz: 0.95 * jan(t, a - 0.1, b, 0.4, 0.5), op: Math.min(1, 6 * jan(t, a - 0.1, b, 0.4, 0.5)), par: 1, t, plano: true, tinta: null, bf: q === "avo" ? [56, 74] : null, dir: 1 });
    pessoa(c, { quem: "filha", X: 0.3, ...P(x), s, luz: acende, op: 1 - R(t, VIRA + 1.2, VIRA + 1.6), tinta: acende < 0.02 ? "#120b03" : null, par: 1, t, plano: true, olha: 0.5 * jan(t, 77.2, VIRA + 1, 0.5, 0.5) }); if (acende > 0 && acende < 1) { c.globalAlpha = (1 - acende) * 0.8; c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.ellipse(SX(x), SY(G(x)) - 190 * U(), 420 * acende * U(), 480 * acende * U(), 0, 0, 7); c.stroke(); c.globalAlpha = 1; } }
  if (pos) coisas(c, t, h, pos); else coisas(c, t, h, { mao: [W / 2, H / 2] });
  // passa na frente: a árvore e o ônibus trocam a pessoa
  { const d = (T1 - t) * V0 * CAM.zx * 2.0, x = W * CAM.ax + d; if (Math.abs(d) < W * 1.3) { const w = 210 * U(), g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, "rgba(3,3,4,0)"); g.addColorStop(0.16, "#030304"); g.addColorStop(0.84, "#030304"); g.addColorStop(1, "rgba(3,3,4,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(x - w * 0.86, 0); c.quadraticCurveTo(x - w * 0.7, H * 0.4, x - w * 1.1, H); c.lineTo(x + w * 1.2, H); c.quadraticCurveTo(x + w * 0.7, H * 0.45, x + w * 0.9, 0); c.fill(); } }
  { const k = R(t, T2 - 0.62, T2 + 0.62); if (k > 0 && k < 1) onibus(c, lerp(-1500, W + 1500, k) * 1, SY(0) + 150 * U(), U() * 1.75, 1, true); }
}
let ANT = null;
function cena(c, t) {
  // borrão de movimento: quando a câmera corre, o quadro é a média de vários instantes
  arruma(t); const A = camera(Math.max(0, t - 1 / 60)), B = camera(t + 1 / 60), vx = Math.abs(B.x - A.x) * B.zx, vz = Math.abs(Math.log(B.zx / A.zx)) * W * 0.5, salto = Math.max(jan(t, 43.15, 44.25, 0.2, 0.2), jan(t, 47.15, 48.35, 0.2, 0.2), jan(t, 55.4, 56.65, 0.2, 0.2)), n = Math.round(cl(Math.max(vx, vz) / 22, 1 + 7 * salto, 11));
  if (n <= 1) mundo(c, t); else { ANT ||= Object.assign(document.createElement("canvas"), { width: W, height: H }); const x = ANT.getContext("2d"); for (let i = 0; i < n; i++) { const q = Math.max(0, t + ((i + 0.5) / n - 0.5) / 30 * 0.8); x.save(); mundo(x, q); x.restore(); c.globalAlpha = 1 / (i + 1); c.globalCompositeOperation = "source-over"; c.drawImage(ANT, 0, 0); } c.globalAlpha = 1; arruma(t); CAM = camera(t); }
  numero(c, t);
  // brilho
  LC.globalCompositeOperation = "source-over"; LC.filter = "none"; LC.drawImage(c.canvas, 0, 0, LUZ.width, LUZ.height); c.save(); c.globalCompositeOperation = "lighter"; c.imageSmoothingQuality = "high"; const mm = LUZ.width; LC.filter = `brightness(.62) contrast(1.9) blur(${(mm * 0.022).toFixed(1)}px)`; LC.drawImage(LUZ, 0, 0); c.globalAlpha = 0.62; c.drawImage(LUZ, 0, 0, W, H); LC.filter = `blur(${(mm * 0.075).toFixed(1)}px)`; LC.drawImage(LUZ, 0, 0); c.globalAlpha = 0.5; c.drawImage(LUZ, 0, 0, W, H); c.restore(); LC.filter = "none";
  c.drawImage(VIN, 0, 0);
  for (const [q, d, f, x, y] of [[VIRA, 0.6, 0.6, W / 2, H * L(0.42, 0.5)], [TOMBO, 0.42, 0.62, SX(GX + 0.32), SY(0)]]) if (t >= q && t < q + d) { const k = Math.pow(1 - (t - q) / d, 1.6) * f, g = c.createRadialGradient(x, y, 0, x, y, H * 0.62); g.addColorStop(0, "rgba(255,226,150,1)"); g.addColorStop(0.3, "rgba(255,186,70,.5)"); g.addColorStop(1, "rgba(255,150,30,0)"); c.save(); c.globalCompositeOperation = "lighter"; c.globalAlpha = k; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
  const nota = Math.max(jan(t, 44.2, 60.6, 0.4, 0.4), jan(t, VIRA + 2, 90.2, 0.4, 0.4)); if (nota > 0) { texto(c, "Simulação: R$ 500 por mês, corrigidos pela inflação, a 6% ao ano acima dela.", W / 2, H * L(0.779, 0.95), { tam: L(27, 20), peso: 500, cor: "#d4d8e0", op: 0.78 * nota, sombra: 12 }); texto(c, "Valores de hoje. Não é garantia de rendimento.", W / 2, H * L(0.779, 0.95) + L(36, 27), { tam: L(27, 20), peso: 500, cor: "#d4d8e0", op: 0.78 * nota, sombra: 12 }); }
  c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.085; const f = Math.round(t * 30), ox = -Math.floor(rnd(f) * 200), oy = -Math.floor(rnd(f + 9) * 200); for (let y = oy; y < H; y += 540) for (let x = ox; x < W; x += 540) c.drawImage(NZ[f % 5], x, y); c.restore();
  legenda(c, t);
}
