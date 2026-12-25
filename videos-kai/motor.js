// Motor dos vídeos: tudo é desenhado a partir do tempo t, sem animação solta, para cada quadro sair igual.
const W = 1080, H = 1920;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - cl(k), 3);
const eio = (k) => ((k = cl(k)), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const volta = (k) => ((k = cl(k)), 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2));
const mola = (k) => ((k = cl(k)), k === 0 ? 0 : k === 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 10 - 0.75) * 2.094) + 1);
const A = (t, t0, d = 0.4) => cl((t - t0) / d);
const sn = Math.sin, cs = Math.cos, PI = Math.PI;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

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
/** Uma caixa na tela. x,y é o centro. */
function cx({ x, y, w, h, r = 0, bg = "none", sh = "", op = 1, sc = 1, rot = 0, html = "", css = "", brd = "" }) {
  if (op <= 0.001 || sc <= 0.001) return "";
  return `<div style="position:absolute;left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${bg};${sh ? `box-shadow:${sh};` : ""}${brd ? `border:${brd};` : ""}opacity:${op};transform:scale(${sc}) rotate(${rot}deg);${css}">${html}</div>`;
}
/** Texto centrado em x,y. */
function tx(s, { x, y, size = 60, cor = "#fff", peso = 800, w = 900, op = 1, sc = 1, rot = 0, f = "T", al = "center", lh = 1.08, css = "" }) {
  if (op <= 0.001 || sc <= 0.001) return "";
  return `<div style="position:absolute;left:${x - w / 2}px;top:${y}px;width:${w}px;text-align:${al};font:${peso} ${size}px/${lh} ${f === "T" ? "'Bricolage Grotesque'" : "Figtree"},sans-serif;color:${cor};opacity:${op};transform:translateY(-50%) scale(${sc}) rotate(${rot}deg);letter-spacing:${f === "T" ? "-0.02em" : "-0.01em"};${css}">${s}</div>`;
}
const SOMBRA = "0 30px 60px -18px rgba(0,0,0,.55), 0 8px 18px rgba(0,0,0,.25)";
/** Entrada com pulo: devolve escala (0 antes de t0). */
const entra = (t, t0, d = 0.42) => (t < t0 ? 0 : volta(A(t, t0, d)));
const some = (t, t1, d = 0.22) => 1 - eo(A(t, t1, d));

const ic = {
  certo: (c = "#22c55e", s = 56) => `<svg width="${s}" height="${s}" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="${c}"/><path d="M16 29l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  xis: (c = "#ef4444", s = 56) => `<svg width="${s}" height="${s}" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="${c}"/><path d="M18 18l20 20M38 18L18 38" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`,
  coracao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M24 42S6 31 6 18a10 10 0 0118-6 10 10 0 0118 6c0 13-18 24-18 24z" fill="${c}"/></svg>`,
  balao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M24 6c11 0 19 7 19 16s-8 16-19 16c-2 0-4 0-6-1l-9 5 3-9c-4-3-7-7-7-11C5 13 13 6 24 6z" fill="${c}"/></svg>`,
  aviao: (c = "#fff", s = 48) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M44 5L4 21l15 6 6 15z" fill="${c}"/><path d="M44 5L19 27" stroke="rgba(0,0,0,.25)" stroke-width="3"/></svg>`,
  estrela: (c = "#fbbf24", s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 34 34"><path d="M17 2l4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L17 25.6 7.7 30.7l1.9-10.4L2 13l10.4-1.4z" fill="${c}"/></svg>`,
  play: (c = "#fff", s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><path d="M20 12l30 18-30 18z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/></svg>`,
  lupa: (c = "#fff", s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><circle cx="26" cy="26" r="16" fill="none" stroke="${c}" stroke-width="7"/><path d="M38 38l14 14" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`,
  alfinete: (c = "#ef4444", s = 60) => `<svg width="${s}" height="${s * 1.3}" viewBox="0 0 60 78"><path d="M30 76S6 46 6 28a24 24 0 0148 0c0 18-24 48-24 48z" fill="${c}"/><circle cx="30" cy="28" r="10" fill="#fff"/></svg>`,
  pessoa: (c = "#fff", s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><circle cx="20" cy="13" r="8" fill="${c}"/><path d="M5 38c0-9 7-14 15-14s15 5 15 14z" fill="${c}"/></svg>`,
};

/** Moldura de celular. O conteúdo é desenhado numa tela de 360 x 760. */
function celular({ x, y, s = 1, rot = 0, op = 1, tela = "", fundo = "#0b0b12" }) {
  if (op <= 0.001 || s <= 0.001) return "";
  return `<div style="position:absolute;left:${x - 190}px;top:${y - 400}px;width:380px;height:800px;transform:scale(${s}) rotate(${rot}deg);opacity:${op};border-radius:58px;background:linear-gradient(145deg,#3a3a46,#15151c);padding:10px;box-sizing:border-box;box-shadow:${SOMBRA},inset 0 0 0 2px rgba(255,255,255,.14)"><div style="position:relative;width:360px;height:780px;border-radius:48px;overflow:hidden;background:${fundo}">${tela}<div style="position:absolute;left:125px;top:14px;width:110px;height:30px;border-radius:16px;background:#000"></div></div></div>`;
}

// ---------- personagens ----------
/** O Kai dos vídeos. Caixa de 600 x 700; x,y é o chão embaixo dele. */
function kai({ x, y, s = 1, t, cor, olhar = [0, 0], boca: m = 0, emo = "normal", maoE = [0, 0], maoD = [0, 0], rot = 0, sq = 0, id = "k", sem = 0, op = 1, vira = 1, brilho = 0 }) {
  if (op <= 0.001) return "";
  const [c1, c2, c3] = cor;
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
      <path d="M${ex - 44} ${244 + sob + lado * ang * 0.9 - (emo === "surpreso" ? 22 : 0) - (emo === "normal" || emo === "feliz" ? 8 : 0)} L${ex + 44} ${244 + sob - lado * ang * 0.9 - (emo === "surpreso" ? 22 : 0) - (emo === "normal" || emo === "feliz" ? 8 : 0)}" stroke="${c3}" stroke-width="15" stroke-linecap="round"/>`;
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

/** O dono: uma pessoa, no mesmo traço. Mesma caixa do Kai. */
function dono({ x, y, s = 1, t, olhar = [0, 0], boca: m = 0, emo = "normal", rot = 0, id = "d", op = 1, vira = 1, mao = 0 }) {
  if (op <= 0.001) return "";
  const bob = sn(t * 1.9 + 2) * 5;
  const ph = (t + 1.9) % 3.9; const pisca = ph < 0.15 ? sn((ph / 0.15) * PI) : 0;
  const E = { normal: [0, 0, 1], bravo: [14, 0.3, 1], feliz: [-5, 0, 1], surpreso: [-12, 0, 1.2], sono: [4, 0.5, 1], triste: [-14, 0.2, 1], pensa: [-3, 0.15, 1] }[emo] || [0, 0, 1];
  const [ang, palp, esc] = E; const ox = cl(olhar[0], -1, 1) * 9, oy = cl(olhar[1], -1, 1) * 8;
  const olho = (ex, lado) => `<g transform="translate(${ex} 268) scale(${esc} ${esc * (1 - pisca * 0.9)})"><ellipse rx="27" ry="31" fill="#fff"/><circle cx="${ox}" cy="${oy}" r="14" fill="#2a1a12"/><circle cx="${ox - 5}" cy="${oy - 6}" r="5" fill="#fff"/><g clip-path="url(#${id}e)">${palp ? `<rect x="-40" y="-46" width="80" height="${16 + palp * 62}" fill="#e8b08a" transform="rotate(${lado * ang})"/>` : ""}</g></g>
    <path d="M${ex - 30} ${222 + lado * ang * 0.7 - (emo === "surpreso" ? 14 : 0)} L${ex + 30} ${222 - lado * ang * 0.7 - (emo === "surpreso" ? 14 : 0)}" stroke="#3a2418" stroke-width="12" stroke-linecap="round"/>`;
  const ab = cl(m), lw = 30, lh = 5 + ab * 40, tr = emo === "bravo" || emo === "triste";
  const bq = ab < 0.08 ? `<path d="M${300 - lw} 342 Q300 ${tr ? 330 : 356} ${300 + lw} 342" fill="none" stroke="#5a2a20" stroke-width="8" stroke-linecap="round"/>` : `<path d="M${300 - lw} 338 Q300 ${332} ${300 + lw} 338 Q300 ${338 + lh * 1.6} ${300 - lw} 338Z" fill="#4a1a18"/><rect x="${300 - lw * 0.6}" y="338" width="${lw * 1.2}" height="${Math.min(8, lh * 0.4)}" rx="3" fill="#fff"/>`;
  return `<svg viewBox="0 0 600 700" width="${600 * s}" height="${700 * s}" style="position:absolute;left:${x - 300 * s}px;top:${y - 612 * s}px;opacity:${op};overflow:visible;transform:scaleX(${vira})">
  <defs><radialGradient id="${id}p" cx="36%" cy="28%" r="85%"><stop offset="0" stop-color="#f6cba4"/><stop offset=".65" stop-color="#e8b08a"/><stop offset="1" stop-color="#c98862"/></radialGradient>
  <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b6ee1"/><stop offset="1" stop-color="#2b3170"/></linearGradient><filter id="${id}b"><feGaussianBlur stdDeviation="8"/></filter><clipPath id="${id}e"><ellipse rx="27" ry="31"/></clipPath></defs>
  <ellipse cx="300" cy="606" rx="190" ry="24" fill="#000" opacity=".42" filter="url(#${id}b)"/>
  <g transform="translate(300 600) rotate(${rot}) translate(-300 ${-600 + bob})">
    <path d="M118 610 Q112 440 196 400 L404 400 Q488 440 482 610Z" fill="url(#${id}r)"/><path d="M236 400 Q300 470 364 400" fill="none" stroke="#1e2358" stroke-width="16" stroke-linecap="round"/><path d="M270 440v70M330 440v70" stroke="#e9ecff" stroke-width="6" stroke-linecap="round"/>
    <rect x="262" y="360" width="76" height="60" rx="20" fill="#d99a72"/>
    <ellipse cx="170" cy="280" rx="22" ry="30" fill="#e0a57c"/><ellipse cx="430" cy="280" rx="22" ry="30" fill="#e0a57c"/>
    <rect x="176" y="140" width="248" height="250" rx="112" fill="url(#${id}p)"/>
    <path d="M168 232 Q150 110 262 104 Q300 70 348 100 Q452 96 436 236 Q420 172 356 168 Q300 196 236 166 Q184 176 168 232Z" fill="#3a2418"/><path d="M300 92 Q330 50 372 78 Q340 72 330 104Z" fill="#3a2418"/>
    <ellipse cx="226" cy="318" rx="24" ry="14" fill="#ff6b6b" opacity=".25" filter="url(#${id}b)"/><ellipse cx="374" cy="318" rx="24" ry="14" fill="#ff6b6b" opacity=".25" filter="url(#${id}b)"/>
    ${olho(250, 1)}${olho(350, -1)}<path d="M294 292 Q300 312 310 306" fill="none" stroke="#c98862" stroke-width="7" stroke-linecap="round"/>${bq}
    ${mao ? `<g transform="translate(${300 + (1 - mao) * 200} ${250 + (1 - mao) * 260})"><rect x="-70" y="-40" width="140" height="92" rx="40" fill="url(#${id}p)"/><rect x="-50" y="40" width="64" height="260" rx="30" fill="url(#${id}r)"/></g>` : ""}
  </g></svg>`;
}

// ---------- fundo e legenda ----------
function fundo(t, { a, b, c, luz }) {
  let s = `<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 108%,${b} 0%,${a} 55%,${c} 100%)"></div>`;
  for (let i = 0; i < 3; i++) s += `<div style="position:absolute;left:${540 + sn(t * 0.23 + i * 2.1) * 380 - 320}px;top:${420 + i * 520 + cs(t * 0.19 + i) * 120 - 320}px;width:640px;height:640px;border-radius:50%;background:${luz};opacity:${0.16 + 0.05 * sn(t * 0.6 + i)};filter:blur(120px)"></div>`;
  for (let i = 0; i < 26; i++) { const px = rnd(i) * W, py = (rnd(i + 50) * H - t * (12 + rnd(i + 9) * 26) + H * 4) % H, r = 2 + rnd(i + 3) * 4; s += `<div style="position:absolute;left:${px + sn(t * 0.7 + i) * 14}px;top:${py}px;width:${r}px;height:${r}px;border-radius:50%;background:#fff;opacity:${0.1 + rnd(i + 7) * 0.22}"></div>`; }
  return s;
}
/** Legenda no alto: até 3 palavras, a palavra falada com etiqueta na cor do vídeo. */
function legenda(t, { cor, tinta = "#fff", y = 330, size = 84, cores = null }) {
  const g = GR.find((g, i) => t >= g.a - 0.06 && t < (GR[i + 1] ? Math.min(GR[i + 1].a - 0.06, g.b + 0.5) : g.b + 0.4));
  if (!g) return "";
  const k = entra(t, g.a - 0.06, 0.2), c = cores ? cores[g.q] : cor; if (typeof tinta === 'object') tinta = tinta[g.q];
  let qual = -1; g.ws.forEach((p, i) => { if (t >= p.a - 0.04) qual = i; }); if (t > g.b + 0.12) qual = -1;
  const ws = g.ws.map((p, i) => { const on = i === qual, dito = i < qual || t > g.b; return `<span style="display:inline-block;padding:4px 16px 8px;margin:0 2px;border-radius:20px;${on ? `background:${c};color:${tinta};transform:scale(1.06) rotate(-1.2deg);box-shadow:0 10px 24px -8px ${c}` : `color:${dito ? "#fff" : "rgba(255,255,255,.55)"}`}">${p.w}</span>`; }).join("");
  return `<div style="position:absolute;left:40px;width:1000px;top:${y}px;text-align:center;font:800 ${size}px/1.2 'Bricolage Grotesque',sans-serif;letter-spacing:-0.025em;color:#fff;transform:translateY(-50%) scale(${0.9 + 0.1 * k});text-shadow:0 4px 18px rgba(0,0,0,.55)">${ws}</div>`;
}
/** Faixa de título no alto: em que parte o vídeo está. */
function faixa(texto, t, t0, { cor, tinta = "#fff", y = 196 }) {
  const k = entra(t, t0, 0.35);
  return k ? `<div style="position:absolute;left:0;width:1080px;top:${y - 34}px;text-align:center;transform:scale(${k})"><span style="display:inline-block;padding:10px 30px 13px;border-radius:999px;background:${cor};color:${tinta};font:700 38px/1 Figtree,sans-serif;box-shadow:0 12px 30px -10px ${cor}">${texto}</span></div>` : "";
}
const camera = (dentro, { sc = 1, x = 0, y = 0, rot = 0, ox = 540, oy = 960 }) => `<div style="position:absolute;inset:0;transform-origin:${ox}px ${oy}px;transform:translate(${x}px,${y}px) scale(${sc}) rotate(${rot}deg)">${dentro}</div>`;
/** Um leve "soco" de câmera no começo de cada fala, para a tela nunca ficar parada. */
function pulso(t) { let s = 0; for (const f of D.falas) { const d = t - f.t0; if (d >= 0 && d < 0.5) s = Math.max(s, (1 - eo(d / 0.5)) * 0.035); } return 1 + s + sn(t * 0.5) * 0.006; }

/** Etiqueta com o nome de quem aparece. */
function nome(texto, t, t0, t1, { x, y, cor, tinta = "#fff" }) { const k = entra(t, t0, 0.35) * some(t, t1, 0.25); return k ? `<div style="position:absolute;left:${x - 150}px;width:300px;top:${y - 30}px;text-align:center;transform:scale(${k})"><span style="display:inline-block;padding:8px 26px 11px;border-radius:999px;background:${cor};color:${tinta};font:800 40px/1 'Bricolage Grotesque',sans-serif;box-shadow:0 10px 26px -8px rgba(0,0,0,.6)">${texto}</span></div>` : ""; }
window.motor = { preparar };
