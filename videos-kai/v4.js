// Vídeo 4: "Claude ou ChatGPT?". Modelo: debate entre dois personagens próprios (Lara, laranja, e Blu, azul), com o Kai de juiz.
(() => {
  const LAR = "#ff8c3a", AZ = "#3b82f6", AZC = "#7db8ff", AM = "#ffe14d", VERDE = "#22c55e", CK = ["#ffe0ad", "#ff9a2e", "#b4520a"];
  const CARD = "linear-gradient(160deg,#241c44,#0e0b1f)", TINTA = "#150f2b";
  const dentro = (t, a, b) => t >= a && t < b;
  const EL = { k1: "normal", b1: "pensa", l1: "feliz", b2: "bravo", l2: "feliz", b3: "bravo", l3: "bravo", k2: "surpreso", k3: "normal", k4: "feliz", b4: "bravo", l4: "feliz" };
  const EB = { k1: "normal", b1: "feliz", l1: "bravo", b2: "feliz", l2: "bravo", b3: "feliz", l3: "surpreso", k2: "surpreso", k3: "normal", k4: "feliz", b4: "feliz", l4: "triste" };
  /** Cartão de argumento, em cima de quem fala. lado: -1 esquerda (Lara), 1 direita (Blu). */
  const arg = (t, id, lado, html, h = 300) => { const k = entra(t, em(id) + 0.1, 0.4) * some(t, fimDe(id) + 0.06, 0.14); return cx({ x: 540 + lado * 212, y: 745, w: 500, h, r: 44, bg: CARD, brd: `4px solid ${lado < 0 ? LAR : AZ}`, sh: SOMBRA + `,0 0 70px -18px ${lado < 0 ? LAR : AZ}`, sc: k * 1.22, rot: lado * 3, html: `<div style="position:relative;width:100%;height:100%">${html}</div>` }); };
  const rot = (s, y, o = {}) => tx(s, { x: 246, y, size: 32, f: "F", peso: 700, cor: "rgba(255,255,255,.75)", w: 460, ...o });
  const chip = (t, q, i, n, nome_, desenho, cor) => { const k = entra(t, q - 0.06, 0.38), w = n === 3 ? 136 : 200; return `<div style="position:absolute;left:${(n === 3 ? 28 : 34) + i * (w + (n === 3 ? 14 : 22))}px;top:92px;width:${w}px;height:176px;border-radius:28px;background:linear-gradient(160deg,${cor},#0e0b1f 170%);transform:scale(${k}) rotate(${(i - (n - 1) / 2) * 4 * (2 - k)}deg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px"><div style="height:84px;display:flex;align-items:center">${desenho}</div><div style="font:800 28px Figtree;color:#fff">${nome_}</div></div>`; };

  function famoso(t) { let h = ""; for (let i = 0; i < 10; i++) { const k = entra(t, em("b1") + 0.22 + i * 0.06, 0.3); h += `<div style="position:absolute;left:${40 + (i % 5) * 86}px;top:${92 + Math.floor(i / 5) * 92}px;transform:scale(${k}) translateY(${sn(t * 6 + i) * 6}px)">${ic.pessoa(i % 3 ? AZC : "#fff", 72)}</div>`; } return arg(t, "b1", 1, rot("todo mundo me conhece", 52, { cor: "#fff" }) + h); }
  function termina(t) {
    let h = rot("trabalho entregue", 52, { cor: "#fff" });
    for (let i = 0; i < 3; i++) { const q = pal("l1", 5) + i * 0.26, on = t >= q; h += `<div style="position:absolute;left:36px;top:${92 + i * 64}px;width:428px;height:52px;border-radius:26px;background:rgba(255,255,255,.09);display:flex;align-items:center;padding:0 10px;gap:14px"><div style="transform:scale(${on ? entra(t, q, 0.3) : 1});display:flex">${on ? ic.certo(VERDE, 36) : `<div style="width:36px;height:36px;border-radius:50%;border:4px solid rgba(255,255,255,.35)"></div>`}</div><div style="height:12px;border-radius:6px;background:${on ? "#fff" : "rgba(255,255,255,.35)"};width:${[250, 190, 290][i] * eo(A(t, em("l1") + 0.25 + i * 0.1, 0.4))}px"></div></div>`; }
    return arg(t, "l1", -1, h);
  }
  function faz(t) {
    let barras = ""; for (let i = 0; i < 5; i++) barras += `<div style="width:12px;height:${18 + Math.abs(sn(t * 11 + i * 1.3)) * 58}px;border-radius:6px;background:#fff"></div>`;
    const img = `<div style="width:96px;height:76px;border-radius:14px;background:linear-gradient(135deg,#f472b6,#60a5fa);position:relative;overflow:hidden"><div style="position:absolute;left:${6 + sn(t * 2.4) * 8}px;bottom:-26px;width:70px;height:70px;border-radius:50%;background:#fff;opacity:.85"></div><div style="position:absolute;right:12px;top:10px;width:20px;height:20px;border-radius:50%;background:#ffe14d"></div></div>`;
    const cel = `<div style="width:50px;height:84px;border-radius:12px;border:5px solid #fff;display:flex;flex-direction:column;justify-content:center;gap:7px;padding:0 6px"><div style="height:8px;border-radius:4px;background:#fff;width:${50 + sn(t * 7) * 40}%"></div><div style="height:8px;border-radius:4px;background:${AZC};width:80%;align-self:flex-end"></div></div>`;
    return arg(t, "b2", 1, rot("eu faço", 50, { cor: "#fff" }) + chip(t, pal("b2", 2), 0, 3, "imagem", img, "#7c3aed") + chip(t, pal("b2", 3), 1, 3, "voz", `<div style="display:flex;align-items:center;gap:6px;height:84px">${barras}</div>`, "#0ea5e9") + chip(t, pal("b2", 7), 2, 3, "celular", cel, "#2563eb"));
  }
  function escreve(t) {
    let linhas = ""; for (let i = 0; i < 4; i++) linhas += `<div style="height:9px;border-radius:5px;background:#fff;width:${[100, 82, 94, 50][i] * cl((t - pal("l2", 7)) * 2.4 - i * 0.5)}%"></div>`;
    const cod = `<div style="font:800 54px 'Nunito';color:#fff;letter-spacing:-.04em">&lt;<span style="color:${AM}">/</span>&gt;<span style="opacity:${sn(t * 9) > 0 ? 1 : 0};color:${AM}">_</span></div>`;
    return arg(t, "l2", -1, rot("a queridinha de quem", 50, { cor: "#fff" }) + chip(t, pal("l2", 7), 0, 2, "escreve", `<div style="width:120px;display:flex;flex-direction:column;gap:10px">${linhas}</div>`, "#ea580c") + chip(t, pal("l2", 9), 1, 2, "programa", cod, "#c2410c"));
  }
  function textao(t) {
    const n = Math.min(9, Math.floor((t - em("b3") - 0.2) * 9)); let linhas = "";
    for (let i = 0; i < n; i++) linhas += `<div style="height:10px;border-radius:5px;background:rgba(255,255,255,.75);width:${70 + rnd(i + 3) * 30}%"></div>`;
    return arg(t, "b3", 1, `<div style="position:absolute;left:30px;top:26px;padding:8px 18px;border-radius:18px 18px 18px 4px;background:#fff;color:${TINTA};font:800 30px Figtree">Bom dia!</div><div style="position:absolute;left:30px;right:30px;top:98px;padding:16px 18px;border-radius:18px 18px 4px 18px;background:${LAR};display:flex;flex-direction:column;gap:9px">${linhas || `<div style="height:10px"></div>`}</div>` + tx(n >= 9 ? "…e continua" : "", { x: 250, y: 318, size: 28, f: "F", peso: 800, cor: AZC, w: 460 }), 350);
  }
  function concorda(t) {
    const k1 = entra(t, em("l3") + 0.2, 0.35), k2 = entra(t, pal("l3", 2), 0.35), k3 = entra(t, pal("l3", 6), 0.35);
    return arg(t, "l3", -1, `<div style="position:absolute;right:30px;top:30px;padding:10px 20px;border-radius:20px 20px 4px 20px;background:#fff;color:${TINTA};font:800 32px Figtree;transform-origin:100% 100%;transform:scale(${k1})">2 + 2 = 5, né?</div><div style="position:absolute;left:30px;top:118px;padding:10px 20px;border-radius:20px 20px 20px 4px;background:${AZ};color:#fff;font:800 32px Figtree;transform-origin:0 100%;transform:scale(${k2})">Ótima ideia! 👍</div><div style="position:absolute;left:30px;top:206px;padding:10px 20px;border-radius:20px 20px 20px 4px;background:${AZ};color:#fff;font:800 32px Figtree;transform-origin:0 100%;transform:scale(${k3})">Você tem toda razão ✨</div>`, 300);
  }
  function verdade(t) {
    const a = em("k3"), vira = pal("k3", 9) - 0.1, b = em("k4"); let s = "";
    if (t < vira + 0.15) { const k = entra(t, a + 0.1, 0.4) * some(t, vira - 0.05, 0.15); s += cx({ x: 540, y: 740, w: 900, h: 330, r: 54, bg: CARD, brd: `4px solid ${AM}`, sh: SOMBRA, sc: k, html: tx("o melhor é o que resolve", { x: 450, y: 100, size: 52, w: 860, f: "F", peso: 800, cor: "rgba(255,255,255,.85)" }) + tx("o SEU problema", { x: 450, y: 210, size: 96, w: 860, cor: AM, sc: entra(t, pal("k3", 6) - 0.1, 0.35) * (1 + 0.04 * sn(t * 9)) }) }); }
    if (t >= vira) {
      [[-1, LAR, "Claude", 13], [1, AZ, "ChatGPT", 14]].forEach(([lado, cor, nome_, w], i) => {
        const k = entra(t, vira + i * 0.12, 0.42) * some(t, b - 0.12, 0.14), kr = cl((t - pal("k3", w)) * 3), n = Math.floor(kr * 5); let resp = "";
        for (let j = 0; j < 5; j++) resp += `<div style="height:12px;border-radius:6px;background:#fff;opacity:${j < n ? 0.9 : 0.12};width:${[100, 88, 96, 70, 84][j]}%"></div>`;
        const tela = `<div style="position:absolute;inset:0;background:linear-gradient(170deg,${cor}33,#0e0b1f)"></div><div style="position:absolute;left:0;right:0;top:64px;text-align:center;font:800 34px 'Nunito';color:${cor}">${nome_}</div><div style="position:absolute;right:22px;top:140px;width:250px;padding:16px 18px;border-radius:22px 22px 4px 22px;background:#fff;color:${TINTA};font:800 27px/1.15 Figtree;transform-origin:100% 100%;transform:scale(${entra(t, pal("k3", 11) - 0.1, 0.35)})">a mesma pergunta</div><div style="position:absolute;left:22px;top:290px;width:280px;padding:20px 18px;border-radius:22px 22px 22px 4px;background:${cor};display:flex;flex-direction:column;gap:11px;transform-origin:0 0;transform:scale(${entra(t, pal("k3", w) - 0.05, 0.35)})">${resp}</div><div style="position:absolute;left:0;right:0;bottom:90px;display:flex;justify-content:center;transform:scale(${entra(t, pal("k3", 16), 0.4)})">${ic.lupa("#fff", 110)}</div>`;
        s += celular({ x: 540 + lado * 235, y: 800, s: 0.74 * k, rot: lado * 3 + sn(t * 1.3 + i) * 1.2, op: cl(k * 2), tela });
      });
      s += cx({ x: 540, y: 800, w: 150, h: 150, r: 75, bg: AM, sh: SOMBRA, sc: entra(t, pal("k3", 16) - 0.05, 0.4) * some(t, b - 0.12, 0.14) * (1 + 0.06 * sn(t * 9)), html: tx("=?", { x: 75, y: 72, size: 72, w: 150, cor: TINTA }) });
    }
    return s;
  }
  function vota(t) {
    const a = em("k4"), kb = entra(t, a + 0.1, 0.4); let s = "";
    [[-1, LAR, "Time laranja", "l4", 5], [1, AZ, "Time azul", "b4", 8]].forEach(([lado, cor, nome_, id, w]) => {
      const k = entra(t, pal("k4", w - 3) - 0.1, 0.4), on = t >= em(id), bate = on ? sn(cl((t - em(id)) / 0.4) * PI) : 0, vez = sn(t * 5 + (lado > 0 ? PI : 0)) > 0 && !on ? 1 : 0;
      s += cx({ x: 540 + lado * 240, y: 630, w: 440, h: 220, r: 60, bg: cor, brd: "6px solid #0b0b12", sh: `0 14px 0 #0b0b12${on ? `,0 0 90px ${cor}` : ""}`, sc: k * (1 + 0.05 * vez + 0.16 * bate), rot: lado * 3, html: tx(nome_.replace(" ", "<br>"), { x: 214, y: 104, size: 64, w: 428, cor: lado < 0 ? TINTA : "#fff", lh: 1 }) });
    });
    const dg = "meu time é…".slice(0, Math.max(0, Math.floor((t - pal("k4", 6)) * 13)));
    s += cx({ x: 540, y: 880, w: 900, h: 140, r: 70, bg: "#fff", sh: SOMBRA, sc: kb, html: `<div style="display:flex;align-items:center;height:100%;padding:0 28px;gap:22px"><div style="width:84px;height:84px;border-radius:50%;background:${AM};display:flex;align-items:center;justify-content:center">${ic.balao(TINTA, 50)}</div><div style="font:800 54px 'Nunito';color:${TINTA};flex:1">${dg}<span style="color:${LAR};opacity:${sn(t * 9) > 0 ? 1 : 0}">|</span></div><div style="font:800 40px Figtree;color:${AZ}">Publicar</div></div>` });
    return s;
  }
  const cracha = (t, x, y, cor, tinta, nome_, time, k) => k <= 0.01 ? "" : `<div style="position:absolute;left:${x - 190}px;width:380px;top:${y}px;text-align:center;transform:scale(${k}) rotate(${sn(t * 1.8 + x) * 1.5}deg)"><span style="display:inline-block;padding:8px 22px 10px;border-radius:20px;background:${cor};color:${tinta};border:5px solid #0b0b12;box-shadow:0 8px 0 #0b0b12;font:800 40px/1 'Nunito'">${nome_}<span style="display:block;font:800 24px/1.2 Figtree;opacity:.85">${time}</span></span></div>`;

  window.cena = (t) => {
    const f = falando(t) || D.falas.filter((x) => x.t0 <= t).pop() || D.falas[0], id = f.id, q = f.q;
    const juiz = t >= em("k2") - 0.1 && t < em("b4") - 0.05, kj = eio(A(t, em("k2") - 0.1, 0.35)) * (1 - eio(A(t, em("b4") - 0.1, 0.3)));
    const fl = q === "lara" ? eo(A(t, f.t0 - 0.05, 0.25)) : 0, fb = q === "blu" ? eo(A(t, f.t0 - 0.05, 0.25)) : 0, fk = q === "kai" ? 1 : 0;
    let s = fundo(t, { a: "#130f27", b: "#241b47", c: "#06050c", luz: "#7c5cff" });
    s += `<div style="position:absolute;left:-380px;top:700px;width:900px;height:900px;border-radius:50%;background:${LAR};opacity:${0.16 + 0.14 * fl};filter:blur(130px)"></div><div style="position:absolute;left:560px;top:700px;width:900px;height:900px;border-radius:50%;background:${AZ};opacity:${0.18 + 0.16 * fb};filter:blur(130px)"></div>`;
    let meio = "";
    if (dentro(t, em("b1"), em("l1") + 0.1)) meio += famoso(t);
    if (dentro(t, em("l1"), em("b2") + 0.1)) meio += termina(t);
    if (dentro(t, em("b2"), em("l2") + 0.1)) meio += faz(t);
    if (dentro(t, em("l2"), em("b3") + 0.1)) meio += escreve(t);
    if (dentro(t, em("b3"), em("l3") + 0.1)) meio += textao(t);
    if (dentro(t, em("l3"), em("k2") + 0.1)) meio += concorda(t);
    if (dentro(t, em("k2") - 0.05, em("k3") + 0.1)) { const k = entra(t, em("k2"), 0.3) * some(t, em("k3") - 0.1, 0.12), vira = pal("k2", 1) - 0.08; let raios = ""; for (let i = 0; i < 14; i++) raios += `<div style="position:absolute;left:536px;top:${760 - 430}px;width:9px;height:430px;border-radius:5px;background:linear-gradient(${AM},transparent);transform-origin:4px 430px;transform:rotate(${i * 25.7 + t * 30}deg) scaleY(${k * (0.7 + 0.3 * sn(t * 7 + i))});opacity:.5"></div>`; meio += raios + (t < vira ? tx("CHEGA!", { x: 540 + sn(t * 60) * 8, y: 760, size: 220, w: 1040, cor: AM, sc: k, rot: -4, css: `text-shadow:${CONTORNO}` }) : tx("a verdade?", { x: 540, y: 760, size: 150, w: 1040, cor: "#fff", sc: entra(t, vira, 0.3) * k, rot: 3, css: `text-shadow:${CONTORNO}` })); }
    if (dentro(t, em("k3"), em("k4") + 0.1)) meio += verdade(t);
    if (t >= em("k4")) meio += vota(t);
    // No começo, a pergunta grande no meio.
    if (t < em("b1") + 0.1) { const k = some(t, em("b1") - 0.1, 0.15); meio += tx("Claude", { x: 300, y: 700, size: 120, w: 520, cor: LAR, sc: entra(t, pal("k1", 0) - 0.03, 0.4) * k, rot: -5, css: `text-shadow:${CONTORNO}` }) + tx("ChatGPT", { x: 780, y: 700, size: 112, w: 560, cor: AZC, sc: entra(t, pal("k1", 2) - 0.05, 0.4) * k, rot: 5, css: `text-shadow:${CONTORNO}` }); }
    // VS no meio, enquanto os dois brigam.
    const kv = entra(t, pal("k1", 2) + 0.1, 0.45) * (1 - kj) * some(t, em("b4") - 0.1, 0.1);
    meio += cx({ x: 540, y: t < em("b1") ? 880 : 1035, w: 150, h: 150, r: 75, bg: AM, brd: "7px solid #0b0b12", sh: "0 10px 0 #0b0b12", sc: kv * (1 + 0.07 * sn(t * 8)), rot: sn(t * 3) * 6, html: tx("VS", { x: 68, y: 66, size: 72, w: 136, cor: TINTA }) });
    const fim_ = t >= em("b4") - 0.1 ? 0.4 : 1, zl = 0.76 + 0.14 * fl * fim_ - 0.14 * kj, zb = 0.76 + 0.14 * fb * fim_ - 0.14 * kj;
    const fimL = t >= em("l4") ? sn(cl((t - em("l4")) / 0.5) * PI) : 0, fimB = t >= em("b4") ? sn(cl((t - em("b4")) / 0.5) * PI) : 0;
    meio += lara({ x: 270 + 36 * fl - 70 * kj, y: 1490 - 60 * fimL, s: zl, t, boca: boca("lara", t), emo: EL[id] || "normal", olhar: fk ? [0.3, 0.9] : [0.9, 0.1], rot: fl ? sn(t * 9) * 2 : sn(t * 1.2) * 2, mao: fl * (0.5 + 0.5 * Math.abs(sn(t * 6))) + fimL, op: 1 - 0.14 * fb });
    meio += blu({ x: 810 - 36 * fb + 70 * kj, y: 1490 - 60 * fimB, s: zb, t, boca: boca("blu", t), emo: EB[id] || "normal", olhar: fk ? [-0.3, 0.9] : [-0.9, 0.1], rot: fb ? sn(t * 9) * 2 : sn(t * 1.1 + 1) * 2, mao: fb * (0.5 + 0.5 * Math.abs(sn(t * 6))) + fimB, op: 1 - 0.14 * fl });
    const kc = entra(t, em("b1") - 0.2, 0.4);
    meio += cracha(t, 270 - 70 * kj, 1545 - 80 * kj, LAR, TINTA, "Lara", "time Claude", kc) + cracha(t, 810 + 70 * kj, 1545 - 80 * kj, AZ, "#fff", "Blu", "time ChatGPT", kc);
    const k1 = t < em("b1") ? 1 - eio(A(t, em("b1") - 0.25, 0.3)) : 0, kk = Math.max(k1, kj), pulo = t >= em("k2") ? sn(cl((t - em("k2")) / 0.5) * PI) : 0;
    meio += kai({ x: 540, y: 1890 - 30 * kk - pulo * 110, s: 0.58 + 0.42 * kk, t, cor: CK, emo: id === "k2" ? "bravo" : id === "k3" ? (t < pal("k3", 9) ? "normal" : "feliz") : id === "k4" ? "feliz" : q === "kai" ? "pensa" : fl || fb ? "surpreso" : "normal", boca: boca("kai", t), olhar: fl ? [-0.8, -0.6] : fb ? [0.8, -0.6] : [0, -0.2], maoE: [0, -pulo * 170 - (id === "k4" ? 60 : 0)], maoD: [0, -pulo * 170 - (id === "k1" ? 90 * Math.abs(sn(t * 5)) : 0)], rot: sn(t * 1.1) * 1.5, sq: -pulo * 0.05 });
    s += camera(meio, { sc: pulso(t), oy: 1100 });
    s += t >= em("k4") ? faixa("Sua vez", t, em("k4"), { cor: "#fff", tinta: TINTA }) : t >= em("k2") ? faixa("A verdade", t, em("k2"), { cor: AM, tinta: TINTA }) : faixa("Quem é o melhor?", t, 0.15, { cor: AM, tinta: TINTA });
    s += efeitos(t, { cor: AM, cy: 800 }) + legenda(t, { cores: { kai: AM, lara: LAR, blu: AZC } });
    s += `<div style="position:absolute;left:0;top:0;height:10px;width:${(t / D.dur) * 1080}px;background:linear-gradient(90deg,${LAR},${AZ})"></div>`;
    return s;
  };
})();
