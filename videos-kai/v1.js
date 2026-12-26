// Vídeo 1: "Os 3 primeiros segundos". Modelo: passo a passo com apresentador. Cor: vermelho.
(() => {
  const COR = "#ff5a4d", CK = ["#ffe0ad", "#ff9a2e", "#b4520a"], VERDE = "#22c55e", CARD = "linear-gradient(160deg,#2a1622,#170c14)";
  const BRD = "1.5px solid rgba(255,255,255,.12)";
  const dentro = (t, a, b) => t >= a && t < b;
  /** O cartão do meio: entra com pulo em t0 e sai em t1. */
  const painel = (t, t0, t1, html, h = 640, y = 850) => { const k = entra(t, t0, 0.45) * some(t, t1 - 0.2, 0.2); return cx({ x: 540, y, w: 920, h, r: 54, bg: CARD, brd: BRD, sh: SOMBRA, sc: 0.6 + 0.4 * k, op: cl(k * 1.5) * some(t, t1 - 0.2, 0.2), html: `<div style="position:relative;width:100%;height:100%">${html}</div>` }); };
  const rot = (s, x, y, o = {}) => tx(s, { x, y, size: 34, f: "F", peso: 700, cor: "rgba(255,255,255,.62)", w: 800, ...o });

  function grafico(t) {
    const a = em("g1"), b = em("g2"), p = eio(A(t, a + 0.25, 1.5));
    const pts = [[0, 40], [200, 46], [236, 60], [262, 250], [330, 318], [520, 334], [800, 340]];
    const caminho = "M" + pts.map((q) => q.join(" ")).join(" L");
    const ate = p * 1290, cai = A(t, pal("g1", 2), 0.9), n = Math.round(lerp(100, 23, eio(cai)));
    const l3 = entra(t, pal("g1", 4) - 0.05, 0.35);
    return painel(t, a - 1, b + 0.05, rot("Quem ainda está assistindo", 460, 66) +
      tx(n + "%", { x: 730, y: 150, size: 130, cor: n < 60 ? COR : "#fff", w: 320, al: "right", sc: 1 + 0.12 * sn(cai * PI) }) +
      `<svg style="position:absolute;left:60px;top:200px;overflow:visible" width="800" height="400" viewBox="0 0 800 400"><path d="M0 372H800" stroke="rgba(255,255,255,.2)" stroke-width="3"/>
       <path d="${caminho} L800 372 L0 372Z" fill="${COR}" opacity="${0.16 * p}"/><path d="${caminho}" fill="none" stroke="${COR}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1290" stroke-dashoffset="${1290 - ate}"/>
       <g opacity="${cl(l3)}"><path d="M240 20V372" stroke="#fff" stroke-width="4" stroke-dasharray="10 12"/><g transform="translate(240 ${10}) scale(${l3})"><rect x="-58" y="-36" width="116" height="64" rx="32" fill="#fff"/><text x="0" y="8" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="40" fill="#170c14">3s</text></g></g></svg>`, 660);
  }
  function tresErros(t) {
    const a = em("g2"), b = em("e1a"), vira = pal("g2", 8);
    let s = "";
    for (let i = 0; i < 3; i++) {
      const k = entra(t, pal("g2", 4) + i * 0.16, 0.4), v = A(t, vira + i * 0.12, 0.3), gira = sn(v * PI);
      s += `<div style="position:absolute;left:${130 + i * 240}px;top:120px;width:180px;height:180px;transform:scale(${k * (1 - gira * 0.25)}) rotate(${(1 - k) * -30}deg)">${v < 0.5 ? ic.xis(COR, 180) : ic.certo(VERDE, 180)}</div>`;
    }
    return painel(t, a, b + 0.05, s + tx(t < vira ? "3 erros" : "dá pra consertar hoje", { x: 460, y: 410, size: t < vira ? 110 : 76, cor: t < vira ? "#fff" : VERDE, sc: t < vira ? entra(t, pal("g2", 5), 0.3) : entra(t, vira, 0.3), w: 860 }), 520, 830);
  }
  /** A tela de um vídeo: a pessoa mexe, os corações sobem e a barrinha anda, para nenhuma tela ficar parada. */
  const quadroVideo = (extra = "", cor = "linear-gradient(170deg,#5b2a4a,#221026)") => { let c = ""; for (let i = 0; i < 4; i++) { const p = (T * 0.55 + i * 0.27) % 1; c += `<div style="position:absolute;right:${20 + sn(p * 9 + i) * 16}px;bottom:${250 + p * 300}px;opacity:${0.85 * sn(p * PI)};transform:scale(${0.5 + p * 0.6})">${ic.coracao(i % 2 ? "#ff5a7a" : "#fff", 40)}</div>`; }
    return `<div style="position:absolute;inset:0;background:${cor}"></div><div style="position:absolute;left:-80px;top:${120 + sn(T * 0.8) * 40}px;width:520px;height:520px;border-radius:50%;background:rgba(255,255,255,.07);filter:blur(40px)"></div><div style="position:absolute;left:105px;top:${250 + sn(T * 3.1) * 8}px;opacity:.55;transform:rotate(${sn(T * 2.2) * 4}deg)">${ic.pessoa("#fff", 150)}</div>${c}${extra}<div style="position:absolute;left:0;bottom:0;height:7px;width:${((T * 0.21) % 1) * 360}px;background:#fff;opacity:.85"></div>`; };
  const coluna = (op = 1) => `<div style="position:absolute;right:14px;bottom:150px;display:flex;flex-direction:column;gap:22px;opacity:${op}">${ic.coracao("#fff", 44)}${ic.balao("#fff", 44)}${ic.aviao("#fff", 44)}</div><div style="position:absolute;left:18px;bottom:44px;width:250px;opacity:${op}"><div style="height:16px;border-radius:8px;background:#fff;width:150px;margin-bottom:12px"></div><div style="height:12px;border-radius:6px;background:rgba(255,255,255,.7);margin-bottom:8px"></div><div style="height:12px;border-radius:6px;background:rgba(255,255,255,.7);width:190px"></div></div>`;
  const balaoFala = (txt, k, cor, tinta, y = 120, risco = 0) => k <= 0 ? "" : `<div style="position:absolute;left:30px;top:${y}px;width:300px;padding:18px 20px;border-radius:26px 26px 26px 6px;background:${cor};color:${tinta};font:800 34px/1.12 'Nunito';transform-origin:20px 100%;transform:scale(${k});box-shadow:0 14px 30px -10px rgba(0,0,0,.6)">${txt}${risco ? `<div style="position:absolute;left:14px;top:50%;height:7px;border-radius:4px;background:${COR};width:${risco * 272}px"></div>` : ""}</div>`;

  function erro1(t) {
    const a = em("e1a"), b = em("e2a"), troca = pal("e1b", 4);
    const sai = A(t, pal("e1b", 0), 1.2), volta_ = A(t, troca + 0.15, 1.1);
    const n = Math.round(t < troca ? lerp(1000, 94, eio(sai)) : lerp(94, 1870, eo(volta_)));
    const k1 = entra(t, pal("e1a", 4) - 0.05, 0.35) * some(t, troca, 0.2), k2 = entra(t, troca + 0.05, 0.4);
    const tela = quadroVideo(balaoFala("Oi, gente!<br>Tudo bem?", k1, "#fff", "#170c14", 110, A(t, pal("e1b", 0), 0.35)) + balaoFala("Como dobrar seus pedidos esta semana", k2, VERDE, "#04240f", 96) + coluna(0.9));
    return celular({ x: 380, y: 860, s: 0.82 * (0.7 + 0.3 * entra(t, a, 0.4)) * some(t, b - 0.2), rot: -4 + sn(t * 1.4) * 1.2, op: cl(entra(t, a, 0.3) * 2) * some(t, b - 0.2), tela }) +
      cx({ x: 800, y: 700, w: 330, h: 230, r: 44, bg: CARD, brd: BRD, sh: SOMBRA, sc: entra(t, a + 0.25, 0.4) * some(t, b - 0.2), rot: 3, html: rot("assistindo agora", 165, 52, { w: 330, size: 30 }) + tx(n.toLocaleString("pt-BR"), { x: 165, y: 142, size: 96, w: 330, cor: t < troca ? COR : VERDE }) }) +
      cx({ x: 800, y: 950, w: 150, h: 150, r: 75, sc: t < troca ? entra(t, pal("e1b", 0), 0.35) * some(t, troca, 0.15) : entra(t, troca + 0.1, 0.4) * some(t, b - 0.2), html: t < troca ? ic.xis(COR, 150) : ic.certo(VERDE, 150) });
  }
  function erro2(t) {
    const a = em("e2a"), b = em("e3a"), vira = em("e2b");
    let s = "";
    if (t < vira + 0.3) {
      const seg = Math.min(11, Math.floor(A(t, a + 0.3, 1.1) * 11));
      const tela = quadroVideo(`<div style="position:absolute;inset:0;background:rgba(20,20,28,.55)"></div><div style="position:absolute;left:130px;top:300px;display:flex;gap:26px"><div style="width:36px;height:120px;border-radius:12px;background:#fff"></div><div style="width:36px;height:120px;border-radius:12px;background:#fff"></div></div><div style="position:absolute;left:0;right:0;top:470px;text-align:center;font:800 52px 'Nunito';color:#fff">parada há ${seg}s</div>` + coluna(0.5), "linear-gradient(170deg,#4b4b58,#23232c)");
      s += celular({ x: 540, y: 860, s: 0.82 * (0.7 + 0.3 * entra(t, a, 0.4)) * some(t, vira + 0.05), op: some(t, vira + 0.05), tela });
    }
    if (t >= vira) {
      const itens = [[pal("e2b", 9), "um número", `<div style="font:800 120px 'Nunito';color:#fff">${Math.round(lerp(0, 37, eo(A(t, pal("e2b", 9), 0.6))))}%</div>`, "#ff5a4d"], [pal("e2b", 11), "um zoom", `<div style="transform:scale(${1 + 0.5 * eo(A(t, pal("e2b", 11), 0.7))})">${ic.lupa("#fff", 120)}</div>`, "#7c5cff"], [pal("e2b", 13), "uma cena nova", ic.play("#fff", 120), "#22c7a0"]];
      itens.forEach(([q, nome, h, c], i) => { const k = entra(t, q - 0.05, 0.4); s += cx({ x: 190 + i * 350, y: 900, w: 310, h: 400, r: 44, bg: `linear-gradient(160deg,${c},#170c14 140%)`, brd: BRD, sh: SOMBRA, sc: k * some(t, b - 0.2), rot: (i - 1) * 4 * (2 - k), html: `<div style="height:300px;display:flex;align-items:center;justify-content:center">${h}</div>` + rot(nome, 155, 340, { w: 310, cor: "#fff", size: 36 }) }); });
      const bat = Math.max(0, Math.floor((t - vira - 0.3) / 0.5)), kt = entra(t, vira + 0.05, 0.4) * some(t, pal("e2b", 9) - 0.25, 0.2), ps = sn(cl(((t - vira - 0.3) / 0.5) % 1) * PI);
      const cores = ["#ff5a4d", "#7c5cff", "#22c7a0", "#ff9a2e", "#3b82f6"], icones = [ic.play("#fff", 130), ic.coracao("#fff", 120), ic.lupa("#fff", 120), ic.balao("#fff", 120), ic.estrela("#fff", 130)];
      s += celular({ x: 540, y: 930, s: 0.62 * kt * (1 + 0.05 * (1 - ps)), rot: (bat % 2 ? 3 : -3), op: cl(kt * 2), tela: `<div style="position:absolute;inset:0;background:linear-gradient(160deg,${cores[bat % 5]},#170c14 150%);display:flex;align-items:center;justify-content:center">${icones[bat % 5]}</div>` });
      // régua de segundos: um ponto acende por segundo
      const k = entra(t, vira + 0.1, 0.4) * some(t, b - 0.2);
      let pts = ""; for (let i = 0; i < 9; i++) { const on = t - vira - 0.3 >= i * 0.5; pts += `<div style="width:${on ? 64 : 44}px;height:${on ? 64 : 44}px;border-radius:50%;background:${on ? COR : "rgba(255,255,255,.16)"};box-shadow:${on ? `0 0 34px ${COR}` : "none"};display:flex;align-items:center;justify-content:center;font:800 26px Figtree;color:#fff">${on ? i + 1 : ""}</div>`; }
      s += cx({ x: 540, y: 600, w: 940, h: 110, r: 55, bg: CARD, brd: BRD, sc: k, html: `<div style="height:100%;display:flex;align-items:center;justify-content:space-around;padding:0 20px">${pts}</div>` });
    }
    return s;
  }
  function erro3(t) {
    const a = em("e3a"), b = em("v1"), sobe = pal("e3b", 3), cobre = em("e3b");
    const k = eio(A(t, sobe, 0.6)), y = lerp(610, 130, k);
    const ws = ["uma", "palavra", "por vez"], qual = Math.floor(((t - sobe) / 0.45) % 3);
    const leg = k < 1 ? `<div style="position:absolute;left:${lerp(20, 30, k)}px;top:${y}px;width:${lerp(320, 300, k)}px;padding:12px 14px;border-radius:16px;background:rgba(0,0,0,.55);font:700 ${lerp(22, 30, k)}px/1.15 Figtree;color:#fff">esta é a legenda do vídeo inteira, numa linha comprida e pequena</div>`
      : `<div style="position:absolute;left:0;right:0;top:112px;text-align:center;font:600 46px/1.3 'Inter Tight';color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.8)"><span style="display:inline-block;padding:2px 12px;border-radius:6px;border:2.5px solid ${qual === 1 ? "#ffb4ad" : "transparent"};background:${qual === 1 ? "rgba(255,90,77,.3)" : "transparent"};transform:scale(${1 + 0.05 * sn(cl(((t - sobe) / 0.45) % 1) * PI)})">${ws[qual]}</span></div>`;
    const zona = t >= cobre && k < 0.4 ? `<div style="position:absolute;left:0;right:0;bottom:0;height:260px;background:repeating-linear-gradient(45deg,rgba(255,90,77,.42) 0 16px,rgba(255,90,77,.14) 16px 32px);opacity:${0.6 + 0.4 * sn(t * 12)}"></div>` : "";
    const livre = k >= 1 ? `<div style="position:absolute;left:14px;right:14px;top:92px;height:150px;border-radius:22px;border:5px dashed ${VERDE};opacity:${0.7 + 0.3 * sn(t * 6)}"></div>` : "";
    return celular({ x: 540, y: 860, s: 0.84 * (0.7 + 0.3 * entra(t, a, 0.4)) * some(t, b - 0.2), rot: sn(t * 1.3) * 1.5, op: some(t, b - 0.2), tela: quadroVideo(zona + coluna(1) + leg + livre) }) +
      cx({ x: 870, y: 620, w: 280, h: 96, r: 48, bg: t < sobe + 0.6 ? COR : VERDE, sh: SOMBRA, sc: (t < sobe + 0.6 ? entra(t, cobre + 0.1, 0.35) * some(t, sobe + 0.4, 0.15) : entra(t, sobe + 0.62, 0.35)) * some(t, b - 0.2), rot: 5, html: tx(t < sobe + 0.6 ? "coberta" : "área livre", { x: 140, y: 46, size: 40, w: 280 }) });
  }
  function virada(t) {
    const a = em("v1"), b = em("v2"), c = em("v3"), d = em("c1");
    let s = "";
    if (t < b + 0.2) {
      const k = entra(t, pal("v1", 8) - 0.12, 0.5) * some(t, b);
      let raios = ""; for (let i = 0; i < 16; i++) raios += `<div style="position:absolute;left:536px;top:${840 - 420}px;width:8px;height:420px;border-radius:4px;background:linear-gradient(${COR},transparent);transform-origin:4px 420px;transform:rotate(${i * 22.5 + t * 20}deg) scaleY(${k * (0.75 + 0.25 * sn(t * 5 + i))});opacity:.55"></div>`;
      s += raios + tx("o que mais empurra", { x: 540, y: 700, size: 58, f: "F", peso: 700, cor: "rgba(255,255,255,.8)", sc: entra(t, a + 0.1, 0.35) * some(t, b) }) + tx("o final", { f: "D", x: 540, y: 860, size: 210, sc: k });
    }
    if (dentro(t, b, c + 0.2)) {
      let fones = ""; for (let i = 0; i < 4; i++) { const k = entra(t, pal("v2", 1) + i * 0.13, 0.4); fones += `<div style="position:absolute;left:${70 + i * 200}px;top:86px;width:160px;height:250px;border-radius:26px;background:linear-gradient(160deg,${["#ff5a4d", "#7c5cff", "#22c7a0", "#ff9a2e"][i]},#170c14 150%);border:4px solid rgba(255,255,255,.22);transform:scale(${k}) rotate(${(i - 1.5) * 3}deg);display:flex;align-items:center;justify-content:center">${ic.play("#fff", 64)}</div>`; }
      const kb = A(t, pal("v2", 6), 0.4), pc = eo(A(t, pal("v2", 9), 1.1)), n = Math.round(pc * 82);
      const barra = (nome, y, w, c, v) => `<div style="position:absolute;left:70px;top:${y}px;width:780px;opacity:${kb}"><div style="font:700 32px Figtree;color:rgba(255,255,255,.7);margin-bottom:10px;display:flex;justify-content:space-between"><span>${nome}</span><span style="color:#fff">${v}</span></div><div style="height:38px;border-radius:19px;background:rgba(255,255,255,.1)"><div style="height:38px;border-radius:19px;width:${w}%;background:${c};box-shadow:0 0 30px ${c}"></div></div></div>`;
      s += painel(t, b, c + 0.2, fones + barra("Curtidas", 380, 100 * eo(kb), "rgba(255,255,255,.75)", "100%") + barra("Comentários", 500, n, COR, n + "%"), 660, 850);
    }
    if (dentro(t, c, d + 0.2)) {
      const k = entra(t, c + 0.05, 0.45) * some(t, d);
      s += cx({ x: 540, y: 850, w: 860, h: 170, r: 85, bg: "#fff", sh: SOMBRA, sc: k, html: `<div style="display:flex;align-items:center;height:100%;padding:0 34px;gap:24px"><div style="width:96px;height:96px;border-radius:50%;background:${COR};display:flex;align-items:center;justify-content:center">${ic.balao("#fff", 56)}</div><div style="font:700 50px Figtree;color:#170c14;flex:1">Sua pergunta aqui…</div></div>` }) +
        tx("?", { f: "D", x: 540, y: 620, size: 300, cor: COR, sc: entra(t, pal("v3", 5) - 0.1, 0.45) * some(t, d), rot: sn(t * 4) * 6 });
    }
    return s;
  }
  function chamada(t) {
    const a = em("c1"), b = em("c2"), digita = pal("c1", 9), segue = pal("c2", 2);
    let s = "";
    for (let i = 0; i < 3; i++) { const k = entra(t, pal("c1", 4) + i * 0.14, 0.4), on = t >= digita + 0.35 && i === 1; s += cx({ x: 250 + i * 290, y: 720, w: 240, h: 240, r: 60, bg: on ? COR : CARD, brd: BRD, sh: on ? `0 0 70px ${COR}` : SOMBRA, sc: k * (on ? 1.08 + 0.03 * sn(t * 8) : 1), rot: (i - 1) * 4, html: tx(String(i + 1), { x: 120, y: 118, size: 170, w: 240 }) }); }
    const kc = entra(t, digita - 0.15, 0.4), txt = t >= digita + 0.2 ? "2" : "";
    s += cx({ x: 540, y: 990, w: 860, h: 140, r: 70, bg: "#fff", sh: SOMBRA, sc: kc, html: `<div style="display:flex;align-items:center;height:100%;padding:0 28px;gap:22px"><div style="width:84px;height:84px;border-radius:50%;background:${COR}"></div><div style="font:800 60px 'Nunito';color:#170c14;flex:1">${txt}<span style="opacity:${sn(t * 9) > 0 ? 1 : 0};color:${COR}">|</span></div><div style="font:800 40px Figtree;color:${COR}">Publicar</div></div>` });
    if (t >= b - 0.1) { const k = entra(t, b, 0.4), on = t >= segue; s += cx({ x: 540, y: 530, w: 520, h: 130, r: 65, bg: on ? VERDE : "#fff", sh: SOMBRA, sc: k * (1 + 0.1 * sn(A(t, segue, 0.3) * PI)), html: tx(on ? "Seguindo ✓" : "Seguir", { x: 260, y: 62, size: 62, w: 520, cor: on ? "#fff" : "#170c14" }) }); }
    return s;
  }

  window.cena = (t) => {
    const f = falando(t), id = f ? f.id : "";
    const emo = id === "g1" ? (t < pal("g1", 2) ? "surpreso" : "triste") : /^e\da$/.test(id) ? (t < pal(id, 2) ? "normal" : "sono") : /^e\db$/.test(id) ? (t < pal(id, id === "e1b" ? 4 : 3) ? "pensa" : "feliz") : id === "v1" ? "surpreso" : id === "g2" ? (t < pal("g2", 8) ? "normal" : "feliz") : id === "c1" || id === "c2" || id === "v3" || !f ? "feliz" : "normal";
    const sobe = Math.max(...D.falas.map((x) => { const d = t - x.t0; return d >= 0 && d < 0.9 ? sn((d / 0.9) * PI) : 0; }));
    const pulo = (() => { const d = t - pal("v1", 8) + 0.15; return d > 0 && d < 0.6 ? sn((d / 0.6) * PI) : 0; })();
    const acena = t >= em("c2") ? sn(t * 9) * 26 : 0;
    const olha = f ? [sn(t * 0.9) * 0.15, -0.1] : [0, -0.7];
    let s = fundo(t, { a: "#1b0a13", b: "#42101f", c: "#08040a", luz: COR });
    let meio = "";
    if (t < em("g2") + 0.1) meio += grafico(t);
    if (dentro(t, em("g2"), em("e1a") + 0.1)) meio += tresErros(t);
    if (dentro(t, em("e1a"), em("e2a") + 0.1)) meio += erro1(t);
    if (dentro(t, em("e2a"), em("e3a") + 0.1)) meio += erro2(t);
    if (dentro(t, em("e3a"), em("v1") + 0.1)) meio += erro3(t);
    if (dentro(t, em("v1"), em("c1") + 0.2)) meio += virada(t);
    if (t >= em("c1")) meio += chamada(t);
    meio += kai({ x: 540, y: 1810 - pulo * 90, s: 1.06, t, cor: CK, emo, boca: boca("kai", t), olhar: olha, maoD: [-10 + acena, -sobe * 150 - (t >= em("c2") ? 150 : 0)], maoE: [0, -pulo * 160], sq: -pulo * 0.06, rot: sn(t * 1.1) * 1.5 });
    meio += nome("Claude", t, 0.5, 3.2, { x: 800, y: 1330, cor: "#fff", tinta: "#170c14" });
    s += camera(meio, { sc: pulso(t), oy: 1100 });
    const fx = [["3 erros que matam seu vídeo", "g1", "e1a"], ["Erro 1 de 3", "e1a", "e2a"], ["Erro 2 de 3", "e2a", "e3a"], ["Erro 3 de 3", "e3a", "v1"], ["O mais importante", "v1", "c1"], ["Sua vez", "c1", null]].find(([, a, b]) => t >= em(a) && (!b || t < em(b)));
    if (fx) s += faixa(fx[0], t, em(fx[1]), { cor: fx[0].startsWith("Erro") ? COR : fx[1] === "g1" ? "#ffe14d" : "#fff", tinta: fx[0].startsWith("Erro") ? "#fff" : "#170c14" });
    [["1", "e1a"], ["2", "e2a"], ["3", "e3a"]].forEach(([n, id]) => (s += numerao(n, t, em(id) - 0.04, { cor: COR, rotulo: "ERRO" })));
    s += efeitos(t, { cor: COR }) + legenda(t, { cor: COR });
    s += `<div style="position:absolute;left:0;top:0;height:10px;width:${(t / D.dur) * 1080}px;background:${COR}"></div>`;
    return s;
  };
})();
