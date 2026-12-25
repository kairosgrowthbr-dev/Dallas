// Motor dos vídeos: tudo é desenhado a partir do tempo t, sem animação solta, para cada quadro sair igual.
const W = 1080, H = 1920;
let T = 0; // o tempo do quadro que está sendo desenhado
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - cl(k), 3);
const eio = (k) => ((k = cl(k)), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const volta = (k) => ((k = cl(k)), 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2));
const mola = (k) => ((k = cl(k)), k === 0 ? 0 : k === 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 10 - 0.75) * 2.094) + 1);
const A = (t, t0, d = 0.4) => cl((t - t0) / d);
const sn = Math.sin, cs = Math.cos, PI = Math.PI;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** A cor de luz do vídeo: borda dos cartões, chão, anel do personagem. */
let LUZ = "#7c5cff";
const tema = (c) => { LUZ = c; };
const mix = (c, p, com = "#fff") => `color-mix(in srgb,${c} ${Math.max(0, Math.min(100, p)).toFixed(0)}%,${com})`;

let D = null, F = {}, PAL = [], GR = [];
function preparar(dados) {
  D = dados; F = {}; PAL = [];
  for (const f of D.falas) { F[f.id] = f; for (const [w, a, b] of f.pal) PAL.push({ w, a, b, q: f.q, f: f.id }); }
  // grupos de até 3 palavras, quebrando na pontuação e na troca de quem fala
  GR = []; let g = [];
  const fecha = () => { if (g.length) GR.push({ ws: g, a: g[0].a, b: g[g.length - 1].b, q: g[0].q }); g = []; };
  for (const p of PAL) {
    if (g.length && (g[0].f !== p.f || g.length >= 3 || g.reduce((n, x) => n + x.w.length, 0) + p.w.length > 17)) fecha();
    g.push(p);
    if (/[.,:?!]$/.test(p.w)) fecha();
  }
  fecha();
}
const em = (id, d = 0) => F[id].t0 + d;
const fimDe = (id, d = 0) => F[id].t1 + d;
/** O instante em que a palavra n (começa em 0) da fala começa a ser dita. */
const pal = (id, n) => F[id].pal[Math.min(n, F[id].pal.length - 1)][1];
const boca = (q, t) => { const b = D.boca[q]; if (!b) return 0; const i = t * 30, j = Math.floor(i); return lerp(b[j] ?? 0, b[j + 1] ?? 0, i - j); };
const falando = (t) => D.falas.find((f) => t >= f.t0 - 0.05 && t <= f.t1 + 0.05);

// ---------- peças ----------
const st = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");
/** Uma caixa na tela. x,y é o centro. Cartão com sombra vira uma placa 3D: tem espessura, gira de leve, entra tombando e tem vidro e borda de luz. */
function cx({ x, y, w, h, r = 0, bg = "none", sh = "", op = 1, sc = 1, rot = 0, html = "", css = "", brd = "", vivo = null }) {
  if (op <= 0.001 || sc <= 0.001) return "";
  const cartao = vivo ?? (!!sh && w >= 150), f = x * 0.013 + y * 0.007;
  if (!cartao) return `<div style="position:absolute;left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${bg};${sh ? `box-shadow:${sh};` : ""}${brd ? `border:${brd};` : ""}opacity:${op};transform:scale(${sc}) rotate(${rot}deg);${css}">${html}</div>`;
  const branco = bg === "#fff", m = cl(360 / w, 0.35, 1);
  const fy = sn(T * 1.9 + f) * 7, fr = sn(T * 1.3 + f * 2) * 0.7;
  const ry = sn(T * 1.15 + f * 3) * 10 * m, rx = cs(T * 0.95 + f * 2) * 5 * m + (1 - Math.min(sc, 1)) * 64 - Math.max(0, sc - 1) * 60;
  let esp = ""; for (let i = 1; i <= 6; i++) esp += `${(-ry * 0.3 * i).toFixed(1)}px ${(i * 2.3).toFixed(1)}px 0 ${branco ? `rgb(${205 - i * 9},${202 - i * 9},${222 - i * 8})` : `rgb(${40 - i * 4},${30 - i * 3},${66 - i * 6})`},`;
  const p = (T * 0.3 + f) % 1;
  const vidro = `<div style="position:absolute;inset:0;border-radius:${r}px;overflow:hidden;pointer-events:none">${branco ? "" : `<div style="position:absolute;inset:0;background:linear-gradient(${(180 + ry * 4).toFixed(0)}deg,rgba(255,255,255,.13),transparent 36%)"></div><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.03) 0 2px,transparent 2px 7px)"></div>`}${w >= 240 && h >= 130 && p < 0.45 ? `<div style="position:absolute;top:-30%;height:160%;width:${w * 0.22}px;left:${(p * 4 - 0.5) * w}px;background:linear-gradient(90deg,transparent,rgba(255,255,255,${branco ? 0.55 : 0.17}),transparent);transform:skewX(-18deg)"></div>` : ""}</div>`;
  return `<div style="position:absolute;left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${bg};box-shadow:${esp}0 0 0 2px ${mix(LUZ, 60, "transparent")},0 0 80px -18px ${LUZ}${sh ? "," + sh : ""};${brd ? `border:${brd};` : ""}opacity:${op};transform:perspective(1500px) translateY(${fy.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc}) rotate(${rot + fr}deg);${css}">${html}${vidro}</div>`;
}
/** Texto centrado em x,y. */
function tx(s, { x, y, size = 60, cor = "#fff", peso = 800, w = 900, op = 1, sc = 1, rot = 0, f = "T", al = "center", lh = 1.08, css = "" }) {
  if (op <= 0.001 || sc <= 0.001) return "";
  if (f === "D") { const R = size * 0.06, lado = mix(cor === "#fff" ? LUZ : cor, 50, "#000"); return `<div style="position:absolute;left:${x - w / 2}px;top:${y}px;width:${w}px;text-align:${al};font:400 ${size}px/${lh} 'Lilita One',sans-serif;color:${cor};opacity:${op};transform:translateY(-50%) perspective(900px) rotateX(8deg) scale(${sc}) rotate(${rot}deg);text-shadow:${ANEL(R, "#140a26", 0, 16)},${ANEL(R, lado, R, 16)},${ANEL(R, lado, R * 2, 16)},${ANEL(R * 1.1, "#140a26", R * 2.7, 14)},0 ${(R * 5).toFixed(1)}px ${(R * 3).toFixed(1)}px rgba(0,0,0,.5),0 0 ${(size * 0.5).toFixed(0)}px ${mix(cor === "#fff" ? LUZ : cor, 70, "transparent")};${css}">${s}</div>`; }
  return `<div style="position:absolute;left:${x - w / 2}px;top:${y}px;width:${w}px;text-align:${al};font:${peso} ${size}px/${lh} ${f === "T" ? "'Nunito'" : "Figtree"},sans-serif;color:${cor};opacity:${op};transform:translateY(-50%) scale(${sc}) rotate(${rot}deg);letter-spacing:${f === "T" ? "-0.02em" : "-0.01em"};${css}">${s}</div>`;
}
const SOMBRA = "0 30px 60px -18px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.25)";
/** Entrada com pulo: devolve escala (0 antes de t0). */
const entra = (t, t0, d = 0.42) => (t < t0 ? 0 : volta(A(t, t0, d)));
const some = (t, t1, d = 0.22) => 1 - eo(A(t, t1, d));

const ic = {
  certo: (c = "#22c55e", s = 56) => `<svg width="${s}" height="${s}" viewBox="0 0 56 56" style="overflow:visible;filter:drop-shadow(0 ${(s * 0.06).toFixed(1)}px 0 rgba(0,0,0,.4)) drop-shadow(0 0 ${(s * 0.22).toFixed(1)}px ${c})"><defs><radialGradient id="ig${c.replace(/[^a-z0-9]/gi, "")}" cx="34%" cy="24%" r="88%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient></defs><circle cx="28" cy="28" r="28" fill="${c}"/><circle cx="28" cy="28" r="28" fill="url(#ig${c.replace(/[^a-z0-9]/gi, "")})"/><circle cx="28" cy="28" r="26.4" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6"/><path d="M16 29l8 8 16-17" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 2)"/><path d="M16 29l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  xis: (c = "#ef4444", s = 56) => `<svg width="${s}" height="${s}" viewBox="0 0 56 56" style="overflow:visible;filter:drop-shadow(0 ${(s * 0.06).toFixed(1)}px 0 rgba(0,0,0,.4)) drop-shadow(0 0 ${(s * 0.22).toFixed(1)}px ${c})"><defs><radialGradient id="ig${c.replace(/[^a-z0-9]/gi, "")}" cx="34%" cy="24%" r="88%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient></defs><circle cx="28" cy="28" r="28" fill="${c}"/><circle cx="28" cy="28" r="28" fill="url(#ig${c.replace(/[^a-z0-9]/gi, "")})"/><circle cx="28" cy="28" r="26.4" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6"/><path d="M18 18l20 20M38 18L18 38" stroke="rgba(0,0,0,.25)" stroke-width="6" stroke-linecap="round" transform="translate(0 2)"/><path d="M18 18l20 20M38 18L18 38" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`,
  coracao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M24 42S6 31 6 18a10 10 0 0118-6 10 10 0 0118 6c0 13-18 24-18 24z" fill="${c}"/></svg>`,
  balao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M24 6c11 0 19 7 19 16s-8 16-19 16c-2 0-4 0-6-1l-9 5 3-9c-4-3-7-7-7-11C5 13 13 6 24 6z" fill="${c}"/></svg>`,
  aviao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M44 5L4 21l15 6 6 15z" fill="${c}"/><path d="M44 5L19 27" stroke="rgba(0,0,0,.25)" stroke-width="3"/></svg>`,
  estrela: (c = "#fbbf24", s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 34 34"><path d="M17 2l4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L17 25.6 7.7 30.7l1.9-10.4L2 13l10.4-1.4z" fill="${c}"/></svg>`,
  play: (c = "#fff", s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><path d="M20 12l30 18-30 18z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/></svg>`,
  lupa: (c = "#fff", s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><circle cx="26" cy="26" r="16" fill="none" stroke="${c}" stroke-width="7"/><path d="M38 38l14 14" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`,
  alfinete: (c = "#ef4444", s = 60) => `<svg width="${s}" height="${s * 1.3}" viewBox="0 0 60 78"><path d="M30 76S6 46 6 28a24 24 0 0148 0c0 18-24 48-24 48z" fill="${c}"/><circle cx="30" cy="28" r="10" fill="#fff"/></svg>`,
  pessoa: (c = "#fff", s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><circle cx="20" cy="13" r="8" fill="${c}"/><path d="M5 38c0-9 7-14 15-14s15 5 15 14z" fill="${c}"/></svg>`,
};

/** Moldura de celular em 3D: gira de leve, tem lateral e joga luz em volta. O conteúdo é desenhado numa tela de 360 x 760. */
function celular({ x, y, s = 1, rot = 0, op = 1, tela = "", fundo = "#0b0b12" }) {
  if (op <= 0.001 || s <= 0.001) return "";
  const f = x * 0.011, p = (T * 0.28 + f) % 1, ry = sn(T * 0.9 + f * 5) * 14, rx = cs(T * 0.8 + f) * 4;
  const luz = p < 0.4 ? `<div style="position:absolute;top:-20%;height:140%;width:110px;left:${(p * 4.4 - 0.5) * 360}px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg)"></div>` : "";
  let esp = ""; for (let i = 1; i <= 10; i++) esp += `${(-ry * 0.16 * i).toFixed(1)}px ${(i * 0.5).toFixed(1)}px 0 rgb(${74 - i * 4},${74 - i * 4},${90 - i * 4}),`;
  return `<div style="position:absolute;left:${x - 300}px;top:${y - 470}px;width:600px;height:940px;border-radius:50%;background:${LUZ};opacity:${0.24 * op};filter:blur(90px);transform:scale(${s})"></div><div style="position:absolute;left:${x - 190}px;top:${y - 400}px;width:380px;height:800px;transform:perspective(1700px) translateY(${sn(T * 1.7 + f) * 8}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s}) rotate(${rot}deg);opacity:${op};border-radius:58px;background:linear-gradient(145deg,#3a3a46,#15151c);padding:10px;box-sizing:border-box;box-shadow:${esp}${SOMBRA},inset 0 0 0 2px rgba(255,255,255,.14)"><div style="position:relative;width:360px;height:780px;border-radius:48px;overflow:hidden;background:${fundo}">${tela}${luz}<div style="position:absolute;left:125px;top:14px;width:110px;height:30px;border-radius:16px;background:#000"></div><div style="position:absolute;inset:0;border-radius:48px;box-shadow:inset ${(ry * 1.2).toFixed(1)}px 0 30px -10px rgba(255,255,255,.25)"></div></div></div>`;
}
// ---------- personagens ----------
/** O Kai dos vídeos. Caixa de 600 x 700; x,y é o chão embaixo dele. */
function kai({ x, y, s = 1, t, cor, olhar = [0, 0], boca: m = 0, emo = "normal", maoE = [0, 0], maoD = [0, 0], rot = 0, sq = 0, id = "k", sem = 0, op = 1, vira = 1, brilho = 0, base = 1 }) {
  if (op <= 0.001) return "";
  const [c1, c2, c3] = cor;
  const pu = id === "k" || id === "km" ? pulinho("kai", t) : 0; y -= pu * 26 * s; sq -= pu * 0.035;
  const bob = sn(t * 2.3 + sem) * 9, resp = sn(t * 2.3 + sem + 1) * 0.012;
  const ph = (t + sem * 1.7 + 0.8) % 3.4; const pisca = ph < 0.15 ? sn((ph / 0.15) * PI) : 0;
  const E = { normal: [-5, 0, 0, 1, 0.5], bravo: [15, 0.38, 0, 1, -1], feliz: [-6, 0, 0.36, 1, 1], surpreso: [-10, 0, 0, 1.16, 0.4], sono: [3, 0.5, 0, 1, -0.3], pensa: [-4, 0.18, 0, 1, 0], triste: [-13, 0.25, 0, 1, -1] }[emo] || [0, 0, 0, 1, 0];
  const [ang, palp, boch, esc, sorr] = E;
  const ox = cl(olhar[0], -1, 1) * 15, oy = cl(olhar[1], -1, 1) * 13;
  const olho = (ex, lado) => {
    const sob = emo === "pensa" && lado > 0 ? -16 : 0;
    return `<g transform="translate(${ex} 330) scale(${esc} ${esc * (1 - pisca * 0.9)})"><ellipse rx="48" ry="56" fill="#fff"/><ellipse rx="48" ry="56" fill="url(#${id}so)"/><circle cx="${ox}" cy="${oy}" r="${emo === "surpreso" ? 22 : 27}" fill="#1b1024"/><circle cx="${ox - 9}" cy="${oy - 11}" r="9" fill="#fff"/><circle cx="${ox + 9}" cy="${oy + 9}" r="4" fill="#fff" opacity=".8"/>
      <g clip-path="url(#${id}e)">${palp ? `<rect x="-70" y="${-76}" width="140" height="${22 + palp * 110}" fill="${c2}" transform="rotate(${lado * ang})"/><rect x="-70" y="${-58 + palp * 110}" width="140" height="7" fill="${c3}" opacity=".5" transform="rotate(${lado * ang})"/>` : ""}
      ${boch ? `<ellipse cy="${82 - boch * 30}" rx="62" ry="40" fill="${c2}"/>` : ""}</g></g>
      <path d="M${ex - 44} ${244 + sob - lado * ang * 0.9 - (emo === "surpreso" ? 22 : 0) - (emo === "normal" || emo === "feliz" ? 8 : 0)} L${ex + 44} ${244 + sob + lado * ang * 0.9 - (emo === "surpreso" ? 22 : 0) - (emo === "normal" || emo === "feliz" ? 8 : 0)}" stroke="${c3}" stroke-width="15" stroke-linecap="round"/>`;
  };
  const ab = cl(m) * (emo === "sono" ? 0.6 : 1), lw = 46 - ab * 6, lh = 6 + ab * 62;
  const bq = sorr >= 0
    ? ab < 0.08 ? `<path d="M${300 - lw} 432 Q300 ${440 + sorr * 26 + 8} ${300 + lw} 432" fill="none" stroke="#3b0f1c" stroke-width="10" stroke-linecap="round"/>`
      : `<path d="M${300 - lw} 428 Q300 ${422 - ab * 8} ${300 + lw} 428 Q300 ${428 + lh * 1.7} ${300 - lw} 428Z" fill="#3b0f1c"/><ellipse cx="300" cy="${430 + lh * 0.72}" rx="${lw * 0.5}" ry="${lh * 0.24}" fill="#f0667a"/>`
    : ab < 0.08 ? `<path d="M${300 - lw} 444 Q300 ${444 + sorr * 20} ${300 + lw} 444" fill="none" stroke="#3b0f1c" stroke-width="10" stroke-linecap="round"/>`
      : `<ellipse cx="300" cy="442" rx="${lw * 0.72}" ry="${6 + ab * 34}" fill="#3b0f1c"/><ellipse cx="300" cy="${446 + ab * 22}" rx="${lw * 0.36}" ry="${ab * 11}" fill="#f0667a"/>`;
  const mao = (bx, v, k) => `<g transform="translate(${bx + v[0]} ${452 + v[1] + sn(t * 2.3 + sem + k) * 7})"><circle r="46" fill="url(#${id}mg)"/><circle cx="${k ? -26 : 26}" cy="-30" r="17" fill="url(#${id}mg)"/><ellipse cx="-12" cy="-16" rx="20" ry="11" fill="#fff" opacity=".22" transform="rotate(-25)"/></g>`;
  const ant = sn(t * 3.1 + sem) * 16 + rot * 2;
  return `<svg viewBox="0 0 600 700" width="${600 * s}" height="${700 * s}" style="position:absolute;left:${x - 300 * s}px;top:${y - 612 * s}px;opacity:${op};overflow:visible;transform:scaleX(${vira})">
  <defs><radialGradient id="${id}g" cx="34%" cy="24%" r="88%"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
  <radialGradient id="${id}mg" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${c1}"/><stop offset=".7" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
  <linearGradient id="${id}so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".4" stop-color="#000" stop-opacity="0"/></linearGradient>
  <radialGradient id="${id}lz"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${c1}"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>
  <clipPath id="${id}c"><rect x="108" y="168" width="384" height="368" rx="150"/></clipPath><clipPath id="${id}e"><ellipse rx="48" ry="56"/></clipPath><filter id="${id}b"><feGaussianBlur stdDeviation="14"/></filter><filter id="${id}b2"><feGaussianBlur stdDeviation="7"/></filter></defs>
  ${base ? `<g opacity="${0.8 * base}"><ellipse cx="300" cy="606" rx="206" ry="34" fill="${LUZ}" opacity=".3" filter="url(#${id}b)"/><ellipse cx="300" cy="606" rx="238" ry="40" fill="none" stroke="${LUZ}" stroke-width="5" stroke-linecap="round" stroke-dasharray="52 26" stroke-dashoffset="${(-t * 80).toFixed(1)}"/><ellipse cx="300" cy="606" rx="292" ry="50" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="6 20" stroke-dashoffset="${(t * 46).toFixed(1)}"/></g>` : ""}
  <ellipse cx="300" cy="606" rx="${176 - bob * 1.4}" ry="24" fill="#000" opacity=".42" filter="url(#${id}b2)"/>
  <g transform="translate(300 590) rotate(${rot}) scale(${1 + sq * 0.7 + resp} ${1 - sq - resp}) translate(-300 ${-590 + bob})">
    <ellipse cx="236" cy="566" rx="62" ry="30" fill="${c3}"/><ellipse cx="364" cy="566" rx="62" ry="30" fill="${c3}"/>
    <path d="M300 176 Q${300 + ant * 0.4} 136 ${300 + ant} 104" fill="none" stroke="${c3}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="${300 + ant}" cy="96" r="${46 + m * 26 + brilho * 30}" fill="url(#${id}lz)" opacity="${0.5 + m * 0.4 + brilho * 0.4}"/><circle cx="${300 + ant}" cy="96" r="21" fill="#fff"/><circle cx="${300 + ant}" cy="96" r="21" fill="${c1}" opacity=".45"/>
    <rect x="108" y="168" width="384" height="368" rx="150" fill="url(#${id}g)"/>
    <g clip-path="url(#${id}c)"><ellipse cx="300" cy="560" rx="230" ry="70" fill="#000" opacity=".28" filter="url(#${id}b)"/><ellipse cx="226" cy="232" rx="104" ry="46" fill="#fff" opacity=".3" transform="rotate(-18 226 232)" filter="url(#${id}b2)"/><ellipse cx="455" cy="330" rx="26" ry="120" fill="#fff" opacity=".13" filter="url(#${id}b2)"/></g>
    <rect x="111" y="171" width="378" height="362" rx="147" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="5"/>
    <ellipse cx="184" cy="412" rx="34" ry="22" fill="#ff5d7a" opacity=".3" filter="url(#${id}b2)"/><ellipse cx="416" cy="412" rx="34" ry="22" fill="#ff5d7a" opacity=".3" filter="url(#${id}b2)"/>
    ${olho(232, 1)}${olho(368, -1)}${bq}
    <path d="M286 486l34 20-34 20z" fill="#fff" opacity=".9" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>
    ${mao(66, maoE, 0)}${mao(534, maoD, 1)}
  </g></svg>`;
}

/** O Léo: uma pessoa em traço plano, sem volume 3D. Mesma caixa do Kai (600 x 700, chão em y). */
function dono({ x, y, s = 1, t, olhar = [0, 0], boca: m = 0, emo = "normal", rot = 0, id = "d", op = 1, vira = 1, mao = 0 }) {
  if (op <= 0.001) return "";
  const P = "#f6c9a4", PS = "#e5a984", CB = "#2b1d3f", CB2 = "#4b3470", MOL = "#34d399", MOLS = "#1fae7c", TR = "#1d1428";
  const pu = pulinho("dono", t); y -= pu * 18 * s;
  const bob = sn(t * 1.9 + 2) * 5, resp = sn(t * 1.9 + 2.6) * 0.008;
  const ph = (t + 1.9) % 3.9, pisca = ph < 0.14 ? sn((ph / 0.14) * PI) : 0;
  // [sobrancelha (positivo = brava, negativo = triste), abertura do olho, sorriso]
  const [ang, esc, sorr] = { normal: [-2, 1, 0.6], bravo: [15, 0.82, -0.8], feliz: [-5, 1, 1], surpreso: [-7, 1.25, 0.2], sono: [-3, 0.5, -0.2], triste: [-15, 0.9, -1], pensa: [0, 0.9, 0] }[emo] || [0, 1, 0];
  const ox = cl(olhar[0], -1, 1) * 9, oy = cl(olhar[1], -1, 1) * 7;
  const olho = (ex, lado) => {
    const by = 214 - (emo === "surpreso" ? 14 : 0) - (emo === "pensa" && lado < 0 ? 14 : 0);
    return `<g transform="translate(${ex + ox} ${270 + oy}) scale(1 ${esc * (1 - pisca * 0.92)})"><ellipse rx="17" ry="23" fill="${TR}"/><circle cx="-5" cy="-8" r="7" fill="#fff"/><circle cx="6" cy="9" r="3" fill="#fff" opacity=".7"/></g>
      <path d="M${ex - lado * 30} ${by - ang * 0.55} Q${ex} ${by - 7} ${ex + lado * 30} ${by + ang * 0.55}" fill="none" stroke="${CB}" stroke-width="11" stroke-linecap="round"/>`;
  };
  const ab = cl(m), lw = sorr < 0 ? 22 : 27, lh = 6 + ab * 40;
  const bq = ab < 0.08
    ? (sorr >= 0 ? `<path d="M${300 - lw} 336 Q300 ${338 + sorr * 22} ${300 + lw} 336" fill="none" stroke="${TR}" stroke-width="8" stroke-linecap="round"/>` : `<path d="M${300 - lw} 346 Q300 ${346 + sorr * 16} ${300 + lw} 346" fill="none" stroke="${TR}" stroke-width="8" stroke-linecap="round"/>`)
    : `<path d="M${300 - lw} 334 Q300 ${sorr < 0 ? 322 : 330} ${300 + lw} 334 Q300 ${334 + lh * 1.7} ${300 - lw} 334Z" fill="#5a1f2e"/><path d="M${300 - lw * 0.62} 336 h${lw * 1.24} v${Math.min(9, lh * 0.35)} q${-lw * 0.62} 5 ${-lw * 1.24} 0z" fill="#fff"/><ellipse cx="300" cy="${336 + lh * 0.62}" rx="${lw * 0.42}" ry="${lh * 0.2}" fill="#ef6b81"/>`;
  const cabeca = "M186 252 C186 150 414 150 414 252 C414 342 368 394 300 394 C232 394 186 342 186 252Z";
  return `<svg viewBox="0 0 600 700" width="${600 * s}" height="${700 * s}" style="position:absolute;left:${x - 300 * s}px;top:${y - 612 * s}px;opacity:${op};overflow:visible;transform:scaleX(${vira})">
  <defs><clipPath id="${id}c"><path d="${cabeca}"/></clipPath><clipPath id="${id}t"><path d="M92 860 L92 620 C92 500 150 434 226 414 L374 414 C450 434 508 500 508 620 L508 860Z"/></clipPath><filter id="${id}b"><feGaussianBlur stdDeviation="8"/></filter></defs>
  <ellipse cx="300" cy="612" rx="200" ry="22" fill="#000" opacity=".4" filter="url(#${id}b)"/>
  <g transform="translate(300 606) rotate(${rot}) scale(${1 + resp} ${1 - resp}) translate(-300 ${-606 + bob})">
    <path d="M166 290 C140 150 232 78 312 86 C404 76 462 160 434 290 C420 330 180 330 166 290Z" fill="${CB}"/>
    <path d="M92 860 L92 620 C92 500 150 434 226 414 L374 414 C450 434 508 500 508 620 L508 860Z" fill="${MOL}"/>
    <g clip-path="url(#${id}t)"><path d="M400 400 C470 440 520 520 520 860 L440 860 L440 640 C452 540 430 470 380 430Z" fill="${MOLS}"/><path d="M196 566 Q300 540 404 566 L414 700 L186 700Z" fill="${MOLS}"/><path d="M120 470 Q150 440 190 432" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="12" stroke-linecap="round"/></g>
    <path d="M244 414 Q300 486 356 414Z" fill="#fff"/>
    <path d="M206 428 C214 380 386 380 394 428 C372 404 340 398 356 414 Q300 486 244 414 C260 398 228 404 206 428Z" fill="${MOLS}"/>
    <path d="M274 452 v62 M326 452 v62" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="274" cy="520" r="8" fill="#fff"/><circle cx="326" cy="520" r="8" fill="#fff"/>
    <rect x="266" y="366" width="68" height="58" rx="20" fill="${PS}"/>
    <ellipse cx="184" cy="278" rx="21" ry="29" fill="${P}"/><ellipse cx="416" cy="278" rx="21" ry="29" fill="${P}"/><ellipse cx="182" cy="280" rx="9" ry="14" fill="${PS}"/><ellipse cx="418" cy="280" rx="9" ry="14" fill="${PS}"/>
    <path d="${cabeca}" fill="${P}"/>
    <g clip-path="url(#${id}c)"><path d="M176 250 C200 196 300 188 330 150 C360 200 410 206 430 262 L430 120 L170 120Z" fill="${PS}" opacity=".75" transform="translate(0 12)"/><ellipse cx="300" cy="410" rx="90" ry="26" fill="${PS}" opacity=".5"/></g>
    <path d="M176 250 C160 130 250 96 318 108 C400 100 450 170 430 262 C412 204 366 196 332 148 C300 192 204 196 176 250Z" fill="${CB}"/>
    <path d="M236 128 C262 70 356 62 398 112 C360 100 330 110 322 140 C300 120 262 118 236 128Z" fill="${CB2}"/><path d="M214 176 C238 140 280 128 312 128" fill="none" stroke="${CB2}" stroke-width="9" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="232" cy="316" rx="21" ry="12" fill="#ff8a8a" opacity=".45"/><ellipse cx="368" cy="316" rx="21" ry="12" fill="#ff8a8a" opacity=".45"/>
    ${olho(250, 1)}${olho(350, -1)}<path d="M295 298 Q303 310 312 301" fill="none" stroke="${PS}" stroke-width="7" stroke-linecap="round"/>${bq}
    ${mao ? `<g transform="translate(${300 + (1 - mao) * 210} ${262 + (1 - mao) * 270}) rotate(${(1 - mao) * 30 - 6})"><rect x="-52" y="30" width="100" height="320" rx="46" fill="${MOL}"/><rect x="-52" y="30" width="100" height="34" rx="17" fill="${MOLS}"/><rect x="-70" y="-46" width="140" height="100" rx="44" fill="${P}"/><path d="M-34 -40v40M-4 -44v44M26 -40v40" stroke="${PS}" stroke-width="6" stroke-linecap="round"/></g>` : ""}
  </g></svg>`;
}

/** Lara: bloquinho laranja de pixels. Personagem próprio, flutua. Caixa 600 x 700. */
function lara({ x, y, s = 1, t, boca: m = 0, emo = "normal", olhar = [0, 0], id = "la", op = 1, sem = 0, rot = 0, mao = 0, vira = 1 }) {
  if (op <= 0.001) return "";
  const C = "#ff8c3a", C2 = "#ffb877", C3 = "#d9601a", TR = "#2a1408";
  const bob = sn(t * 2.1 + sem) * 16, ph = (t + sem + 0.6) % 3.1, pisca = ph < 0.14 ? 1 : 0;
  const r = (a, b, w, h, f, o = 1) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${f}" opacity="${o}"/>`;
  const ox = Math.round(cl(olhar[0], -1, 1) * 12), oy = Math.round(cl(olhar[1], -1, 1) * 10);
  const ang = { bravo: 14, triste: -14, surpreso: -4 }[emo] || 0, sub = emo === "surpreso" ? 18 : 0;
  const olho = (ex, lado) => `${pisca ? r(ex, 318, 72, 16, TR) : r(ex, 270 - sub / 2, 72, 88 + sub / 2, "#fff") + r(ex + 20 + ox, 296 + oy - sub / 4, 36, 44, TR) + r(ex + 24 + ox, 300 + oy - sub / 4, 14, 14, "#fff")}
    <rect x="${ex - 4}" y="${240 - sub}" width="80" height="16" fill="${TR}" transform="rotate(${lado * ang} ${ex + 36} ${248 - sub})"/>`;
  const ab = cl(m), feliz = emo === "feliz" || emo === "normal";
  const bq = ab < 0.1 ? r(260, 416, 80, 16, TR) + (feliz ? r(244, 400, 16, 16, TR) + r(340, 400, 16, 16, TR) : emo === "bravo" || emo === "triste" ? r(244, 432, 16, 16, TR) + r(340, 432, 16, 16, TR) : "")
    : r(252, 404, 96, 16 + Math.round(ab * 4) * 14, TR) + r(276, 404 + Math.round(ab * 4) * 14 - 2, 48, 14, "#ff6b81");
  const mo = (bx, k, sobe) => `<g transform="translate(${bx} ${372 + sn(t * 2.4 + sem + k) * 12 - sobe})">${r(0, 0, 60, 60, C)}${r(0, 0, 60, 20, C2)}${r(0, 40, 60, 20, C3)}</g>`;
  return `<svg viewBox="0 0 600 700" width="${600 * s}" height="${700 * s}" style="position:absolute;left:${x - 300 * s}px;top:${y - 612 * s}px;opacity:${op};overflow:visible;transform:scaleX(${vira})" shape-rendering="crispEdges">
  <defs><filter id="${id}b"><feGaussianBlur stdDeviation="9"/></filter></defs>
  <ellipse cx="300" cy="640" rx="${150 - bob * 1.2}" ry="20" fill="#000" opacity=".4" filter="url(#${id}b)" shape-rendering="auto"/>
  <g transform="translate(300 400) rotate(${rot}) translate(-300 ${-400 + bob})">
    ${r(280, 152, 40, 48, C3)}${r(320, 112, 40, 40, C)}${r(320, 112, 40, 14, C2)}${r(360, 72, 28, 28, "#ffe08a")}
    ${r(180, 200, 240, 340, C)}${r(140, 240, 320, 260, C)}
    ${r(180, 200, 240, 22, C2)}${r(140, 240, 40, 22, C2)}${r(140, 262, 22, 120, C2)}
    ${r(420, 400, 40, 100, C3)}${r(180, 500, 240, 40, C3)}${r(380, 460, 40, 40, C3)}
    ${r(200, 540, 80, 44, C3)}${r(320, 540, 80, 44, C3)}${r(200, 540, 80, 14, C)}${r(320, 540, 80, 14, C)}
    ${r(176, 376, 36, 18, "#ff5d7a", 0.55)}${r(388, 376, 36, 18, "#ff5d7a", 0.55)}
    ${olho(196, 1)}${olho(332, -1)}${bq}
    ${mo(52, 0, 0)}${mo(488, 1, mao * 150)}
  </g></svg>`;
}

/** Blu: robô azul com o rosto numa tela. Personagem próprio, flutua. Caixa 600 x 700. */
function blu({ x, y, s = 1, t, boca: m = 0, emo = "normal", olhar = [0, 0], id = "bl", op = 1, sem = 1.3, rot = 0, mao = 0, vira = 1 }) {
  if (op <= 0.001) return "";
  const B = "#3b82f6", B2 = "#8fbaff", B3 = "#1d4ed8", TL = "#0a1030", LZ = "#8fe9ff";
  const bob = sn(t * 1.9 + sem) * 16, ph = (t + sem) % 3.6, pisca = ph < 0.14 ? sn((ph / 0.14) * PI) : 0;
  const ox = cl(olhar[0], -1, 1) * 14, oy = cl(olhar[1], -1, 1) * 10;
  const olho = (ex, lado) => emo === "feliz"
    ? `<path d="M${ex - 26} 300 Q${ex} 262 ${ex + 26} 300" fill="none" stroke="${LZ}" stroke-width="15" stroke-linecap="round"/>`
    : `<g transform="translate(${ex + ox} ${290 + oy}) scale(1 ${1 - pisca * 0.9})"><ellipse rx="${emo === "surpreso" ? 26 : 22}" ry="${emo === "surpreso" ? 34 : 30}" fill="${LZ}"/>${emo === "bravo" ? `<path d="M-40 -44 L40 -44 L40 ${-18 + lado * 16} L-40 ${-18 - lado * 16}Z" fill="${TL}"/>` : emo === "triste" ? `<path d="M-40 -44 L40 -44 L40 ${-16 - lado * 14} L-40 ${-16 + lado * 14}Z" fill="${TL}"/>` : ""}</g>`;
  const ab = cl(m); let bq = "";
  if (ab < 0.08) bq = emo === "bravo" || emo === "triste" ? `<path d="M270 368 Q300 354 330 368" fill="none" stroke="${LZ}" stroke-width="9" stroke-linecap="round"/>` : `<path d="M268 358 Q300 378 332 358" fill="none" stroke="${LZ}" stroke-width="9" stroke-linecap="round"/>`;
  else for (let i = 0; i < 7; i++) { const h = 8 + ab * (16 + 26 * Math.abs(sn(t * 23 + i * 1.7))) * (1 - Math.abs(i - 3) * 0.2); bq += `<rect x="${246 + i * 16}" y="${364 - h / 2}" width="10" height="${h}" rx="5" fill="${LZ}"/>`; }
  const mo = (bx, k, sobe) => `<g transform="translate(${bx} ${468 + sn(t * 2.2 + sem + k) * 12 - sobe})"><circle r="40" fill="${B}"/><ellipse cx="-10" cy="-14" rx="16" ry="9" fill="#fff" opacity=".3" transform="rotate(-25)"/></g>`;
  return `<svg viewBox="0 0 600 700" width="${600 * s}" height="${700 * s}" style="position:absolute;left:${x - 300 * s}px;top:${y - 612 * s}px;opacity:${op};overflow:visible;transform:scaleX(${vira})">
  <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B2}"/><stop offset=".3" stop-color="${B}"/><stop offset="1" stop-color="${B3}"/></linearGradient><filter id="${id}b"><feGaussianBlur stdDeviation="9"/></filter><filter id="${id}l"><feGaussianBlur stdDeviation="5"/></filter></defs>
  <ellipse cx="300" cy="640" rx="${140 - bob * 1.2}" ry="20" fill="#000" opacity=".4" filter="url(#${id}b)"/>
  <g transform="translate(300 400) rotate(${rot}) translate(-300 ${-400 + bob})">
    <path d="M250 560 Q300 ${600 + sn(t * 9) * 10} 350 560Z" fill="${LZ}" opacity=".7" filter="url(#${id}l)"/>
    <rect x="222" y="440" width="156" height="128" rx="56" fill="url(#${id}g)"/><rect x="268" y="486" width="64" height="40" rx="14" fill="${TL}"/><circle cx="286" cy="506" r="7" fill="${LZ}" opacity="${0.5 + 0.5 * sn(t * 6)}"/><circle cx="314" cy="506" r="7" fill="#ffd166"/>
    <path d="M300 172 V118" stroke="${B3}" stroke-width="12" stroke-linecap="round"/><circle cx="300" cy="106" r="${26 + ab * 14}" fill="${LZ}" opacity=".45" filter="url(#${id}l)"/><circle cx="300" cy="106" r="16" fill="${LZ}"/>
    <rect x="96" y="262" width="46" height="96" rx="18" fill="${B3}"/><rect x="458" y="262" width="46" height="96" rx="18" fill="${B3}"/>
    <rect x="126" y="166" width="348" height="290" rx="96" fill="url(#${id}g)"/><path d="M190 196 Q300 176 410 196" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/>
    <rect x="166" y="212" width="268" height="206" rx="56" fill="${TL}"/><rect x="166" y="212" width="268" height="206" rx="56" fill="none" stroke="${B3}" stroke-width="6"/>
    <g>${olho(246, 1)}${olho(354, -1)}${bq}</g>
    <path d="M186 240 Q230 222 290 224" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="12" stroke-linecap="round"/>
    ${mo(92, 0, 0)}${mo(508, 1, mao * 150)}
  </g></svg>`;
}

// ---------- fundo, legenda e efeitos ----------
/** O fundo: céu com feixes de luz, sol no horizonte e um chão de grade em perspectiva que corre na direção da câmera. chao = 0 tira o chão. */
function fundo(t, { a, b, c, luz, chao = 1250 }) {
  LUZ = luz;
  let s = `<div style="position:absolute;inset:0;background:radial-gradient(120% 70% at 50% ${((chao || 2070) / 19.2).toFixed(1)}%,${b} 0%,${a} 52%,${c} 100%)"></div>`;
  const M = "radial-gradient(closest-side,#000 12%,transparent 80%)";
  s += `<div style="position:absolute;left:-460px;top:${(chao || 1060) - 1000}px;width:2000px;height:2000px;background:repeating-conic-gradient(from ${t * 5}deg,rgba(255,255,255,.05) 0 6deg,transparent 6deg 15deg);-webkit-mask-image:${M};mask-image:${M}"></div>`;
  for (let i = 0; i < 3; i++) s += `<div style="position:absolute;left:${110 + i * 340 + sn(t * 0.3 + i * 2) * 120}px;top:-260px;width:180px;height:${(chao || 1500) + 360}px;background:linear-gradient(${luz},transparent);opacity:${0.13 + 0.06 * sn(t * 0.7 + i)};filter:blur(46px);transform-origin:50% 0;transform:rotate(${sn(t * 0.4 + i * 1.7) * 15}deg)"></div>`;
  for (let i = 0; i < 3; i++) s += `<div style="position:absolute;left:${540 + sn(t * 0.23 + i * 2.1) * 380 - 320}px;top:${420 + i * 520 + cs(t * 0.19 + i) * 120 - 320}px;width:640px;height:640px;border-radius:50%;background:${luz};opacity:${0.13 + 0.05 * sn(t * 0.6 + i)};filter:blur(120px)"></div>`;
  if (chao) {
    const lin = mix(luz, 62, "transparent");
    s += `<div style="position:absolute;left:20px;top:${chao - 330}px;width:1040px;height:660px;border-radius:50%;background:radial-gradient(closest-side,${mix(luz, 75, "transparent")},transparent);opacity:${0.5 + 0.06 * sn(t * 1.3)};filter:blur(24px)"></div>`;
    s += `<div style="position:absolute;left:0;top:${chao}px;width:1080px;height:${H - chao}px;overflow:hidden;perspective:460px;perspective-origin:50% 0;-webkit-mask-image:linear-gradient(transparent,#000 14%);mask-image:linear-gradient(transparent,#000 14%)"><div style="position:absolute;left:-1960px;top:0;width:5000px;height:2600px;transform-origin:50% 0;transform:rotateX(68deg);background-color:${mix(luz, 10, "#04030a")};background-image:linear-gradient(90deg,${lin} 0 4px,transparent 4px),linear-gradient(0deg,${lin} 0 4px,transparent 4px);background-size:200px 200px;background-position:-2px ${((t * 150) % 200).toFixed(1)}px"></div><div style="position:absolute;inset:0;background:radial-gradient(60% 90% at 50% 100%,transparent 30%,rgba(3,2,8,.75) 100%)"></div></div>`;
    s += `<div style="position:absolute;left:0;top:${chao - 2}px;width:1080px;height:4px;background:linear-gradient(90deg,transparent,${luz} 22%,#fff 50%,${luz} 78%,transparent);box-shadow:0 0 44px 7px ${luz};opacity:.85"></div>`;
  }
  const M2 = "linear-gradient(transparent 0,#000 20%,#000 52%,transparent 72%)";
  s += `<div style="position:absolute;inset:-60px;background-image:radial-gradient(rgba(255,255,255,.1) 2.5px,transparent 3px);background-size:46px 46px;background-position:${t * 14}px ${-t * 22}px;-webkit-mask-image:${M2};mask-image:${M2}"></div>`;
  for (let i = 0; i < 36; i++) { const z = rnd(i + 3), px = rnd(i) * W, py = (rnd(i + 50) * H - t * (16 + z * 70) + H * 4) % H, r = 3 + z * 13, perto = z > 0.72; s += `<div style="position:absolute;left:${px + sn(t * 0.7 + i) * 14}px;top:${py}px;width:${r}px;height:${r}px;border-radius:${i % 3 ? "50%" : "2px"};background:${i % 4 ? "#fff" : luz};opacity:${perto ? 0.16 : 0.12 + rnd(i + 7) * 0.26};transform:rotate(${t * 40 + i * 30}deg)${perto ? ";filter:blur(4px)" : ""}"></div>`; }
  return s;
}
const anel = (r, c, dy = 0) => Array.from({ length: 20 }, (_, i) => `${(cs((i * PI) / 10) * r).toFixed(1)}px ${(sn((i * PI) / 10) * r + dy).toFixed(1)}px 0 ${c}`).join(",");
const CONTORNO = anel(9, "#0b0b12") + "," + anel(9, "#0b0b12", 9) + ",0 24px 30px rgba(0,0,0,.45)";
const EMOJI = { morre: "💀", erros: "❌", erro: "❌", consertar: "🔧", promessa: "🤝", parada: "🧊", estouram: "🚀", zoom: "🔍", legenda: "💬", cobre: "🙈", final: "🏁", comentarios: "💬", pergunta: "❓", comenta: "👇", segue: "🔔", visualizacoes: "👀", oi: "👋", educacao: "🙄", genio: "🧠", dormia: "😴", virais: "🔥", velocidade: "⚡", descobriu: "🕵️", pensando: "🤔", regrava: "🎬", regravo: "🎬", pior: "😬", pizzarias: "🍕", pizza: "🍕", lota: "🔥", fecha: "🔒", preco: "💰", sabor: "😋", anuncio: "📢", procura: "🔎", avaliacao: "⭐", foto: "📸", horario: "🕐", perfil: "📍", aparece: "📈", manda: "📤", melhor: "🏆", brigar: "🥊", famoso: "⭐", conhece: "🌎", trabalho: "✅", imagem: "🖼️", voz: "🎙️", celular: "📱", programa: "💻", escreve: "✍️", textao: "📜", concorda: "🤝", chega: "✋", verdade: "🤫", problema: "🎯", compara: "⚖️", laranja: "🟠", azul: "🔵" };
const semAcento = (w) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
/** O pulinho de quem começa a falar: 0 a 1. */
function pulinho(q, t) { let m = 0; for (const f of D.falas) if (f.q === q) { const d = t - f.t0 + 0.04; if (d >= 0 && d < 0.34) m = Math.max(m, sn((d / 0.34) * PI)); } return m; }
/** Recorte de papel: uma tira com as pontas levemente tortas, diferente a cada semente. */
function papel(sem = 0) { const r = (n) => (rnd(sem * 7 + n) * 5).toFixed(1); return `polygon(${r(1)}% ${r(2)}%, ${50 + (rnd(sem + 9) - 0.5) * 30}% 0%, ${100 - r(3) * 0.6}% ${r(4)}%, 100% ${50 + (rnd(sem + 5) - 0.5) * 30}%, ${100 - r(5) * 0.5}% ${100 - r(6)}%, ${50 + (rnd(sem + 3) - 0.5) * 30}% 100%, ${r(7) * 0.6}% ${100 - r(8)}%, 0% ${50 + (rnd(sem + 2) - 0.5) * 30}%)`; }
const claro = (c) => { const m = /^#(..)(..)(..)$/.exec(c); return m ? (0.299 * parseInt(m[1], 16) + 0.587 * parseInt(m[2], 16) + 0.114 * parseInt(m[3], 16)) / 255 > 0.62 : false; };
const PAPEL = "#fbf1dc", NANQUIM = "#17122b";
let UN = null, UND = null;
/** As palavras do vídeo, uma por vez; palavra de até 2 letras anda junto com a seguinte. */
function unidades() {
  if (UND === D) return UN; UND = D; UN = [];
  for (const f of D.falas) { const ws = f.pal; for (let i = 0; i < ws.length; i++) { let [w, a, b] = ws[i]; while (w.replace(/[^A-Za-zÀ-ú0-9]/g, "").length <= 2 && i + 1 < ws.length && !/[.!?:,]$/.test(w)) { i++; w += " " + ws[i][0]; b = ws[i][2]; } UN.push({ w: w.replace(/[.,:;]+$/, ""), a, b, q: f.q, fim: i === ws.length - 1 }); } }
  return UN;
}
const ANEL = (r, c, dy = 0, n = 20) => Array.from({ length: n }, (_, i) => `${(cs((i * 2 * PI) / n) * r).toFixed(1)}px ${(sn((i * 2 * PI) / n) * r + dy).toFixed(1)}px 0 ${c}`).join(",");
const ESCURO = "#140a26";
let LG = null, LGD = null;
/** As frases curtas da legenda: até 3 palavras, quebrando na pontuação e na troca de quem fala. */
function grupos() {
  if (LGD === D) return LG; LGD = D; LG = []; let g = [];
  const fecha = () => { if (g.length) LG.push({ ws: g, a: g[0].a, b: g[g.length - 1].b, q: g[0].q }); g = []; };
  for (const f of D.falas) { for (const [w, a, b] of f.pal) { const n = g.reduce((s, x) => s + x.w.length + 1, 0); if (g.length && (g.length >= 3 || n + w.length > 15)) fecha(); g.push({ w: w.replace(/[.,:;]+$/, ""), a, b, q: f.q, forte: /[.!?]$/.test(w) || /\d/.test(w) }); if (/[.,:?!]$/.test(w)) fecha(); } fecha(); }
  return LG;
}
/** Legenda cinética: a frase curta fica no lugar e cada palavra cai quando é dita. Letra gorda com contorno e volume 3D; a palavra da vez cresce, acende na cor de quem fala e ganha brilho. */
function legenda(t, { cor = "#ffe14d", y = 318, size = 128, cores = null }) {
  const gs = grupos(); let n = -1; for (let i = 0; i < gs.length; i++) if (t >= gs[i].a - 0.06) n = i;
  if (n < 0) return ""; const g = gs[n], prox = gs[n + 1], fimG = prox ? Math.min(prox.a - 0.06, g.b + 0.6) : g.b + 0.5; if (t > fimG) return "";
  const c = (cores && cores[g.q]) || cor, letras = g.ws.reduce((s, x) => s + x.w.length, 0) + (g.ws.length - 1) * 1.3 + 1;
  const tam = Math.min(size, 950 / (letras * 0.6)), R = tam * 0.072, sai = cl((fimG - t) / 0.07);
  let ws = "";
  g.ws.forEach((p, i) => {
    const txt = p.w.replace(/</g, "&lt;"), mg = `margin:0 ${(tam * 0.25).toFixed(1)}px`;
    if (t < p.a - 0.06) { ws += `<span style="display:inline-block;${mg};visibility:hidden">${txt}</span>`; return; }
    const k = volta(A(t, p.a - 0.06, 0.26)), seg = g.ws[i + 1], fimA = seg ? seg.a - 0.06 : 1e9, at = 1 - eo(A(t, fimA, 0.14)), aceso = at > 0.5 || p.forte;
    const lado = aceso ? mix(c, 52, "#000") : "#3b2a6e";
    const tras = `${ANEL(R, ESCURO)},${ANEL(R, lado, R * 0.85)},${ANEL(R, lado, R * 1.7)},${ANEL(R * 1.12, ESCURO, R * 2.3, 16)},0 ${(R * 4.4).toFixed(1)}px ${(R * 2.6).toFixed(1)}px rgba(0,0,0,.5)${at > 0.02 ? `,0 0 ${(tam * 0.55).toFixed(0)}px ${mix(c, 80 * at, "transparent")}` : ""}`;
    ws += `<span style="display:inline-block;position:relative;${mg};transform:translateY(${((1 - k) * 46 - at * tam * 0.05).toFixed(1)}px) scale(${((0.35 + 0.65 * k) * (1 + 0.1 * at)).toFixed(3)}) rotate(${((1 - k) * -9 + at * (i % 2 ? 2 : -2)).toFixed(2)}deg)"><span style="position:absolute;left:0;top:0;color:${ESCURO};text-shadow:${tras}">${txt}</span><span style="position:relative;background:linear-gradient(180deg,#fff 22%,${aceso ? mix(c, 62, "#fff") + " 50%," + c + " 92%" : "#d6cff7 100%"});-webkit-background-clip:text;background-clip:text;color:transparent">${txt}</span></span>`;
  });
  return `<div style="position:absolute;left:0;width:1080px;top:${y}px;text-align:center;white-space:nowrap;font:400 ${tam.toFixed(1)}px/1.1 'Lilita One','Nunito',sans-serif;text-transform:uppercase;letter-spacing:.015em;opacity:${sai};transform:translateY(-50%) perspective(900px) rotateX(9deg) rotate(${n % 2 ? 1.5 : -1.5}deg) scale(${(0.94 + 0.06 * sai).toFixed(3)})">${ws}</div>`;
}
/** Placa no alto: em que parte o vídeo está. Vidro escuro com borda de luz; "Erro 2 de 3" vira "Erro 2" com três marcadores. */
function faixa(texto, t, t0, { cor, y = 150 }) {
  const k = entra(t, t0, 0.4); if (!k) return "";
  const m = /(\d) de (\d)/.exec(texto); let marcas = "";
  if (m) for (let i = 1; i <= +m[2]; i++) marcas += `<span style="display:inline-block;width:${i === +m[1] ? 46 : 18}px;height:18px;border-radius:9px;margin-left:9px;background:${i <= +m[1] ? cor : "rgba(255,255,255,.22)"};${i === +m[1] ? `box-shadow:0 0 18px ${cor}` : ""}"></span>`;
  const k1 = Math.min(k, 1);
  return `<div style="position:absolute;left:0;width:1080px;top:${y - 46}px;text-align:center;transform:perspective(900px) translateY(${((1 - k1) * -70).toFixed(1)}px) rotateX(${((1 - k1) * -80 + sn(t * 1.3) * 5).toFixed(1)}deg) scale(${(0.9 + 0.1 * k).toFixed(3)})"><span style="display:inline-flex;align-items:center;height:92px;padding:0 36px 0 28px;border-radius:46px;background:linear-gradient(180deg,rgba(34,25,58,.94),rgba(12,8,24,.94));border:3px solid ${cor};box-shadow:0 7px 0 rgba(0,0,0,.5),0 0 46px -6px ${cor},inset 0 2px 0 rgba(255,255,255,.2);color:#fff;font:900 44px/1 'Nunito',sans-serif;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap"><span style="width:20px;height:20px;border-radius:50%;background:${cor};box-shadow:0 0 16px ${cor};margin-right:16px;opacity:${(0.65 + 0.35 * sn(t * 6)).toFixed(2)}"></span>${m ? texto.replace(/ de \d/, "") : texto}${marcas}</span></div>`;
}
/** Número gigante em 3D que vem de longe girando, bate na tela e sobe para a placa. Para "Erro 1", "Passo 2"... */
function numerao(txt, t, t0, { cor, y = 830, dur = 0.95 }) {
  const d = t - t0; if (d < 0 || d > dur) return "";
  const k1 = eo(cl(d / 0.2)), sai = eio(cl((d - (dur - 0.3)) / 0.3));
  const sc = lerp(6, 1, k1) * (1 + 0.035 * sn(d * 10)) * (1 - sai * 0.8), ry = lerp(-78, 0, k1) + sn(d * 5) * 7 * (1 - sai), op = cl(d / 0.05) * (1 - sai);
  let ext = ""; for (let i = 1; i <= 24; i++) ext += `${(-ry * 0.1 * i).toFixed(1)}px ${(i * 2.1).toFixed(1)}px 0 ${mix(cor, 60 - i * 1.7, "#000")},`;
  return `<div style="position:absolute;inset:0;background:rgba(4,2,10,${(0.5 * op).toFixed(2)})"></div><div style="position:absolute;left:0;width:1080px;top:${y - sai * 640}px;text-align:center;transform:translateY(-50%) perspective(1200px) rotateY(${ry.toFixed(1)}deg) rotateX(9deg) scale(${sc.toFixed(3)});opacity:${op.toFixed(2)};font:400 640px/1 'Lilita One',sans-serif"><span style="position:relative;display:inline-block"><span style="position:absolute;left:0;top:0;color:${mix(cor, 45, "#000")};text-shadow:${ext}0 70px 60px rgba(0,0,0,.65),0 0 140px ${cor}">${txt}</span><span style="position:relative;background:linear-gradient(180deg,#fff 14%,${mix(cor, 35, "#fff")} 42%,${cor} 88%);-webkit-background-clip:text;background-clip:text;color:transparent">${txt}</span></span></div>`;
}
/** O tremor da câmera nos sons de impacto. */
function tremor(t) { let m = 0; for (const [q, tipo] of (D && D.sons) || []) { const d = t - q; if (d >= 0 && d < 0.45 && (tipo === "baque" || tipo === "erro" || tipo === "impacto")) m = Math.max(m, (1 - d / 0.45) ** 2 * (tipo === "erro" ? 13 : tipo === "impacto" ? 30 : 22)); } return [sn(t * 71) * m, cs(t * 83) * m]; }
/** A câmera: balança de leve em 3D, dá um soco nos impactos e faz uma chicotada com borrão nas trocas de cena. giro e whip desligam (0) quando o fundo está dentro da câmera. */
const camera = (dentro, { sc = 1, x = 0, y = 0, rot = 0, ox = 540, oy = 960, giro = 1, whip = 1 }) => {
  const [a, b] = tremor(T); let wx = 0, bl = 0, soco = 0;
  for (const [q, tipo] of (D && D.sons) || []) { const d = T - q;
    if (tipo === "troca") { if (d >= -0.09 && d < 0) { const k = eio((d + 0.09) / 0.09); wx -= k * 230; bl = Math.max(bl, k * 28); } else if (d >= 0 && d < 0.2) { const k = 1 - eo(d / 0.2); wx += k * 230; bl = Math.max(bl, k * 28); } }
    if ((tipo === "baque" || tipo === "impacto") && d >= 0 && d < 0.35) soco = Math.max(soco, (1 - eo(d / 0.35)) * 0.07);
  }
  wx *= whip; const ry = (sn(T * 0.55) * 1.8 + wx * 0.02) * giro, rx = cs(T * 0.47) * 1.1 * giro, borra = bl > 0.6;
  return `${borra ? `<svg width="0" height="0" style="position:absolute"><filter id="whip" x="-10%" width="120%" y="0" height="100%"><feGaussianBlur stdDeviation="${bl.toFixed(1)} 0"/></filter></svg>` : ""}<div style="position:absolute;inset:0;perspective:2000px;perspective-origin:540px 900px"><div style="position:absolute;inset:0;transform-origin:${ox}px ${oy}px;transform:translate(${(x + a + wx).toFixed(1)}px,${(y + b).toFixed(1)}px) scale(${(sc + soco).toFixed(4)}) rotate(${rot}deg) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg);${borra ? "filter:url(#whip)" : ""}">${dentro}</div></div>`;
};
/** Um leve "soco" de câmera no começo de cada fala, para a tela nunca ficar parada. */
function pulso(t) { let s = 0; for (const f of D.falas) { const d = t - f.t0; if (d >= 0 && d < 0.5) s = Math.max(s, (1 - eo(d / 0.5)) * 0.045); } return 1 + s + sn(t * 0.5) * 0.006; }
const ESTRELA = "M0 -1 Q.14 -.14 1 0 Q.14 .14 0 1 Q-.14 .14 -1 0 Q-.14 -.14 0 -1Z";
/** O que acontece na tela junto com cada som: onda, clarão, risco de lente, confete, faísca, falha de imagem. cy é a altura do meio da cena. */
function efeitos(t, { cor = "#ffe14d", cy = 900 } = {}) {
  let s = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 75% 62% at 50% 46%,transparent 58%,rgba(0,0,0,.5) 100%)"></div>`; const CORES = [cor, "#fff", "#ffe14d", "#4ade80", "#60a5fa", "#f472b6"];
  ((D && D.sons) || []).forEach(([q, tipo], n) => {
    const d = t - q; if (d < 0 || d > 1.4) return;
    if (tipo === "baque" || tipo === "impacto") {
      const g = tipo === "impacto" ? 1.25 : 1;
      if (d < 0.55) { const k = eo(d / 0.55); [["#fff", 0, 0.7], ["#ff2d6f", -14, 0.45], ["#2de2ff", 14, 0.45]].forEach(([c, dx, o]) => (s += `<div style="position:absolute;left:${540 + dx - 560 * k * g}px;top:${cy - 560 * k * g}px;width:${1120 * k * g}px;height:${1120 * k * g}px;border-radius:50%;border:${30 * (1 - k)}px solid ${c};opacity:${o * (1 - k)};mix-blend-mode:screen"></div>`));
        s += `<div style="position:absolute;left:${540 - 1100 * k}px;top:${cy - 4}px;width:${2200 * k}px;height:8px;border-radius:4px;background:linear-gradient(90deg,transparent,#fff 35%,#fff 65%,transparent);opacity:${0.9 * (1 - k)};box-shadow:0 0 50px 10px ${cor}"></div>`;
        for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI + rnd(n + i), r0 = 120 + 620 * k * g; s += `<div style="position:absolute;left:${540 + cs(a) * r0}px;top:${cy + sn(a) * r0}px;width:${70 * (1 - k)}px;height:6px;border-radius:3px;background:${i % 2 ? "#fff" : cor};opacity:${1 - k};transform:rotate(${a}rad)"></div>`; } }
      if (d < 0.12) s += `<div style="position:absolute;inset:0;background:#fff;opacity:${0.32 * (1 - d / 0.12)}"></div>`;
    } else if (tipo === "erro" || tipo === "glitch") {
      if (tipo === "erro" && d < 0.4) s += `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 70px rgba(255,40,40,${0.6 * (1 - d / 0.4)})"></div>`;
      if (d < 0.24) { const q2 = Math.floor(d * 30); for (let i = 0; i < 6; i++) { const yy = rnd(n * 9 + i * 5 + q2 * 3) * 1920, hh = 14 + rnd(n + i + q2) * 90; s += `<div style="position:absolute;left:${(rnd(i + q2 * 7 + n) - 0.5) * 120}px;top:${yy}px;width:1080px;height:${hh}px;background:${i % 2 ? "rgba(255,30,80,.3)" : "rgba(40,230,255,.26)"};mix-blend-mode:screen"></div>`; } }
    } else if (tipo === "certo" || tipo === "ding") {
      if (d < 0.5) { const k = eo(d / 0.5); s += `<div style="position:absolute;left:${540 - 420 * k}px;top:${cy - 420 * k}px;width:${840 * k}px;height:${840 * k}px;border-radius:50%;border:${18 * (1 - k)}px solid ${tipo === "certo" ? "#4ade80" : cor};opacity:${0.75 * (1 - k)}"></div>`; }
      for (let i = 0; i < 28; i++) { const a = -PI / 2 + (rnd(n * 31 + i) - 0.5) * 2.4, v = 620 + rnd(n * 17 + i + 5) * 760, px = 540 + cs(a) * v * d, py = cy + 80 + sn(a) * v * d + 900 * d * d, w = 14 + rnd(i + n) * 18; s += `<div style="position:absolute;left:${px}px;top:${py}px;width:${w}px;height:${w * (i % 2 ? 1 : 0.5)}px;border-radius:${i % 3 ? 3 : 50}%;background:${CORES[i % 6]};opacity:${cl((1.3 - d) * 3)};transform:rotate(${d * (300 + rnd(i) * 700) + i * 40}deg) scaleX(${cs(d * 9 + i).toFixed(2)})"></div>`; }
    } else if (tipo === "pop" || tipo === "brilho") {
      if (d < 0.45) for (let i = 0; i < (tipo === "brilho" ? 7 : 3); i++) { const px = 110 + rnd(n * 13 + i * 7) * 860, py = cy - 420 + rnd(n * 29 + i * 3) * 760, k = sn((d / 0.45) * PI), z = 26 + rnd(n + i) * 30; s += `<svg style="position:absolute;left:${px - z}px;top:${py - z}px;overflow:visible" width="${z * 2}" height="${z * 2}" viewBox="-1 -1 2 2"><path d="${ESTRELA}" fill="${i ? "#fff" : cor}" transform="scale(${k}) rotate(${d * 200})"/></svg>`; }
    } else if (tipo === "troca" || tipo === "whoosh") {
      if (d < 0.32) s += `<div style="position:absolute;top:-400px;height:2800px;width:340px;left:${lerp(-700, 1400, d / 0.32)}px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);transform:rotate(18deg)"></div>`;
    } else if (tipo === "subida" || tipo === "sobe") {
      const dur = tipo === "subida" ? 0.7 : 0.3; if (d < dur) for (let i = 0; i < 14; i++) { const px = 40 + rnd(n * 7 + i) * 1000, h = 160 + rnd(i + n * 3) * 300, py = lerp(2000, -500, cl(d / dur + rnd(i * 5 + n) * 0.4)); s += `<div style="position:absolute;left:${px}px;top:${py}px;width:7px;height:${h}px;border-radius:4px;background:linear-gradient(${i % 3 ? "#fff" : cor},transparent);opacity:.5"></div>`; }
    }
  });
  return s;
}
/** Etiqueta com o nome de quem aparece. */
function nome(texto, t, t0, t1, { x, y, cor }) { const k = entra(t, t0, 0.35) * some(t, t1, 0.25); return k ? `<div style="position:absolute;left:${x - 220}px;width:440px;top:${y - 36}px;text-align:center;transform:perspective(800px) rotateY(${(sn(t * 1.6) * 12).toFixed(1)}deg) scale(${k}) rotate(${3 + sn(t * 2) * 1}deg)"><span style="display:inline-block;padding:13px 30px 14px;border-radius:40px;background:linear-gradient(180deg,rgba(34,25,58,.95),rgba(12,8,24,.95));border:3px solid ${LUZ};box-shadow:0 6px 0 rgba(0,0,0,.5),0 0 36px -6px ${LUZ};color:#fff;font:900 42px/1 'Nunito',sans-serif;letter-spacing:.04em;text-transform:uppercase">${texto}</span></div>` : ""; }
window.motor = { preparar };
