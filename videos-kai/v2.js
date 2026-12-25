// Vídeo 2: "40 visualizações". Modelo: diálogo de comédia entre o dono (Léo) e o Kai. Cor: laranja.
(() => {
  const COR = "#ff9a2e", AZUL = "#6c7cf0", CK = ["#ffe0ad", "#ff9a2e", "#b4520a"], VERDE = "#22c55e", RUIM = "#ff5a4d";
  const CARD = "linear-gradient(160deg,#1d2250,#0d1030)", BRD = "1.5px solid rgba(255,255,255,.14)";
  const PL = [["d1", "W"], ["k1", "K"], ["d2", "D"], ["k2", "K"], ["d3", "W"], ["k3", "K"], ["k4a", "M"], ["k4b", "M"], ["k4c", "M"], ["k4d", "M"], ["d4", "D"], ["k5", "K"], ["d5", "D"], ["k6", "K"], ["d6", "DD"], ["k7", "KK"], ["d7", "W"], ["k8", "K"], ["k9", "W"]];
  const EK = { d1: "sono", k1: "sono", d2: "sono", k2: "normal", d3: "feliz", k3: "feliz", k5: "normal", k6: "pensa", k7: "sono", d7: "feliz", k8: "feliz", k9: "feliz" };
  const ED = { d1: "triste", d2: "bravo", d3: "bravo", d4: "normal", d5: "pensa", d6: "bravo", d7: "triste", k9: "triste" };

  /** A sala à noite: parede, janela com a cidade e a mesa. z aproxima, dx desloca, blur desfoca o fundo. */
  function sala(t, { z = 1, dx = 0, blur = 0, mesa = 1560 }) {
    let predios = "";
    for (let i = 0; i < 9; i++) { const h = 240 + rnd(i + 20) * 420, w = 84 + rnd(i + 31) * 30; let jan = ""; for (let j = 0; j < 24; j++) { const on = rnd(i * 31 + j) > 0.45 && !(rnd(i * 7 + j) > 0.9 && sn(t * 2 + j) > 0.4); if (on) jan += `<div style="position:absolute;left:${10 + (j % 4) * 19}px;top:${16 + Math.floor(j / 4) * 40}px;width:11px;height:18px;background:#ffd98a;opacity:${0.5 + rnd(j + i) * 0.5}"></div>`; } predios += `<div style="position:absolute;left:${i * 90 - 10}px;bottom:0;width:${w}px;height:${h}px;background:linear-gradient(#141a44,#0a0d28);overflow:hidden">${jan}</div>`; }
    const fundo_ = `<div style="position:absolute;inset:0;background:linear-gradient(#0b0f2c,#141446 60%,#1d1650)"></div>
      <div style="position:absolute;left:140px;top:380px;width:800px;height:900px;border-radius:36px;background:linear-gradient(#0a1340,#27206a);overflow:hidden;box-shadow:inset 0 0 0 14px #0a0c22, 0 0 0 6px rgba(255,255,255,.06)"><div style="position:absolute;right:90px;top:80px;width:110px;height:110px;border-radius:50%;background:#fff3cf;box-shadow:0 0 80px #ffe9a8"></div>${predios}<div style="position:absolute;left:393px;top:0;width:14px;height:900px;background:#0a0c22"></div><div style="position:absolute;left:0;top:440px;width:800px;height:14px;background:#0a0c22"></div></div>`;
    return `<div style="position:absolute;inset:0;transform-origin:540px 900px;transform:translateX(${dx}px) scale(${z});filter:${blur ? `blur(${blur}px)` : "none"}">${fundo_}</div>
      <div style="position:absolute;left:-40px;right:-40px;top:${mesa}px;bottom:-40px;background:linear-gradient(#3a2350,#1a1030);box-shadow:inset 0 10px 0 rgba(255,255,255,.12),0 -30px 60px rgba(0,0,0,.35)"></div>
      <div style="position:absolute;left:${540 - 420}px;top:${mesa - 420}px;width:840px;height:840px;border-radius:50%;background:${COR};opacity:.13;filter:blur(110px)"></div>`;
  }
  const ficha = (t, t0, t1, { x, y, w, h, html, rot = 3, bg = CARD }) => cx({ x, y, w, h, r: 40, bg, brd: BRD, sh: SOMBRA, sc: entra(t, t0, 0.4) * some(t, t1, 0.18), rot, html });
  const linha = (txt, y, size = 34, cor = "rgba(255,255,255,.66)", w = 400) => tx(txt, { x: w / 2, y, size, f: "F", peso: 700, cor, w });
  const num = (txt, y, size, cor = "#fff", w = 400) => tx(txt, { x: w / 2, y, size, cor, w });

  function montagem(t) {
    const a = em("k4a"), fim = em("d4") - 0.06; let s = "", h = "";
    const itens = ["k4a", "k4b", "k4c", "k4d"], atual = itens.filter((i) => t >= em(i) - 0.05).pop() || "k4a", t0 = em(atual), k = entra(t, t0, 0.35);
    if (atual === "k4a") {
      for (let i = 0; i < 4; i++) { const e = entra(t, t0 + 0.1 + i * 0.1, 0.35), v = ((t - t0) * 1.6 + i * 0.3) % 1; h += `<div style="position:absolute;left:${62 + i * 205}px;top:170px;width:176px;height:310px;border-radius:26px;overflow:hidden;background:linear-gradient(160deg,${["#ff5a4d", "#7c5cff", "#22c7a0", "#ff9a2e"][i]},#0d1030 150%);border:4px solid rgba(255,255,255,.25);transform:scale(${e})"><div style="position:absolute;left:0;right:0;top:${v * 310}px;height:8px;background:#fff;box-shadow:0 0 24px #fff"></div><div style="position:absolute;left:54px;top:118px">${ic.play("#fff", 68)}</div></div>`; }
      h += linha("quadro", 560, 36, "rgba(255,255,255,.66)", 900) + num(String(Math.round((t - t0) * 420)).padStart(4, "0"), 640, 96, COR, 900) + linha("4 vídeos virais, quadro a quadro", 86, 40, "#fff", 900);
    } else if (atual === "k4b") {
      let b = ""; for (let i = 0; i < 34; i++) { const v = 30 + Math.abs(sn(t * 9 + i * 0.9) * sn(i * 0.37 + t * 3)) * 220; b += `<div style="width:14px;height:${v}px;border-radius:7px;background:${i / 34 < ((t - t0) / 1.6) % 1 ? COR : "rgba(255,255,255,.3)"}"></div>`; }
      h += linha("velocidade da fala", 86, 40, "#fff", 900) + `<div style="position:absolute;left:70px;top:150px;width:760px;height:280px;display:flex;align-items:center;justify-content:space-between">${b}</div>` + num("165 a 227", 540, 130, COR, 900) + linha("palavras por minuto", 650, 40, "rgba(255,255,255,.75)", 900);
    } else if (atual === "k4c") {
      const n = Math.min(54, Math.floor((t - t0) * 40));
      for (let i = 0; i < 18; i++) { const on = i < n / 3; h += `<div style="position:absolute;left:${78 + (i % 6) * 128}px;top:${160 + Math.floor(i / 6) * 110}px;width:108px;height:92px;border-radius:18px;background:${on ? ["#ff5a4d", "#7c5cff", "#22c7a0", "#ff9a2e"][i % 4] : "rgba(255,255,255,.08)"};transform:scale(${on ? 1 : 0.86})"></div>`; }
      h += linha("trocas de tela em 29 segundos", 86, 40, "#fff", 900) + num(String(n), 590, 170, COR, 900);
    } else {
      for (let i = 0; i < 4; i++) { const e = entra(t, t0 + 0.1 + i * 0.14, 0.35); h += `<div style="position:absolute;left:70px;top:${150 + i * 122}px;width:760px;height:100px;border-radius:50px;background:#fff;transform:scale(${e});display:flex;align-items:center;padding:0 22px;gap:18px"><div style="width:64px;height:64px;border-radius:50%;background:${["#ff5a4d", "#7c5cff", "#22c7a0", "#ff9a2e"][i]};display:flex;align-items:center;justify-content:center">${ic.balao("#fff", 38)}</div><div style="font:800 42px 'Nunito';color:#0d1030;flex:1">Comenta…</div><div>${ic.certo(VERDE, 54)}</div></div>`; }
      h += linha("como cada um termina", 86, 40, "#fff", 900) + num("4 de 4 pedem um comentário", 680, 52, COR, 900);
    }
    s += `<div style="position:absolute;inset:0;background:rgba(6,7,24,.78)"></div>` + cx({ x: 540, y: 900, w: 940, h: 760, r: 56, bg: CARD, brd: BRD, sh: SOMBRA + `,0 0 120px -20px ${COR}`, sc: (0.94 + 0.06 * k) * some(t, fim - 0.1, 0.15), op: some(t, fim - 0.1, 0.15), html: `<div style="position:relative;width:900px;height:760px;margin-left:20px">${h}</div>` });
    s += kai({ x: 540, y: 1840, s: 0.78, t, cor: CK, emo: "normal", boca: boca("kai", t), olhar: [0, -0.8], maoD: [0, -60 - 40 * sn(k * PI)], id: "km" });
    return s;
  }

  window.cena = (t) => {
    tema(COR); let i = 0; PL.forEach(([id], j) => { if (t >= em(id) - 0.07) i = j; });
    const [id, tipo] = PL[i]; let j = i; while (j > 0 && PL[j - 1][1] === tipo) j--;
    const t0 = em(PL[j][0]) - 0.07, d = t - t0, emK = EK[id] || "normal", emD = ED[id] || "normal";
    const bk = boca("kai", t), bd = boca("dono", t), empurra = 1 + Math.min(d, 5) * 0.012, treme = [sn(t * 1.3) * 5, cs(t * 1.1) * 4];
    let s = "", p = "";
    if (tipo === "W") {
      const fim9 = id === "k9";
      s = sala(t, { z: 1.02, mesa: 1560 }) +
        dono({ x: 280, y: 1850, s: 0.9, t, emo: emD, boca: bd, olhar: [fim9 ? 0 : 0.9, fim9 ? 0.6 : 0.1], rot: id === "d3" ? sn(t * 14) * 1.2 : 0, mao: fim9 ? eo(A(t, em("k9") + 0.5, 0.35)) : 0 }) +
        kai({ x: 800, y: 1575, s: 0.68, t, cor: CK, emo: emK, boca: bk, olhar: fim9 ? [-0.9, 0.2] : [id === "d7" ? -0.8 : -0.7, 0.1], maoE: [0, id === "d3" ? -30 : 0], brilho: id === "k9" ? 0.6 : 0 });
      if (id === "d1") p += ficha(t, 0.15, em("k1") - 0.1, { x: 330, y: 760, w: 440, h: 420, rot: -5, html: linha("seu vídeo de ontem", 60, 32, "rgba(255,255,255,.66)", 440) + num(String(Math.round(lerp(0, 40, eo(A(t, pal("d1", 6) - 0.5, 0.7))))), 190, 200, RUIM, 440) + linha("visualizações", 330, 40, "#fff", 440) });
    } else if (tipo === "K" || tipo === "KK") {
      const g = tipo === "KK";
      s = sala(t, { z: 1.7, dx: -210, blur: 9, mesa: g ? 1720 : 1640 }) + kai({ x: 540, y: g ? 1760 : 1668, s: g ? 1.72 : 1.42, t, cor: CK, emo: id === "k2" && t >= pal("k2", 10) ? "feliz" : emK, boca: bk, olhar: id === "k8" ? [0, 0] : id === "k6" && t >= pal("k6", 7) ? [-0.8, 0] : [sn(t * 0.7) * 0.2 - (id === "k1" || id === "k7" ? 0.5 : 0), 0], maoD: [0, id === "k8" ? -130 - 20 * sn(t * 8) : 0], rot: sn(t * 0.9) * 1.2, brilho: id === "k3" ? 0.5 : 0 });
      const fimL = fimDe(id) + 0.1;
      if (id === "k1") p += ficha(t, pal("k1", 3) - 0.1, fimL, { x: 760, y: 700, w: 460, h: 250, rot: 5, html: linha("“Oi, gente…”", 70, 50, "#fff", 460) + num("0:0" + Math.min(6, Math.floor(A(t, pal("k1", 5), 1.3) * 7)), 170, 100, RUIM, 460) });
      if (id === "k2") [0, 1].forEach((n) => (p += cx({ x: 660 + n * 200, y: 690, w: 180, h: 180, r: 90, bg: RUIM, sh: SOMBRA, sc: entra(t, n ? pal("k2", 10) : pal("k2", 2), 0.4) * some(t, fimL), rot: n ? 8 : -6, html: tx("3s", { x: 90, y: 86, size: 84, w: 180 }) })));
      if (id === "k3") for (let n = 0; n < 3; n++) { const q = (t - em("k3") - 0.9 - n * 0.3); p += tx("z", { x: 250 - n * 50 - q * 30, y: 760 - n * 70 - q * 60, size: 90 + n * 30, cor: "#c8cdfa", op: cl(q * 3) * cl(1.6 - q), rot: -12 }); }
      if (id === "k5") { const v = t >= pal("k5", 5) - 0.05; p += ficha(t, pal("k5", 1) - 0.1, fimL, { x: 760, y: 690, w: 480, h: 280, rot: 4, html: linha(v ? "começam pela promessa" : "começam com “oi”", 62, 36, "#fff", 480) + num(v ? "4 de 4" : "0 de 4", 180, 120, v ? VERDE : RUIM, 480) }); }
      if (id === "k6") { const v = t >= pal("k6", 7) - 0.05; p += ficha(t, pal("k6", 2) - 0.1, fimL, { x: 760, y: 690, w: 480, h: 280, rot: 4, html: linha(v ? "a sua ficou parada" : "nos virais, a tela muda", 62, 36, "#fff", 480) + num(v ? Math.min(11, Math.floor(A(t, pal("k6", 7), 0.8) * 12)) + "s" : "a cada 1s", 180, v ? 130 : 92, v ? RUIM : VERDE, 480) }); }
      if (id === "k8") { const dg = "o meu foi…".slice(0, Math.max(0, Math.floor((t - pal("k8", 5)) * 14))); p += cx({ x: 540, y: 720, w: 900, h: 150, r: 75, bg: "#fff", sh: SOMBRA, sc: entra(t, pal("k8", 4) - 0.1, 0.4), html: `<div style="display:flex;align-items:center;height:100%;padding:0 30px;gap:22px"><div style="width:90px;height:90px;border-radius:50%;background:${COR};display:flex;align-items:center;justify-content:center">${ic.balao("#fff", 52)}</div><div style="font:800 56px 'Nunito';color:#0d1030;flex:1">${dg}<span style="color:${COR};opacity:${sn(t * 9) > 0 ? 1 : 0}">|</span></div><div style="font:800 40px Figtree;color:${COR}">Publicar</div></div>` }); }
    } else if (tipo === "D" || tipo === "DD") {
      const g = tipo === "DD";
      s = sala(t, { z: 1.7, dx: 210, blur: 9, mesa: 1900 }) + dono({ x: 540, y: g ? 2150 : 1800, s: g ? 2.15 : 1.58, t, emo: emD, boca: bd, olhar: [0.5, 0], rot: g ? sn(t * 22) * 1.4 : sn(t * 1.2) * 1 });
      if (id === "d5") p += tx("?", { f: "D", x: 850, y: 760, size: 240, cor: AZUL, sc: entra(t, em("d5") + 0.1, 0.4), rot: 12 });
      if (id === "d6") p += tx("!", { f: "D", x: 880, y: 700, size: 300, cor: RUIM, sc: entra(t, em("d6") + 0.15, 0.3) * (1 + 0.08 * sn(t * 20)), rot: 10 });
    } else s = sala(t, { z: 1.3, blur: 12, mesa: 1700 }) + montagem(t);
    const corta = Math.max(0, 1 - d / 0.12) * 0.05;
    let fora = camera(s + p, { sc: empurra + corta + (tipo === "DD" ? 0.02 * sn(t * 30) : 0), x: treme[0], y: treme[1], oy: 1100, giro: 0, whip: 0 });
    const f = falando(t) || D.falas.filter((x) => x.t0 <= t).pop() || D.falas[0], eKai = f.q === "kai";
    fora += tipo === "M" ? faixa("Turno da noite", t, em("k4a"), { cor: COR, tinta: "#1a0d00" }) : id === "k8" ? faixa("Sua vez", t, em("k8"), { cor: "#fff", tinta: "#0d1030" }) : faixa(eKai ? "Claude" : "Léo", t, f.t0 - 0.05, { cor: eKai ? COR : AZUL, tinta: eKai ? "#1a0d00" : "#fff" });
    fora += efeitos(t, { cor: COR }) + legenda(t, { cores: { kai: COR, dono: AZUL }, tinta: { kai: "#1a0d00", dono: "#fff" } });
    fora += `<div style="position:absolute;left:0;top:0;height:10px;width:${(t / D.dur) * 1080}px;background:${COR}"></div>`;
    return fora;
  };
})();
