// motor.js: "Olha pro chão". Um mundo só, visto de lado, com uma câmera que nunca corta. Tudo sai do tempo t.
let W = 1080, H = 1920, D = null, FAL = {};
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, frac = (x) => x - Math.floor(x);
const eo = (k) => 1 - Math.pow(1 - cl(k), 3), ei = (k) => Math.pow(cl(k), 3), eio = (k) => ((k = cl(k)), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), suave = (k) => ((k = cl(k)), k * k * (3 - 2 * k));
const volta = (k) => ((k = cl(k)), 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2));
const R = (t, a, b) => cl((t - a) / (b - a)), jan = (t, a, b, e = 0.3, s = 0.3) => Math.min(R(t, a, a + e), 1 - R(t, b - s, b));
const rnd = (i) => frac(Math.sin(i * 127.1 + 311.7) * 43758.5453), PI = Math.PI, RAD = PI / 180;
const ruido = (x) => { const i = Math.floor(x), f = suave(x - i); return lerp(rnd(i), rnd(i + 1), f); };
const vert = () => H > W, L = (v, h) => (vert() ? v : h);
const cores = (h) => (h[0] === "#" ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g).slice(0, 3).map(Number));
const mix = (a, b, k) => { const x = cores(a), y = cores(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], cl(k)))).join(",")})`; };
/** Valor que passa por marcas [[instante, valor], ...] com suavidade. */
function marcas(t, m, e = eio) { if (t <= m[0][0]) return m[0][1]; for (let i = 0; i < m.length - 1; i++) if (t < m[i + 1][0]) return lerp(m[i][1], m[i + 1][1], (m[i][2] || e)((t - m[i][0]) / (m[i + 1][0] - m[i][0]))); return m[m.length - 1][1]; }

// ---------- a conta ----------
const JM = Math.pow(1.06, 1 / 12) - 1, PMT = 500, ANO = 2.2, VM = 3e-5; // 6% ao ano acima da inflação; 2,2 m por ano; 3 cm de altura por mil reais
const saldo = (a) => (a <= 0 ? 0 : a <= 30 ? (PMT * (Math.pow(1 + JM, 12 * a) - 1)) / JM : saldo(30) * Math.pow(1.06, a - 30));
const guardado = (a) => 12 * PMT * cl(a, 0, 30);
const reais = (v) => "R$ " + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
let GX = 38.4; // onde o chão começa a subir
let ERGUE = 1, FRENTE = -1, ESC = 0;
const anoDe = (x) => (x - GX) / ANO, xDe = (a) => GX + a * ANO;
// o chão só sobe até onde já se andou (FRENTE); dali em diante ele segue plano
const G = (x) => ((x = Math.min(x, FRENTE)), x <= GX || ERGUE <= 0 ? 0 : saldo(Math.min(anoDe(x), 43)) * VM * ERGUE), GD = (x) => ((x = Math.min(x, FRENTE)), x <= GX || ERGUE <= 0 ? 0 : guardado(anoDe(x)) * VM * ERGUE);

// ---------- câmera ----------
let CAM = { x: 0, y: 0, zx: 240, zy: 240, zf: 240, ax: 0.5, ay: 0.64 };
const SX = (wx) => CAM.ax * W + (wx - CAM.x) * CAM.zx, SY = (wy) => CAM.ay * H - (wy - CAM.y) * CAM.zy, WX = (sx) => CAM.x + (sx - CAM.ax * W) / CAM.zx;

// ---------- pessoas ----------
const PASSO = 0.6;
/** Pés no chão de verdade: cada pé fica parado enquanto apoia e só anda no ar. Devolve a posição de cada pé, em metros, a partir da pessoa. */
function pes(X, par, chao) {
  return [0, 1].map((j) => {
    const c = (X + j * PASSO) / (2 * PASSO), n = Math.floor(c), u = c - n, p0 = n * 2 * PASSO - j * PASSO + 0.62 * PASSO, ap = 0.6;
    let fx, ar = 0, gira = 0;
    if (u < ap) { fx = p0; gira = u < 0.08 ? -0.35 * (1 - u / 0.08) : u > 0.46 ? 0.75 * ((u - 0.46) / 0.14) : 0; } else { const k = (u - ap) / (1 - ap); fx = p0 + 2 * PASSO * suave(k); ar = Math.sin(k * PI) * 0.1; gira = lerp(0.75, -0.35, suave(k)); }
    const nx = X + (j ? -0.09 : 0.08); fx = lerp(fx, nx, par); return { x: fx - X, y: chao(fx) - chao(X) + ar * (1 - par), g: gira * (1 - par) };
  });
}
function capsula(c, a, b, ra, rb) { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), q = Math.asin(cl((ra - rb) / Math.max(1e-6, Math.hypot(b[0] - a[0], b[1] - a[1])), -1, 1)), n = PI / 2 - q; c.moveTo(a[0] + Math.cos(d + n) * ra, a[1] + Math.sin(d + n) * ra); c.arc(a[0], a[1], ra, d + n, d - n + 2 * PI); c.arc(b[0], b[1], rb, d - n, d + n); c.closePath(); }
const VEST = {
  avo: { barriga: 0.115, peito: 0.125, quadril: 0.108, calca: [0.088, 0.074, 0.062], braco: [0.055, 0.045], lean: 11 },
  pai: { barriga: 0.112, peito: 0.132, quadril: 0.108, calca: [0.082, 0.062, 0.05], braco: [0.058, 0.046], lean: 5 },
  voce: { barriga: 0.102, peito: 0.126, quadril: 0.102, calca: [0.078, 0.058, 0.046], braco: [0.057, 0.045], lean: 4 },
  velho: { barriga: 0.122, peito: 0.128, quadril: 0.11, calca: [0.084, 0.066, 0.054], braco: [0.056, 0.045], lean: 15 },
  filha: { barriga: 0.086, peito: 0.108, quadril: 0.1, calca: [0.076, 0.052, 0.04], braco: [0.044, 0.036], lean: 1 },
  gente: { barriga: 0.1, peito: 0.122, quadril: 0.104, calca: [0.08, 0.06, 0.05], braco: [0.055, 0.045], lean: 5 },
};
/**
 * Uma pessoa de perfil. X é onde ela está no mundo; px, py e s dizem onde e em que tamanho ela aparece.
 * luz: 0 apaga, 1 acende. par: 0 andando, 1 em pé parada. senta: 0 a 1. bf e bt: braço da frente e de trás [ombro, cotovelo] em graus, com força k.
 */
function pessoa(c, { quem = "voce", X, px, py, s, luz = 1, op = 1, par = 0, dir = 1, lean = 0, senta = 0, bf = null, bt = null, olha = 0, chao = G, t = 0, tinta = null, sem = 0, contorno = false, plano = false }) {
  if (op <= 0.003 || s <= 0) return; const v = VEST[quem] || VEST.gente, f = plano ? () => 0 : chao, P = pes(X, par, f), u = frac(X / (2 * PASSO));
  const inc = plano ? 0 : Math.atan((chao(X + 0.3) - chao(X - 0.3)) / 0.6), lea = (v.lean + lean + inc / RAD * 0.42 * dir) * RAD;
  let quad = [0.012 + 0.02 * senta, lerp(lerp(0.925, 0.952, par), 0.36, senta) - (1 - par) * (0.03 + 0.018 * Math.cos(4 * PI * (u - 0.04)))]; quad[1] += Math.min(0, Math.min(P[0].y, P[1].y) * 0.55);
  if (senta > 0) { P[0].x = lerp(P[0].x, 0.62, senta); P[1].x = lerp(P[1].x, 0.5, senta); for (const p of P) p.y = lerp(p.y, chao(X + p.x) - chao(X), senta); }
  const M = (x, y) => [px + dir * x * s, py - y * s], an = (o, a, r) => [o[0] + Math.sin(a) * r, o[1] - Math.cos(a) * r];
  const peito = [quad[0] + Math.sin(lea) * 0.42, quad[1] + Math.cos(lea) * 0.42], ombro = [quad[0] + Math.sin(lea) * 0.47, quad[1] + Math.cos(lea) * 0.47], nuca = [ombro[0] + Math.sin(lea * 0.8) * 0.1 + 0.01, ombro[1] + Math.cos(lea * 0.8) * 0.1], cab = [nuca[0] + 0.03 + olha * 0.03, nuca[1] + 0.105 - Math.abs(olha) * 0.02], giro = (v.lean * 0.3) * RAD + olha * 0.62;
  const perna = (p) => { const tz = [p.x - 0.015 + Math.sin(p.g) * -0.05, p.y + 0.075 + Math.max(0, p.g) * 0.07], dx = tz[0] - quad[0], dy = quad[1] - tz[1], d = cl(Math.hypot(dx, dy), 0.1, 0.879), fi = Math.atan2(dx, dy), a = Math.acos(cl(d / 0.88, -1, 1)); const j = an(quad, fi + a, 0.44), k = Math.hypot(dx, dy) > 0.879 ? an(quad, fi, 0.879) : tz; return { j, k, g: p.g + inc * dir * (senta > 0.5 ? 0.4 : 1) }; };
  const pn = P.map(perna), sw = (1 - par) * 26; const braco = (base, alvo) => { let a = base; if (alvo) a = [lerp(base[0], alvo[0], alvo[2] ?? 1), lerp(base[1], alvo[1], alvo[2] ?? 1)]; const a1 = a[0] * RAD, a2 = a1 + a[1] * RAD, co = an(ombro, a1, 0.285); return { co, a1, mao: an(co, a2, 0.255) }; };
  const bF = braco([-sw * Math.cos(2 * PI * u) + 3, 14 + (1 - par) * 10], bf), bT = braco([sw * Math.cos(2 * PI * u) + 2, 14 + (1 - par) * 10], bt);
  const claro = tinta || mix("#26282d", "#ffffff", luz), meio = tinta || mix("#1b1c20", "#b4b9c4", luz), somb = tinta || mix("#1f2125", "#d5d9e1", luz), risco = mix("#0c0d0f", "#8d93a0", luz);
  c.save(); c.globalAlpha *= op; c.lineJoin = c.lineCap = "round";
  const cheia = (cor, fn) => { c.beginPath(); fn(); if (contorno) { c.strokeStyle = cor; c.lineWidth = Math.max(1, s * 0.011); c.stroke(); } else { c.fillStyle = cor; c.fill(); } }, linha = (cor, w, pts) => { c.beginPath(); pts.forEach((q, i) => (i ? c.lineTo(...M(...q)) : c.moveTo(...M(...q)))); c.strokeStyle = cor; c.lineWidth = w * s; c.stroke(); };
  const cap = (a, b, ra, rb) => capsula(c, M(...a), M(...b), ra * s, rb * s);
  const pe = (q, cor) => { const o = M(...q.k), g = -q.g * dir; c.save(); c.translate(...o); c.rotate(g * -1 * (dir > 0 ? 1 : 1)); c.scale(dir, 1); cheia(cor, () => { const z = s; c.moveTo(-0.055 * z, -0.03 * z); c.lineTo(-0.062 * z, 0.05 * z); c.quadraticCurveTo(-0.062 * z, 0.075 * z, -0.04 * z, 0.075 * z); c.lineTo(0.165 * z, 0.075 * z); c.quadraticCurveTo(0.195 * z, 0.07 * z, 0.18 * z, 0.045 * z); c.quadraticCurveTo(0.14 * z, 0.012 * z, 0.06 * z, -0.008 * z); c.lineTo(0.05 * z, -0.03 * z); c.closePath(); }); c.restore(); };
  const [ca, cj, ct] = v.calca;
  const lado = (q, cor, corpe) => { cheia(cor, () => cap(quad, q.j, ca, cj)); cheia(cor, () => cap(q.j, q.k, cj, ct)); pe(q, corpe); };
  // atrás: braço, coisas e perna de trás
  if (quem === "pai") { linha(meio, 0.012, [[bT.mao[0] - 0.055, bT.mao[1] - 0.03], [bT.mao[0], bT.mao[1] + 0.015], [bT.mao[0] + 0.055, bT.mao[1] - 0.03]]); cheia(meio, () => { const [x, y] = M(bT.mao[0] - 0.1, bT.mao[1] - 0.03); c.roundRect(dir > 0 ? x : x - 0.2 * s, y, 0.2 * s, 0.125 * s, 0.03 * s); }); }
  cheia(meio, () => cap(ombro, bT.co, v.braco[0], v.braco[1])); cheia(meio, () => cap(bT.co, bT.mao, v.braco[1], 0.034)); cheia(meio, () => c.arc(...M(...bT.mao), 0.042 * s, 0, 7));
  lado(pn[1], meio, meio);
  if (quem === "filha") { const vento = Math.sin(t * 2.1) * 0.03; // casaco comprido ao vento
    cheia(somb, () => { c.moveTo(...M(quad[0] + 0.1, quad[1] + 0.12)); c.lineTo(...M(quad[0] + 0.13, quad[1] - 0.36)); c.quadraticCurveTo(...M(quad[0] - 0.05, quad[1] - 0.42 + vento), ...M(quad[0] - 0.3 - vento, quad[1] - 0.36 + vento)); c.quadraticCurveTo(...M(quad[0] - 0.14, quad[1] - 0.1), ...M(quad[0] - 0.09, quad[1] + 0.14)); c.closePath(); }); }
  lado(pn[0], somb, claro);
  if (quem === "voce") cheia(meio, () => { const o = [ombro[0] - 0.17, ombro[1] - 0.05], q = [quad[0] - 0.15, quad[1] + 0.12]; cap(o, q, 0.075, 0.095); });
  // tronco: ombro redondo e barra reta da roupa
  { const ex = [Math.cos(lea), -Math.sin(lea)], q = (o, k, y) => M(o[0] + ex[0] * k + Math.sin(lea) * y, o[1] + ex[1] * k + Math.cos(lea) * y), hb = v.quadril + (quem === "filha" ? -0.004 : 0.018), y0 = senta > 0.4 ? -0.03 : quem === "filha" ? 0.0 : -0.075, ab = [lerp(quad[0], peito[0], 0.45), lerp(quad[1], peito[1], 0.45)];
    cheia(claro, () => { c.moveTo(...q(quad, -hb, y0)); c.lineTo(...q(quad, hb, y0)); c.quadraticCurveTo(...q(ab, v.barriga + 0.022, -0.02), ...q(peito, v.peito, 0)); c.lineTo(...q(peito, -v.peito, 0)); c.quadraticCurveTo(...q(ab, -v.barriga + 0.012, 0), ...q(quad, -hb, y0)); c.closePath(); });
    cheia(claro, () => c.arc(...M(...peito), v.peito * s, 0, 7)); }
  cheia(claro, () => cap([ombro[0], ombro[1]], nuca, 0.066, 0.05));
  // cabeça
  c.save(); c.translate(...M(...cab)); c.scale(dir, 1); c.rotate(giro); const z = s, el = (cor, x, y, rx, ry, r = 0) => cheia(cor, () => c.ellipse(x * z, y * z, rx * z, ry * z, r, 0, 7));
  if (quem === "filha") { const w = (k) => Math.sin(t * 2.4 - k * 2.2) * 0.035 * k; cheia(somb, () => { c.moveTo(0.02 * z, -0.128 * z); c.bezierCurveTo(-0.12 * z, -0.15 * z, -0.15 * z, -0.02 * z, (-0.2 + w(0.5)) * z, (0.1 + w(0.6)) * z); c.quadraticCurveTo((-0.26 + w(1)) * z, (0.2 + w(1)) * z, (-0.36 + w(1.2)) * z, (0.19 + w(1.4) * 1.5) * z); c.quadraticCurveTo((-0.22 + w(0.8)) * z, (0.3 + w(1)) * z, (-0.1 + w(0.4)) * z, 0.2 * z); c.quadraticCurveTo(-0.03 * z, 0.1 * z, 0.0, 0.02 * z); c.closePath(); }); }
  el(claro, 0, 0, 0.088, 0.115); cheia(claro, () => { c.moveTo(0.078 * z, -0.03 * z); c.lineTo(0.111 * z, 0.022 * z); c.lineTo(0.078 * z, 0.034 * z); c.closePath(); }); cheia(claro, () => c.ellipse(0.03 * z, 0.075 * z, 0.055 * z, 0.045 * z, 0, 0, 7));
  if (quem === "avo") { cheia(somb, () => c.ellipse(0.005 * z, -0.062 * z, 0.235 * z, 0.03 * z, -0.06, 0, 7)); cheia(claro, () => { c.moveTo(-0.105 * z, -0.066 * z); c.quadraticCurveTo(-0.1 * z, -0.2 * z, -0.01 * z, -0.188 * z); c.quadraticCurveTo(0.1 * z, -0.2 * z, 0.108 * z, -0.07 * z); c.closePath(); }); c.beginPath(); c.moveTo(-0.1 * z, -0.092 * z); c.quadraticCurveTo(0, -0.072 * z, 0.105 * z, -0.094 * z); c.strokeStyle = risco; c.lineWidth = 0.02 * z; c.stroke(); el(claro, 0.05, 0.09, 0.05, 0.05); }
  if (quem === "pai") { cheia(somb, () => { c.moveTo(-0.098 * z, -0.03 * z); c.quadraticCurveTo(-0.11 * z, -0.145 * z, 0.0, -0.142 * z); c.quadraticCurveTo(0.09 * z, -0.14 * z, 0.096 * z, -0.05 * z); c.lineTo(0.2 * z, -0.03 * z); c.quadraticCurveTo(0.19 * z, -0.062 * z, 0.1 * z, -0.066 * z); c.lineTo(0.09 * z, -0.03 * z); c.closePath(); }); }
  if (quem === "voce") { cheia(somb, () => { c.moveTo(-0.092 * z, 0.045 * z); c.quadraticCurveTo(-0.135 * z, -0.12 * z, -0.02 * z, -0.142 * z); c.quadraticCurveTo(0.085 * z, -0.155 * z, 0.1 * z, -0.06 * z); c.quadraticCurveTo(0.03 * z, -0.085 * z, -0.02 * z, -0.045 * z); c.quadraticCurveTo(-0.045 * z, 0.0, -0.05 * z, 0.05 * z); c.closePath(); }); }
  if (quem === "velho") { cheia(somb, () => { c.moveTo(-0.09 * z, 0.05 * z); c.quadraticCurveTo(-0.12 * z, -0.06 * z, -0.06 * z, -0.1 * z); c.quadraticCurveTo(-0.045 * z, -0.03 * z, -0.045 * z, 0.05 * z); c.closePath(); }); cheia(claro, () => c.ellipse(0.055 * z, 0.1 * z, 0.05 * z, 0.06 * z, 0.3, 0, 7)); }
  if (quem === "gente") { if (sem % 3 === 0) cheia(somb, () => c.ellipse(-0.02 * z, -0.045 * z, 0.1 * z, 0.092 * z, 0, 0, 7)); else if (sem % 3 === 1) { cheia(somb, () => { c.moveTo(0.06 * z, -0.12 * z); c.quadraticCurveTo(-0.15 * z, -0.17 * z, -0.13 * z, 0.1 * z); c.lineTo(-0.03 * z, 0.13 * z); c.quadraticCurveTo(-0.05 * z, -0.04 * z, 0.09 * z, -0.06 * z); c.closePath(); }); } else el(somb, -0.09, -0.07, 0.05, 0.05); }
  c.restore();
  if (quem === "voce") { cheia(somb, () => cap([ombro[0] - 0.075, ombro[1] + 0.045], [ombro[0] + 0.01, ombro[1] + 0.05], 0.05, 0.034)); linha(risco, 0.022, [[ombro[0] - 0.03, ombro[1] + 0.07], [ombro[0] + 0.07, ombro[1] - 0.05], [ombro[0] + 0.03, ombro[1] - 0.21]]); }
  if (quem === "avo") linha(risco, 0.014, [[quad[0] - 0.1, quad[1] + 0.05], [quad[0] + 0.12, quad[1] + 0.05]]);
  if (quem === "avo") { const m = bF.mao, a = [m[0] + 0.12, m[1] - 0.1], b = [ombro[0] - 0.42, ombro[1] + 0.34]; linha(somb, 0.026, [a, b]); cheia(somb, () => { c.moveTo(...M(b[0] - 0.02, b[1] + 0.03)); c.lineTo(...M(b[0] - 0.1, b[1] - 0.17)); c.lineTo(...M(b[0] + 0.05, b[1] - 0.13)); c.closePath(); }); }
  // braço da frente
  cheia(claro, () => cap(ombro, bF.co, v.braco[0] + 0.004, v.braco[1])); cheia(claro, () => cap(bF.co, bF.mao, v.braco[1], 0.034)); cheia(claro, () => c.arc(...M(...bF.mao), 0.044 * s, 0, 7));
  if (!contorno) linha(risco, 0.009, [an(ombro, bF.a1 - 0.2, 0.09), an(ombro, bF.a1 - 0.16, 0.25)]);
  if (quem === "velho") { const m = bF.mao, k = senta > 0.5 ? [m[0] + 0.02, chao(X + m[0] + 0.02) - chao(X)] : [m[0] + 0.05, chao(X + m[0] + 0.05) - chao(X)]; linha(somb, 0.024, [[m[0] - 0.05, m[1] + 0.03], [m[0] + 0.01, m[1] + 0.035], k]); }
  c.restore(); return { mao: M(...bF.mao), maoT: M(...bT.mao), cab: M(...cab), quad: M(...quad) };
}

// ---------- legenda ----------
// Uma linha só. A palavra da vez é branca, as já ditas ficam cinza, a palavra-chave ganha a caixinha de seleção e continua branca.
let GRUPOS = [];
const AZUL = "#5b7cfa", FL = (tam) => `700 ${tam}px Inter`;
function prepara(d, extra = []) {
  D = d; FAL = {}; GRUPOS = []; const todas = [...d.falas, ...extra].sort((a, b) => a.t0 - b.t0);
  for (const f of todas) f.pal.forEach((q, i) => { const n = f.pal[i + 1]; if (n && q[0].length <= 3 && n[1] - q[1] > 0.3) { q[1] = n[1] - 0.16; q[2] = n[1]; } }); // palavrinha solta espera a próxima
  for (const f of todas) { FAL[f.id] = f; const g = {}; for (const p of f.pal) (g[p[3]] ||= []).push(p); for (const k of Object.keys(g)) GRUPOS.push({ id: f.id, ps: g[k], a: g[k][0][1], b: g[k][g[k].length - 1][2] }); }
  GRUPOS.forEach((g, i) => { const n = GRUPOS[i + 1]; g.sai = Math.min(n ? n.a - 0.1 : 1e9, g.b + 1.1, d.dur - 0.25); g.seco = n && n.a - 0.1 <= g.b + 1.1; });
}
/** O instante da palavra n da fala. */
const pal = (id, n = 0) => FAL[id].pal[Math.min(n, FAL[id].pal.length - 1)][1];
/** Os instantes em que uma caixinha fecha, para o som. */
const caixas = () => GRUPOS.flatMap((g) => g.ps.filter((p) => p[4]).map((p) => +p[1].toFixed(3)));
function legenda(c, t) {
  const tam = L(86, 64), vao = tam * 0.34, y = H * L(0.15, 0.135);
  for (const g of GRUPOS) {
    const some = g.seco ? 0 : R(t, g.sai, g.sai + 0.12); if (t < g.a - 0.08 || some >= 1 || (g.seco && t >= g.sai)) continue;
    c.save(); c.font = FL(tam); c.letterSpacing = -tam * 0.022 + "px"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    if (g.tam !== tam) { g.tam = tam; g.l = g.ps.map((p) => c.measureText(p[0]).width); }
    const abre = g.ps.map((p, i) => (i ? eo(R(t, p[1] - 0.12, p[1] + 0.14)) : 1)), larg = g.l.reduce((s, l, i) => s + (l + (i ? vao : 0)) * abre[i], 0); let x = W / 2 - larg / 2;
    g.ps.forEach((p, i) => {
      const k = eo(R(t, p[1] - 0.07, p[1] + 0.1)), n = g.ps[i + 1], foi = n && !p[4] ? R(t, n[1] - 0.09, n[1] - 0.02) : 0, l = g.l[i];
      if (k > 0.01) {
        const bl = (1 - k) * 8 + some * 6; c.save(); c.globalAlpha = k * lerp(1, 0.47, foi) * (1 - some); c.shadowColor = "rgba(0,0,0,.7)"; c.shadowBlur = 20; c.fillStyle = "#fff"; if (bl > 0.4) c.filter = `blur(${bl.toFixed(1)}px)`; c.fillText(p[0], x, y + tam * 0.36 + (1 - k) * tam * 0.2); c.restore();
        if (p[4]) { const f = 1 - eo(R(t, p[1] - 0.07, p[1] + 0.12)), px = tam * (0.17 + 0.3 * f), py = tam * (0.69 + 0.14 * f), q = tam * 0.135, x0 = x - px - tam * 0.01, x1 = x + l + px - tam * 0.02; c.save(); c.globalAlpha = Math.min(1, k * 1.6) * (1 - some); c.strokeStyle = AZUL; c.lineWidth = Math.max(2, tam * 0.037); c.strokeRect(x0, y - py + tam * 0.02, x1 - x0, py * 2); for (const [a, b] of [[x0, -py], [x1, -py], [x0, py], [x1, py]]) { c.fillStyle = AZUL; c.fillRect(a - q / 2 - tam * 0.02, y + b + tam * 0.02 - q / 2 - tam * 0.02, q + tam * 0.04, q + tam * 0.04); c.fillStyle = "#fff"; c.fillRect(a - q / 2 + tam * 0.017, y + b + tam * 0.02 - q / 2 + tam * 0.017, q - tam * 0.034, q - tam * 0.034); } c.restore(); }
      }
      x += (l + vao) * (i ? 1 : 1);
    }); c.restore();
  }
}
/** Dinheiro grande: a moeda em branco, o valor na cor forte, letras bem juntas. */
function dinheiro(c, v, x, y, { tam, cor, op = 1 }) { const s = reais(v).slice(3); c.save(); c.globalAlpha *= op; c.font = `800 ${tam}px Inter`; c.letterSpacing = -tam * 0.052 + "px"; c.textBaseline = "middle"; c.textAlign = "left"; const a = c.measureText("R$").width, e = tam * 0.2, b = c.measureText(s).width; let q = x - (a + e + b) / 2 + tam * 0.026; c.shadowColor = "rgba(0,0,0,.85)"; c.shadowBlur = 18; c.fillStyle = cor === "#fff" ? "#8d929d" : "#ffffff"; c.fillText("R$", q, y); c.fillStyle = cor; c.fillText(s, q + a + e, y); c.restore(); }
function texto(c, s, x, y, { tam = 40, peso = 700, cor = "#fff", alinha = "center", op = 1, sombra = 0, it = false, esp = null, mono = false } = {}) { if (op <= 0.004) return; c.save(); c.globalAlpha *= op; c.font = mono ? `500 ${tam}px "JetBrains Mono"` : `${peso} ${tam}px Inter`; c.letterSpacing = (esp ?? (mono ? 0 : -tam * (peso >= 800 ? 0.035 : 0.018))) + "px"; c.textAlign = alinha; c.textBaseline = "middle"; if (sombra) { c.shadowColor = "rgba(0,0,0,.85)"; c.shadowBlur = sombra; } c.fillStyle = cor; c.fillText(s, x, y); c.restore(); }
/** Etiqueta clara: cheia = fundo branco, letra escura. */
function etiqueta(c, s, x, y, { k = 1, tam = 34, fundo = "#fff", tinta = "#0b0b0d", op = 1, risca = 0 } = {}) { if (k <= 0.01 || op <= 0.01) return; c.save(); c.globalAlpha *= op * cl(k * 1.5); c.translate(x, y); c.scale(k, k); c.font = `700 ${tam}px Inter`; c.letterSpacing = -tam * 0.02 + "px"; const w = c.measureText(s).width + tam * 1.15, h = tam * 1.62; c.fillStyle = fundo; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * 0.24); c.fill(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, tam * 0.05); if (risca > 0) { c.strokeStyle = tinta; c.lineWidth = tam * 0.1; c.beginPath(); c.moveTo(-w * 0.4, 0); c.lineTo(-w * 0.4 + w * 0.8 * risca, 0); c.stroke(); } c.restore(); }
