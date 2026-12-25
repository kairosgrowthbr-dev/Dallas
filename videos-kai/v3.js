// Vídeo 3: "As duas pizzarias". Modelo: mistério com resposta no meio. Cor: verde.
(() => {
  const COR = "#22c7a0", CK = ["#ffe0ad", "#ff9a2e", "#b4520a"], VERDE = "#22c55e", RUIM = "#ff5a4d", AMAR = "#fbbf24";
  const CARD = "linear-gradient(160deg,#143534,#0a1b1d)", BRD = "1.5px solid rgba(255,255,255,.14)", TINTA = "#062019";
  const dentro = (t, a, b) => t >= a && t < b;
  const pizza = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#c9772c"/><circle cx="50" cy="50" r="38" fill="#f6c453"/>${[[36, 34], [62, 30], [68, 58], [44, 66], [50, 46], [30, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#d8402f"/>`).join("")}<path d="M50 12V88M12 50H88M23 23L77 77M77 23L23 77" stroke="#c9772c" stroke-width="2.5" opacity=".7"/></svg>`;
  const estrelas = (n, s = 30, c = AMAR) => Array.from({ length: 5 }, (_, i) => ic.estrela(i < n ? c : "rgba(255,255,255,.2)", s)).join("");

  /** Uma loja na rua. luz 0 a 1 acende a vitrine e a placa. */
  function loja({ x, y, nome, cor, luz = 1, s = 1, placa = "" }) {
    const vit = `rgba(255,214,120,${0.12 + 0.88 * luz})`;
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:440px;height:560px;transform-origin:220px 560px;transform:scale(${s})">
      <div style="position:absolute;left:20px;right:20px;top:70px;bottom:0;border-radius:26px 26px 0 0;background:linear-gradient(#2c3f48,#18242b)"></div>
      <div style="position:absolute;left:54px;right:54px;top:0;height:96px;border-radius:22px;background:#0b1518;border:5px solid ${cor};display:flex;align-items:center;justify-content:center;font:800 46px 'Nunito';color:#fff;box-shadow:0 0 ${50 * luz}px ${cor};opacity:${0.4 + 0.6 * luz}">${nome}</div>
      <div style="position:absolute;left:0;right:0;top:124px;height:88px;border-radius:14px 14px 34px 34px;background:repeating-linear-gradient(90deg,${cor} 0 44px,#f4f6f8 44px 88px);filter:brightness(${0.45 + 0.55 * luz})"></div>
      <div style="position:absolute;left:50px;top:250px;width:210px;height:210px;border-radius:18px;background:${vit};box-shadow:0 0 ${90 * luz}px rgba(255,214,120,${0.7 * luz}),inset 0 0 0 10px #0b1518;display:flex;align-items:center;justify-content:center;opacity:.98"><div style="opacity:${0.25 + 0.75 * luz}">${pizza(120)}</div></div>
      <div style="position:absolute;left:290px;top:250px;width:112px;height:310px;border-radius:16px 16px 0 0;background:${luz > 0.5 ? "#6b3f1f" : "#2a2420"};box-shadow:inset 0 0 0 8px #0b1518"><div style="position:absolute;right:16px;top:150px;width:14px;height:14px;border-radius:50%;background:${AMAR}"></div>${placa}</div>
    </div>`;
  }
  function rua(t) {
    const a = em("h1"), b = em("h2"), vira = pal("h2", 4), igual = pal("h1", 5);
    const lA = t < b ? 1 : 1, lB = t < vira ? 1 : lerp(1, 0.12, eio(A(t, vira, 0.5)));
    let s = `<div style="position:absolute;left:-40px;right:-40px;top:1318px;height:96px;background:linear-gradient(#3b4a52,#2a363d);box-shadow:inset 0 8px 0 rgba(255,255,255,.14)"></div><div style="position:absolute;left:-40px;right:-40px;top:1414px;height:700px;background:linear-gradient(#141c21,#0a1013)"></div>`;
    for (let i = 0; i < 6; i++) s += `<div style="position:absolute;left:${((i * 240 - t * 60) % 1440 + 1440) % 1440 - 180}px;top:1500px;width:130px;height:14px;border-radius:7px;background:rgba(255,255,255,.2)"></div>`;
    const fechado = t >= vira ? `<div style="position:absolute;left:-12px;top:70px;width:136px;padding:10px 0;border-radius:10px;background:${RUIM};color:#fff;font:800 28px Figtree;text-align:center;transform:rotate(${-8 + sn(t * 3) * 3}deg) scale(${entra(t, vira, 0.35)})">Fechado</div>` : "";
    s += loja({ x: 70, y: 758, nome: "Pizzaria A", cor: "#22c7a0", luz: lA, s: entra(t, a, 0.45) }) + loja({ x: 570, y: 758, nome: "Pizzaria B", cor: "#f0a23a", luz: lB, s: entra(t, a + 0.22, 0.45), placa: fechado });
    if (dentro(t, igual - 0.1, b + 0.1)) { const k = entra(t, igual - 0.05, 0.4) * some(t, b - 0.1, 0.15); s += `<div style="position:absolute;left:215px;top:560px;transform:scale(${k}) rotate(${t * 40}deg)">${pizza(150)}</div><div style="position:absolute;left:715px;top:560px;transform:scale(${k}) rotate(${t * 40}deg)">${pizza(150)}</div>` + tx("=", { x: 540, y: 632, size: 170, sc: entra(t, igual + 0.25, 0.35) * some(t, b - 0.1, 0.15) }); }
    if (t >= b) {
      for (let i = 0; i < 7; i++) { const k = entra(t, pal("h2", 1) + i * 0.1, 0.35); s += `<div style="position:absolute;left:${84 + i * 56}px;top:${1248 - (i % 2) * 8}px;transform:scale(${k}) translateY(${sn(t * 5 + i) * 4}px)">${ic.pessoa(["#fff", "#bfeee2", "#ffe0ad"][i % 3], 92)}</div>`; }
      s += cx({ x: 290, y: 650, w: 300, h: 100, r: 50, bg: VERDE, sh: SOMBRA, sc: entra(t, pal("h2", 1), 0.4), rot: -4, html: tx("Lotada", { x: 150, y: 48, size: 52, w: 300 }) });
      if (t >= vira) s += cx({ x: 790, y: 650, w: 340, h: 100, r: 50, bg: "#1c2a31", brd: BRD, sh: SOMBRA, sc: entra(t, vira + 0.1, 0.4), rot: 4, html: tx("Fecha cedo", { x: 170, y: 48, size: 48, w: 340, cor: RUIM }) });
    }
    return s;
  }
  function riscos(t) {
    const itens = [["o preço", pal("h3", 4)], ["o sabor", pal("h3", 7)], ["anúncio", pal("h3", 9)]]; const fim = em("q");
    let s = `<div style="position:absolute;inset:0;background:rgba(4,14,14,${0.78 * cl(A(t, em("h3"), 0.25)) * some(t, fim, 0.2)})"></div>`;
    itens.forEach(([nome, q], i) => { const k = entra(t, q - 0.28, 0.35) * some(t, fim - 0.05, 0.18), r = eo(A(t, q - 0.02, 0.25)); s += cx({ x: 540, y: 760 + i * 190, w: 700, h: 150, r: 75, bg: CARD, brd: BRD, sh: SOMBRA, sc: k, rot: (i - 1) * -2.5, html: tx(nome, { x: 310, y: 72, size: 84, w: 520, cor: r > 0.5 ? "rgba(255,255,255,.45)" : "#fff" }) + `<div style="position:absolute;left:70px;top:72px;height:12px;border-radius:6px;background:${RUIM};width:${r * 480}px"></div><div style="position:absolute;right:28px;top:28px;transform:scale(${r})">${ic.xis(RUIM, 94)}</div>` }); });
    return s;
  }
  function busca(t) {
    const a = em("r1"), b = em("r2"), ini = pal("r1", 4), fimD = pal("r1", 10), n = Math.round(cl((t - ini) / (fimD - ini)) * 18), txt = "pizza perto de mim".slice(0, n), pronto = t >= fimD - 0.05;
    const pinos = [[70, 200, "#f0a23a", 0.5], [250, 170, "#8aa0ad", 0.62], [300, 300, "#8aa0ad", 0.74], [150, 262, COR, 0.86]].map(([x, y, c, q], i) => { const k = entra(t, ini + (fimD - ini) * q, 0.35); return `<div style="position:absolute;left:${x}px;top:${y - (1 - k) * 40}px;transform-origin:50% 100%;transform:scale(${k * (i === 3 ? 1.5 + 0.12 * sn(t * 6) : 0.9)});opacity:${cl(k * 2)}">${ic.alfinete(c, 40)}</div>`; }).join("");
    const linhas = [[1, "Pizzaria A", "4,8", 5], [2, "Pizzaria C", "4,4", 4], [3, "Pizzaria D", "4,1", 4], [7, "Pizzaria B", "3,2", 3]].map(([pos, nome, nota, est], i) => { const k = entra(t, fimD - 0.25 + i * 0.09, 0.3), d = i === 0; return `<div style="height:74px;margin:0 14px ${i === 2 ? 30 : 10}px;border-radius:18px;background:${d ? COR : "#fff"};box-shadow:${d ? `0 0 34px ${COR}` : "0 3px 10px rgba(0,0,0,.1)"};display:flex;align-items:center;padding:0 14px;gap:12px;transform:scale(${k * (d ? 1.04 : 1)});opacity:${i === 3 ? 0.6 : 1}"><div style="width:44px;height:44px;border-radius:50%;background:${d ? "#fff" : "#e6ebef"};font:800 24px Figtree;color:#12242b;display:flex;align-items:center;justify-content:center">${pos}</div><div style="flex:1;font:800 25px Figtree;color:${d ? TINTA : "#12242b"}">${nome}</div><div style="font:800 24px Figtree;color:${d ? TINTA : "#5b6b76"}">${nota}</div>${ic.estrela(d ? "#fff" : AMAR, 26)}</div>${i === 2 ? "" : ""}`; }).join("");
    const tela = `<div style="position:absolute;inset:0;background:#eef2f4"></div>
      <div style="position:absolute;left:14px;right:14px;top:66px;height:62px;border-radius:31px;background:#fff;box-shadow:0 5px 16px rgba(0,0,0,.16);display:flex;align-items:center;padding:0 18px;gap:10px;font:700 26px Figtree;color:#12242b">${ic.lupa("#5b6b76", 30)}<span>${txt}<span style="color:${COR};opacity:${sn(t * 10) > 0 ? 1 : 0}">|</span></span></div>
      <div style="position:absolute;left:14px;right:14px;top:144px;height:240px;border-radius:22px;background:#cfe8d6;overflow:hidden"><div style="position:absolute;left:-20px;top:96px;width:420px;height:20px;background:#fff;transform:rotate(-8deg)"></div><div style="position:absolute;left:170px;top:-20px;width:20px;height:300px;background:#fff;transform:rotate(14deg)"></div><div style="position:absolute;left:-20px;top:190px;width:420px;height:14px;background:#fff;transform:rotate(5deg)"></div><div style="position:absolute;left:230px;top:20px;width:90px;height:60px;border-radius:12px;background:#b6dcc4"></div></div>${pinos}
      <div style="position:absolute;left:0;right:0;top:400px">${linhas}</div>`;
    return celular({ x: 540, y: 1010, s: 1.2 * (0.7 + 0.3 * entra(t, a, 0.4)) * (pronto ? 1 + 0.02 * sn(A(t, fimD, 0.3) * PI) : 1), rot: sn(t * 1.2) * 1.2, op: cl(entra(t, a, 0.3) * 2) * some(t, b - 0.12, 0.15), tela });
  }
  function ficha(t, t0, t1, { nome, nota, est, cor, sub, linhas, boa }) {
    const entraX = (1 - eo(A(t, t0, 0.35))) * (boa ? -1 : 1) * 1100, saiX = eio(A(t, t1 - 0.25, 0.25)) * (boa ? -1100 : 0);
    const corpo = linhas.map(([q, icone, titulo, det], i) => { const k = entra(t, q - 0.08, 0.38), c = boa ? VERDE : RUIM; return `<div style="position:absolute;left:44px;top:${248 + i * 172}px;width:832px;height:150px;border-radius:36px;background:rgba(255,255,255,${boa ? 0.07 : 0.04});border:${BRD};display:flex;align-items:center;padding:0 26px;gap:24px;transform:scale(${k});transform-origin:0 50%"><div style="width:96px;height:96px;border-radius:50%;background:${boa ? cor : "#3a444b"};display:flex;align-items:center;justify-content:center">${icone}</div><div style="flex:1"><div style="font:800 46px/1.05 'Nunito';color:${boa ? "#fff" : "rgba(255,255,255,.7)"}">${titulo}</div><div style="font:700 30px Figtree;color:${boa ? cor : "rgba(255,255,255,.45)"};margin-top:8px">${det}</div></div><div style="transform:scale(${entra(t, q + 0.12, 0.3)})">${boa ? ic.certo(c, 84) : ic.xis(c, 84)}</div></div>`; }).join("");
    const teia = boa ? "" : `<svg style="position:absolute;right:0;top:0;opacity:.5" width="230" height="230" viewBox="0 0 230 230"><g stroke="#cfd8dc" stroke-width="3" fill="none"><path d="M230 0L0 60M230 0L60 150M230 0L140 215M230 0L205 230"/><path d="M170 16Q150 56 186 62M110 32Q96 96 152 104M52 46Q40 138 118 150Q150 170 164 204"/></g></svg>`;
    return `<div style="position:absolute;left:${80 + entraX + saiX}px;top:480px;width:920px;height:790px;border-radius:56px;background:${boa ? CARD : "linear-gradient(160deg,#262d31,#14181b)"};border:${BRD};box-shadow:${SOMBRA}${boa ? `,0 0 110px -30px ${cor}` : ""};overflow:hidden;filter:${boa ? "none" : "saturate(.55)"}">
      <div style="position:absolute;left:44px;top:44px;width:150px;height:150px;border-radius:40px;background:${boa ? "#0b1518" : "#1b2125"};display:flex;align-items:center;justify-content:center;opacity:${boa ? 1 : 0.55}">${pizza(112)}</div>
      <div style="position:absolute;left:226px;top:46px;font:800 68px/1 'Nunito';color:#fff">${nome}</div>
      <div style="position:absolute;left:226px;top:128px;display:flex;align-items:center;gap:10px;font:800 40px Figtree;color:#fff"><span>${nota}</span>${estrelas(est, 38)}</div>
      <div style="position:absolute;left:226px;top:180px;font:700 28px Figtree;color:rgba(255,255,255,.55)">${sub}</div>${teia}${corpo}</div>`;
  }
  function regra(t) {
    const a = em("v"), b = em("c1"), k = eio(cl((t - pal("v", 0) - 0.15) / (pal("v", 5) - pal("v", 0)))), p = 3 - 3 * k, lota = pal("v", 6);
    const linha = (nome, pos, d) => `<div style="position:absolute;left:44px;top:${118 + pos * 104}px;width:832px;height:90px;border-radius:45px;background:${d ? COR : "rgba(255,255,255,.07)"};box-shadow:${d ? `0 0 50px ${COR}` : "none"};display:flex;align-items:center;padding:0 22px;gap:18px;z-index:${d ? 2 : 1}"><div style="width:58px;height:58px;border-radius:50%;background:${d ? "#fff" : "rgba(255,255,255,.14)"};font:800 32px Figtree;color:${d ? TINTA : "#fff"};display:flex;align-items:center;justify-content:center">${Math.round(pos) + 1}</div><div style="flex:1;font:800 44px 'Nunito';color:${d ? TINTA : "rgba(255,255,255,.7)"}">${nome}</div>${d ? `<div style="font:800 30px Figtree;color:${TINTA}">perfil cuidado</div>` : ""}</div>`;
    let rank = linha("Pizzaria A", p, true); ["Pizzaria C", "Pizzaria D", "Pizzaria E"].forEach((n, i) => (rank += linha(n, i + cl(i + 1 - p), false)));
    const kk = entra(t, a, 0.4) * some(t, b - 0.15, 0.15), n = Math.round(lerp(18, 146, eo(A(t, lota + 0.2, 1.6))));
    let gente = ""; for (let i = 0; i < 12; i++) gente += `<div style="transform:scale(${entra(t, lota + 0.25 + i * 0.1, 0.3)})">${ic.pessoa(i % 3 ? "#fff" : "#ffe0ad", 58)}</div>`;
    return cx({ x: 540, y: 760, w: 920, h: 560, r: 56, bg: CARD, brd: BRD, sh: SOMBRA, sc: 0.6 + 0.4 * kk, op: cl(kk * 1.6), html: `<div style="position:relative;width:920px;height:560px">${tx("quem aparece primeiro na busca", { x: 460, y: 64, size: 36, f: "F", peso: 700, cor: "rgba(255,255,255,.62)", w: 860 })}${rank}</div>` }) +
      cx({ x: 540, y: 1230, w: 920, h: 300, r: 56, bg: CARD, brd: BRD, sh: SOMBRA, sc: entra(t, lota - 0.1, 0.4) * some(t, b - 0.15, 0.15), html: `<div style="position:relative;width:920px;height:300px">${tx("clientes esta noite", { x: 250, y: 66, size: 34, f: "F", peso: 700, cor: "rgba(255,255,255,.62)", w: 420 })}${tx(String(n), { x: 250, y: 178, size: 170, cor: COR, w: 420 })}<div style="position:absolute;left:480px;top:56px;width:400px;display:flex;flex-wrap:wrap;gap:8px 8px">${gente}</div></div>` });
  }
  function manda(t) {
    const a = em("c1"), b = em("c2"), vai = pal("c1", 11), voo = eio(A(t, vai, 0.85)), chegou = t >= vai + 0.85;
    const px = lerp(430, 800, voo), py = lerp(1000, 760, voo) - sn(voo * PI) * 220;
    const tela = `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#134a44,#0a1b1d)"></div><div style="position:absolute;left:100px;top:230px">${pizza(160)}</div><div style="position:absolute;left:30px;right:30px;top:430px;text-align:center;font:800 36px/1.1 'Nunito';color:#fff">As duas pizzarias</div><div style="position:absolute;left:60px;right:60px;top:560px;height:84px;border-radius:42px;background:${COR};display:flex;align-items:center;justify-content:center;gap:14px;font:800 32px Figtree;color:${TINTA};transform:scale(${1 + 0.07 * sn(cl((t - vai + 0.2) / 0.4) * PI)})">${ic.aviao(TINTA, 36)}Enviar</div>`;
    const kk = some(t, b - 0.15, 0.15);
    return celular({ x: 320, y: 960, s: 0.9 * (0.7 + 0.3 * entra(t, a, 0.4)) * kk, rot: -5 + sn(t * 1.3) * 1.2, op: cl(entra(t, a, 0.3) * 2) * kk, tela }) +
      cx({ x: 800, y: 760, w: 300, h: 300, r: 150, bg: chegou ? VERDE : "#26343b", brd: BRD, sh: chegou ? `0 0 90px ${VERDE}` : SOMBRA, sc: entra(t, pal("c1", 2) - 0.1, 0.4) * kk * (1 + 0.1 * sn(cl((t - vai - 0.85) / 0.4) * PI)), html: `<div style="height:300px;display:flex;align-items:center;justify-content:center">${chegou ? ic.certo("#fff", 150).replace('fill="#fff"', 'fill="none"') : ic.pessoa("#fff", 170)}</div>` }) +
      tx(chegou ? "recebeu" : "dono de loja", { x: 800, y: 960, size: 44, f: "F", peso: 700, cor: chegou ? VERDE : "rgba(255,255,255,.75)", w: 420, sc: entra(t, pal("c1", 2), 0.35) * kk }) +
      cx({ x: 800, y: 1080, w: 400, h: 92, r: 46, bg: "#1c2a31", brd: BRD, sc: entra(t, pal("c1", 6) - 0.1, 0.35) * some(t, vai + 0.8, 0.15), rot: 3, html: tx("perfil: nunca abriu", { x: 200, y: 44, size: 34, f: "F", peso: 700, cor: RUIM, w: 400 }) }) +
      (t >= vai && !chegou ? `<div style="position:absolute;left:${px - 55}px;top:${py - 55}px;transform:rotate(${-20 - voo * 30}deg) scale(${1 + sn(voo * PI) * 0.5})">${ic.aviao(COR, 110)}</div>` : "");
  }
  function conta(t) {
    const a = em("c2"), q = pal("c2", 4), vez = Math.floor((t - q) / 0.55) % 2;
    let s = cx({ x: 540, y: 600, w: 880, h: 140, r: 70, bg: "#fff", sh: SOMBRA, sc: entra(t, a, 0.4), html: `<div style="display:flex;align-items:center;height:100%;padding:0 30px;gap:22px"><div style="width:86px;height:86px;border-radius:50%;background:${COR};display:flex;align-items:center;justify-content:center">${ic.balao("#fff", 50)}</div><div style="font:800 52px 'Nunito';color:#12242b;flex:1">Me conta aqui…</div></div>` });
    [["Já olhei", VERDE, "#fff"], ["Ainda não", "#fff", "#12242b"]].forEach(([nome, bg, tinta], i) => { const on = t >= q && vez === i; s += cx({ x: 300 + i * 480, y: 830, w: 430, h: 170, r: 50, bg, sh: on ? `0 0 70px ${i ? "#fff" : VERDE}` : SOMBRA, sc: entra(t, q - 0.1 + i * 0.14, 0.4) * (on ? 1.07 : 1), rot: i ? 3 : -3, html: tx(nome, { x: 215, y: 82, size: 68, w: 430, cor: tinta }) }); });
    return s;
  }

  window.cena = (t) => {
    const f = falando(t), id = f ? f.id : "";
    let s = fundo(t, { a: "#08201f", b: "#0f3d3a", c: "#040b0c", luz: COR }), meio = "";
    if (t < em("q") + 0.1) meio += `<div style="opacity:${some(t, em("q") - 0.1, 0.2)}">${rua(t)}</div>`;
    if (dentro(t, em("h3"), em("q") + 0.2)) meio += riscos(t);
    if (dentro(t, em("q"), em("r1") + 0.15)) meio += tx("?", { x: 540, y: 800, size: 520, cor: COR, sc: entra(t, em("q") + 0.05, 0.45) * some(t, em("r1") - 0.05, 0.15), rot: sn(t * 5) * 7, css: `text-shadow:0 0 90px ${COR}` });
    if (dentro(t, em("r1"), em("r2") + 0.1)) meio += busca(t);
    if (dentro(t, em("r2") - 0.05, em("r3") + 0.3)) meio += ficha(t, em("r2"), em("r3") + 0.25, { nome: "Pizzaria A", nota: "4,8", est: 5, cor: COR, sub: "perfil atualizado ontem", boa: true, linhas: [[pal("r2", 2), ic.balao("#fff", 54), "Responde toda avaliação", "respondida em 2 horas"], [pal("r2", 5), ic.estrela("#fff", 56), "Foto nova toda semana", "última foto: ontem"], [pal("r2", 11), ic.certo("#fff", 60).replace(/fill="#fff"/, 'fill="none"'), "Horário certo", "aberto agora"]] });
    if (dentro(t, em("r3"), em("v") + 0.1)) meio += `<div style="opacity:${some(t, em("v") - 0.15, 0.15)}">${ficha(t, em("r3") + 0.05, 99, { nome: "Pizzaria B", nota: "3,2", est: 3, cor: RUIM, sub: "perfil criado em 2019", boa: false, linhas: [[pal("r3", 4), ic.pessoa("#9aa7ae", 56), "Criou o perfil em 2019", "e parou aí"], [pal("r3", 9), ic.estrela("#9aa7ae", 56), "Última foto: 2019", "37 avaliações sem resposta"], [pal("r3", 11), ic.lupa("#9aa7ae", 56), "Nunca mais abriu", "horário: não informado"]] })}</div>`;
    if (dentro(t, em("v"), em("c1") + 0.1)) meio += regra(t);
    if (dentro(t, em("c1"), em("c2") + 0.1)) meio += manda(t);
    if (t >= em("c2")) meio += conta(t);
    // O Kai fica no canto e vem para o meio na pergunta e no final.
    const kq = eio(A(t, em("q") - 0.15, 0.3)) * (1 - eio(A(t, em("r1") - 0.12, 0.3))), kc = eio(A(t, em("c2") - 0.15, 0.35)), k = Math.max(kq, kc);
    const emo = id === "h2" ? (t < pal("h2", 4) ? "feliz" : "triste") : id === "h3" ? "pensa" : id === "q" ? "pensa" : id === "r1" ? (t < pal("r1", 10) ? "normal" : "surpreso") : id === "r2" ? "feliz" : id === "r3" ? (t < pal("r3", 10) ? "triste" : "sono") : id === "v" ? "feliz" : id === "c2" || !f ? "feliz" : "normal";
    const acena = t >= em("c2") ? sn(t * 9) * 26 : 0, sobe = Math.max(...D.falas.map((x) => { const d = t - x.t0; return d >= 0 && d < 0.8 ? sn((d / 0.8) * PI) : 0; }));
    const kg = eio(A(t, em("r1"), 0.4)); meio += kai({ x: lerp(lerp(880, 790, kg), 540, k), y: lerp(1850, kc ? 1800 : 1720, k), s: lerp(lerp(0.6, 0.86, kg), 1.12, k), t, cor: CK, emo, boca: boca("kai", t), olhar: k > 0.5 ? [0, -0.2] : [-0.75, -0.55], maoE: [0, k > 0.5 ? 0 : -sobe * 110], maoD: [acena, t >= em("c2") ? -150 : 0], rot: sn(t * 1.1) * 1.5 });
    meio += nome("Kai", t, 0.45, 2.6, { x: 880, y: 1560, cor: "#fff", tinta: "#12242b" });
    s += camera(meio, { sc: pulso(t) * (1 + Math.min(t, 8) * 0.004 * (t < em("q") ? 1 : 0)), oy: 1050 });
    const fx = [["O mistério", "h1", "q"], ["A resposta", "r1", "r2"], ["Pizzaria A", "r2", "r3"], ["Pizzaria B", "r3", "v"], ["A regra", "v", "c1"], ["Sua vez", "c1", null]].find(([, a, b]) => t >= em(a) && (!b || t < em(b)));
    if (fx) s += faixa(fx[0], t, em(fx[1]), { cor: fx[0] === "Pizzaria B" ? "#f0a23a" : fx[0] === "Sua vez" ? "#fff" : COR, tinta: fx[0] === "Sua vez" ? "#12242b" : TINTA });
    s += efeitos(t, { cor: COR }) + legenda(t, { cor: COR });
    s += `<div style="position:absolute;left:0;top:0;height:10px;width:${(t / D.dur) * 1080}px;background:${COR}"></div>`;
    return s;
  };
})();
