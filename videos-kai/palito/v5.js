// v5.js — "Ninguém aplaude o seu começo". As cenas, calculadas a partir do tempo t.
// O mesmo código serve em pé (1080x1920) e deitado (1920x1080): L(v, h) escolhe o valor de cada proporção.
(() => {
  const h = 440, hc = 400, NS = D.ns, DIAS = [1, 2, 7, 30, 90, 180, 365];
  const X0 = L(-208, 0), HX = X0, S0 = X0 + 52, sw = L(130, 182), sh = L(92, 68), X2 = 6006, HK = L(X2, X2 - 400);
  /** Onde o pé pisa no degrau n (n pode ser quebrado, para o quadril). */
  const Px = (n) => S0 + (n - 1) * sw + (sw - 26) / 2, Py = (n) => -n * sh;
  // cortes de cena (no meio do risco de luz)
  const C2 = M("t2", 0.17), C3 = M("t3", 0.17), C6 = M("t6", 0.13), C10 = M("nao", 0.17), C12 = M("t12", 0.17);
  const tW = M("uau"), tS0 = M("sobe0"), tS1 = M("sobe1"), tDx = M("deixa"), tRir = M("rir");
  const pousa = (m) => tS0 + ((m - 1) / (NS - 1)) * (tS1 - tS0);
  const TJ = [M("tent1"), M("tent2"), M("tent3")], PT = L(36, 60);
  const X = {
    mostra: { lean: -2, bE: [-128, -22], bD: [12, 4], pE: [-7, 0], pD: [7, 0] },
    passo: { lean: 7, bE: [28, 30], bD: [-28, 20], pE: [-26, 8], pD: [30, -6] },
    caido: { lean: 72, bE: [6, -4], bD: [-10, 4], pE: [10, -100], pD: [-6, -96], cab: [0.03, -0.05] },
    visor: { lean: 4, bE: [-11, -4], bD: [120, 105], pE: [-7, 0], pD: [7, 0] },
    peito: { lean: -3, bE: [-14, -6], bD: [42, -150], pE: [-9, 0], pD: [9, 0] },
    soco0: { lean: -9, bE: [-30, -40], bD: [-42, 124], pE: [-9, 0], pD: [9, 0] },
    soco1: { lean: 12, bE: [-38, -30], bD: [88, 4], pE: [-9, 0], pD: [9, 0] },
  };
  const vivo = (p, t) => ({ ...p, lean: (p.lean || 0) + sn(t * 2.1) * 1.1, bE: [p.bE[0] + sn(t * 1.7) * 2, p.bE[1]], bD: [p.bD[0] - sn(t * 1.7 + 1) * 2, p.bD[1]] });

  // ---------- a plateia ----------
  const PL1 = L([170, 310, 450], [-770, -600, -430, 430, 600, 770]).map((x, i) => ({ x, dir: x > HX ? -1 : 1, e: 0.93 + rnd(i * 7 + 1) * 0.12 }));
  const PL3 = L([-110, -255, -400], [-130, -300, -470, -640]).map((d, i) => ({ x: X0 + d, dir: 1, e: 0.93 + rnd(i * 5 + 3) * 0.12 }));
  const CINZA = "#8b8b98";
  function povo1(t) {
    if (t >= M("plateia") + 1.3) return ""; let s = "";
    PL1.forEach((c, i) => {
      const fim = M("plateia") + ((i * 6) / PL1.length) * 0.16;
      let op = t < C6 ? lerp(0.92, 0.42, eo(A(t, tDx, 0.4))) : 0.55;
      if (t > fim - 0.12 && t < fim) op *= sn(t * 95) > 0 ? 1 : 0.35;
      op *= 1 - A(t, fim, 0.16);
      const ri = t >= tRir + i * 0.05 && t < tDx + 0.1, kR = eo(A(t, tRir + i * 0.05, 0.22)) * (1 - eo(A(t, tDx, 0.3)));
      let p = mistura(POSE.cruzado, POSE.aponta, kR);
      if (kR > 0) p = { ...p, lean: p.lean + (4 + 5 * sn(t * 13 + i * 2)) * kR, bD: [p.bD[0] + 7 * sn(t * 13 + i * 2) * kR, p.bD[1]] };
      const vira = t > C2 && t < C3 ? eio(A(t, M("avisar") - 0.3 + i * 0.09, 0.32)) : 0;
      s += boneco({ x: c.x, y: -kR * Math.abs(sn(t * 9.5 + i * 1.7)) * 13, h: hc * c.e, p, cor: CINZA, tom: ri ? "#ffcf4a" : "#a9a9b6", cara: vira > 0.5 ? null : ri ? "ri" : i % 3 === 1 ? "bravo" : "neutro", olha: 1, op, dir: c.dir * (1 - 2 * vira), traco: 0.04 });
    });
    return s;
  }
  function povo3(t) {
    const op = 1 - A(t, M("foi", 0.1), 0.6); if (t < M("mesmos") - 0.2 || t >= C12 || op <= 0) return ""; let s = "";
    PL3.forEach((c, i) => {
      const k = eo(A(t, M("sorte") + i * 0.08 - 0.1, 0.25)); let p = mistura(POSE.espanto, POSE.apontaAlto, k);
      p = { ...p, lean: p.lean + sn(t * 7 + i * 2) * 1.6, bD: [p.bD[0] + 5 * sn(t * 11 + i) * k, p.bD[1]] };
      s += boneco({ x: c.x, y: 0, h: hc * c.e, p, cor: CINZA, tom: k > 0.5 ? "#ff7a5c" : "#d9d9e2", cara: k > 0.5 ? "bravo" : "espanto", olha: 1, op: op * 0.95, dir: 1, traco: 0.04 });
    });
    return s;
  }

  // ---------- o herói ----------
  function heroiAto1(t) {
    const p = sequencia(t, [
      [0, POSE.parado], [M("aplaude", -0.2), POSE.parado], [M("aplaude", 0.1), POSE.abre], [M("comeco", -0.12), POSE.abre], [M("comeco", 0.32), POSE.murcho], [C2 - 0.02, POSE.murcho],
      [C2, POSE.parado], [M("guarda", -0.24), POSE.parado], [M("guarda", 0.06), POSE.dedo], [C3 - 0.02, POSE.dedo],
      [C3, POSE.parado], [M("dia1", -0.15), POSE.parado], [M("dia1", 0.15), X.mostra], [tRir + 0.1, X.mostra], [tRir + 0.55, POSE.murcho],
      [M("passo", -0.2), POSE.murcho], [M("passo", 0.1), X.passo], [M("torto"), X.passo], [M("torto", 0.16), POSE.tropeco], [M("torto", 0.4), X.caido], [M("torto", 0.75), X.caido], [M("torto", 1.15), POSE.murcho],
      [tDx - 0.04, POSE.murcho], [tDx + 0.26, POSE.firme], [C6, POSE.firme]]);
    const dedo = t > C2 && t < C3 ? (7 + 15 * A(t, F.f2.pal[2][1] - 0.1, 0.3) * (1 - A(t, M("avisar", 0.35), 0.3))) * sn(t * 10) * A(t, M("guarda"), 0.2) : 0;
    return { x: HX + PT * eio(A(t, M("passo", -0.1), 0.5)), y: 0, p: { ...p, bD: [p.bD[0], p.bD[1] + dedo] } };
  }
  /** As três tentativas de subir no primeiro degrau: duas falham, a terceira dá certo. */
  function heroiPulos(t) {
    const HM = [0.5 * sh, 0.82 * sh]; let j = -1; for (let i = 0; i < 3; i++) if (t >= TJ[i] - 0.16) j = i;
    if (j < 0) return { x: X0, y: 0, p: POSE.parado };
    const f = (t - TJ[j]) / 0.5, ok = j === 2;
    if (f < 0) return { x: X0, y: 0, p: mistura(POSE.parado, POSE.agacha, eo(1 + (f * 0.5) / 0.16)) };
    if (f <= 1) {
      const ar = f < 0.22 ? mistura(POSE.agacha, POSE.salto, f / 0.22) : f > 0.8 ? mistura(POSE.salto, POSE.agacha, (f - 0.8) / 0.2) : POSE.salto;
      if (ok) return { x: lerp(X0, Px(1), eio(f)), y: -(4 * 0.8 * sh * f * (1 - f) + sh * f), p: ar };
      return { x: X0 + 36 * sn(PI * f), y: -4 * HM[j] * f * (1 - f), p: ar };
    }
    const d = t - TJ[j] - 0.5;
    if (!ok) return { x: X0, y: 0, p: mistura(POSE.agacha, POSE.murcho, eo(d / 0.3)) };
    return { x: Px(1), y: -sh, p: sequencia(t, [[TJ[2] + 0.5, POSE.agacha], [TJ[2] + 0.78, POSE.abre], [TJ[2] + 1.15, POSE.abre], [TJ[2] + 1.45, POSE.parado], [M("plateia", -0.12), POSE.parado], [M("plateia", 0.16), X.visor], [M("degrau", -0.5), X.visor], [M("degrau", -0.2), POSE.parado]]) };
  }
  /** Progresso na escada: 1 = em pé no primeiro degrau; 8 = os dois pés no último. */
  const sDe = (t) => (t < tS0 ? 1 : t < tS1 ? 1 + ((t - tS0) / (tS1 - tS0)) * (NS - 1) : NS + cl((t - tS1) / 0.2));
  /** A pose de subir a escada no ponto s (pernas pelos pés; braços vêm de fora quando parado). */
  function poseEscada(s, br) {
    const sH = s < 2 ? 1 + (s - 1) * 0.5 : s <= NS ? s - 0.5 : NS - 0.5 + (s - NS) * 0.5, anda = cl(Math.min(s - 1, NS + 1 - s) * 1.6);
    const alvo = (n, lado) => [Px(n) + (n === 1 || n === NS ? lado * 24 : 0), Py(n)];
    const troca = (de, para, lado, f) => { const a = alvo(de, lado), b = alvo(para, lado); return [lerp(a[0], b[0], eio(f)), lerp(a[1], b[1], eo(f * 1.7)) - 46 * sn(PI * f)]; };
    let a, b;
    if (s < 2) a = alvo(1, 1); else if (s >= NS) a = alvo(NS, 1); else { const k = Math.floor(s / 2), f = s - 2 * k; a = f < 1 ? troca(2 * k - 1, 2 * k + 1, 1, f) : alvo(2 * k + 1, 1); }
    if (s >= NS + 1) b = alvo(NS, -1); else { const k = Math.floor((s - 1) / 2), f = s - 1 - 2 * k, de = k === 0 ? 1 : 2 * k, para = Math.min(2 * k + 2, NS); b = f < 1 ? troca(de, para, -1, f) : alvo(para, -1); }
    const hx = Px(sH), py = Py(sH), hy = py - h * lerp(0.4665, L(0.385, 0.36), anda) - 7 * Math.abs(sn(PI * s)) * anda, g = 34 * sn(PI * s);
    const p = { lean: lerp(br.lean || 0, 9, anda), cab: br.cab, bE: [lerp(br.bE[0], g, anda), lerp(br.bE[1], 45, anda)], bD: [lerp(br.bD[0], -g, anda), lerp(br.bD[1], 45, anda)], pes: [a, b].map(([x, y]) => [(x - S0) / h, -y / h]), q: [(hx - S0) / h, -hy / h] };
    return { p, hx, py };
  }
  const bracosTopo = (t) => sequencia(t, [
    [tS1, POSE.parado], [tW - 0.03, POSE.parado], [tW + 0.13, POSE.vitoria], [M("mesmos", 0.5), POSE.vitoria], [M("mesmos", 1.0), POSE.firme], [C10 - 0.01, POSE.firme],
    [M("quebra", -0.15), X.soco0], [M("quebra", -0.04), X.soco0], [M("quebra", 0.04), X.soco1], [M("quebra", 0.5), X.soco1], [M("foi", 0.05), POSE.firme], [M("foi", 0.32), X.peito],
    [M("repetindo", 0.1), X.peito], [M("repetindo", 0.5), POSE.firme], [M("olhando", -0.05), POSE.firme], [M("olhando", 0.3), POSE.vitoria]]);

  // ---------- câmera ----------
  const cx = (x0, x1, y0, y1) => plano({ x0, x1, y0, y1 }), Z = (c, k) => ({ x: c.x, y: c.y, z: c.z * k });
  const cA = cx(L(-530, -950), L(530, 950), -690, 130), cB = cx(HX - L(360, 760), HX + L(470, 760), L(-710, -620), L(100, 90)), cC = cx(L(-530, -950), L(530, 950), -700, 125);
  const cD = cx(X0 - L(330, 640), X0 + L(690, 860), L(-750, -640), 115), cE = { x: Px(1) + L(20, 60), y: Py(1) - 250, z: L(1.3, 1.0) };
  const cG = { x: Px(NS) - L(10, 0), y: Py(NS) - 285, z: L(0.9, 0.74) }, cH = cx(X0 - L(560, 1000), X0 + L(420, 760), -690, 130);
  const cI = { x: Px(NS) + L(70, 120), y: Py(NS) - 270, z: L(1.16, 0.95) };
  const cJ = cx(S0 - L(190, 900), S0 + NS * sw + L(140, 700), -(NS * sh + h + L(150, 110)), L(160, 110)), cK = { x: X2, y: L(-290, -250), z: L(1, 0.8) };
  const TOMADAS = [
    { t: -1, f: (t) => misturaCam(Z(cA, 0.9), misturaCam(cA, Z(cA, 1.06), A(t, 0.4, C2 - 0.4)), eo(A(t, M("gancho"), 0.3))) },
    { t: C2, f: (t) => misturaCam(cB, Z(cB, 1.07), A(t, C2, C3 - C2)) },
    { t: C3, f: (t) => misturaCam(misturaCam(cC, Z(cC, 1.05), A(t, C3, tDx - C3)), { x: HX + L(130, 0), y: cC.y + 14, z: cC.z * 1.16 }, eio(A(t, tDx - 0.05, 0.5))) },
    { t: C6, f: (t) => misturaCam(cD, Z(cD, 1.05), A(t, C6, 2.7)) },
    { t: M("sozinho"), liga: 0.9, f: () => cE },
    { t: M("degrau", -0.3), liga: 0.8, f: (t, he) => ({ x: he.hx + L(30, 80), y: he.py - L(255, 235), z: L(1.04, 0.84) }) },
    { t: tW, liga: 0.28, f: (t) => misturaCam(cG, Z(cG, 1.12), eo(A(t, tW + 0.28, 2))) },
    { t: M("mesmos"), liga: 1.05, f: (t) => misturaCam(cH, Z(cH, 1.05), A(t, M("mesmos") + 1, 2.2)) },
    { t: C10, f: (t) => Z(misturaCam(misturaCam(cI, Z(cI, 1.06), A(t, C10, 1.5)), { x: Px(NS), y: cI.y, z: cI.z * 1.1 }, eio(A(t, M("quebra", 0.5), 0.7))), 1 + 0.07 * (t >= M("quebra") ? 1 - A(t, M("quebra"), 0.45) : 0)) },
    { t: M("repetindo", -0.3), liga: 1.2, f: (t) => misturaCam(cJ, Z(cJ, 1.04), A(t, M("repetindo") + 0.9, 2)) },
    { t: C12, f: (t) => misturaCam(cK, Z(cK, 1.05), A(t, C12, D.dur - C12)) },
  ];
  function camera(t, he) { let i = 0; while (i < TOMADAS.length - 1 && t >= TOMADAS[i + 1].t) i++; const c = TOMADAS[i], a = c.f(t, he); return c.liga && t < c.t + c.liga ? misturaCam(TOMADAS[i - 1].f(t, he), a, eio((t - c.t) / c.liga)) : a; }
  const GL = [[M("gancho"), 0.2, 0.8], [tDx - 0.06, 0.2, 1], [tW, 0.22, 0.9], [M("quebra"), 0.3, 1], [C12 - 0.05, 0.12, 0.5]];
  const glitch = (t) => { let g = 0; for (const [a, d, f] of GL) if (t >= a && t < a + d) g = Math.max(g, f * (1 - (t - a) / d)); return g; };

  // ---------- peças do palco ----------
  /** A escada: as próprias barras douradas sobem e viram degraus. */
  function escada(t) {
    if (t < C6 || t >= C12) return ""; let s = "", tp = "", lz = ""; const nb = sw / 26;
    for (let n = 1; n <= NS; n++) {
      const tn = n === 1 ? C6 - 0.3 : M("degrau") - 0.46 + (n - 2) * 0.085, k = volta(A(t, tn, 0.42)); if (t < tn) continue;
      const y = n * sh * k, xa = S0 + (n - 1) * sw, tl = n === 1 ? TJ[2] + 0.5 : pousa(n), tu = tW + (NS - n) * 0.05;
      const pulso = Math.max(t >= tl ? 1 - A(t, tl, 0.5) : 0, t >= tu ? 1 - A(t, tu, 0.6) : 0);
      for (let b = 0; b < nb; b++) s += `<rect x="${xa + b * 26 - 7}" y="${f1(-y)}" width="14" height="${f1(y)}" rx="4"/>`;
      tp += `<rect x="${xa - 10}" y="${f1(-y - 4)}" width="${(nb - 1) * 26 + 20}" height="7" rx="3.5"/>`;
      if (pulso > 0.02) lz += `<rect x="${xa - 10}" y="${f1(-y - 4)}" width="${(nb - 1) * 26 + 20}" height="${f1(y + 4)}" rx="4" opacity="${f1(pulso * 0.55)}"/>`;
    }
    return `<g transform="scale(1 -0.3)" fill="url(#gd)" opacity=".16">${s}</g><g fill="url(#gd)">${s}</g><g fill="#fff3cf" opacity=".95">${tp}</g><g fill="#fff">${lz}</g>`;
  }
  /** A luz da virada: um sol atrás do herói e raios girando devagar. */
  function sol(t, x, y) {
    const d = t - tW; if (d < 0 || t >= C12) return ""; const k = mola(A(t, tW, 0.6)), viva = lerp(1, 0.6, A(t, M("mesmos") + 0.6, 0.8)); let r = "";
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI + d * 0.22, w = 0.045 + 0.035 * rnd(i), R = 1250; r += `<path d="M${f1(x)} ${f1(y)} L${f1(x + cs(a - w) * R)} ${f1(y + sn(a - w) * R)} L${f1(x + cs(a + w) * R)} ${f1(y + sn(a + w) * R)}Z"/>`; }
    return `<defs><radialGradient id="raio" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="1150"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".6"/><stop offset=".5" stop-color="#ffb02e" stop-opacity=".17"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs><g fill="url(#raio)" opacity="${f1(k * viva)}" style="mix-blend-mode:screen">${r}</g><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(440 * k)}" fill="url(#sol)" opacity="${f1(0.8 * viva)}" style="mix-blend-mode:screen"/>`;
  }
  /** A etiqueta "sorte" quebrando em cacos. */
  function cacos(t, x, y, pw, ph) {
    const d = t - M("quebra", 0.02); if (d < 0 || d > 1.1) return ""; let s = ""; const nx = 6, ny = 2, w = pw / nx, hh = ph / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const n = i * ny + j, jx = (rnd(n * 3) - 0.5) * w * 0.6, vx = 240 + (i / nx) * 560 + rnd(n) * 280, vy = -280 - rnd(n * 7) * 430 + j * 210;
      s += `<g transform="translate(${f1(x - pw / 2 + (i + 0.5) * w + vx * d)} ${f1(y - ph / 2 + (j + 0.5) * hh + vy * d + 1150 * d * d)}) rotate(${f1((rnd(n * 5) - 0.5) * 900 * d)})" opacity="${f1(1 - (d / 1.1) ** 2)}"><path d="M${f1(-w / 2)} ${f1(-hh / 2)} L${f1(w / 2 + jx)} ${f1(-hh / 2)} L${f1(w / 2 - jx)} ${f1(hh / 2)} L${f1(-w / 2)} ${f1(hh / 2)}Z" fill="${n % 3 ? "#efeff4" : "#bdbdc8"}"/></g>`;
    }
    return s;
  }
  /** O fecho: botão de seguir e caixa de comentário. */
  function chamada(t) {
    if (t < C12) return ""; const u = (H / L(1920, 1080)) * L(1, 1.15), [bx, by] = tela(HK + L(245, 760), L(-470, -405)), [qx, qy] = tela(HK + L(0, 760), L(-700, -185));
    const kb = entra(t, C12 + 0.02, 0.36), tc = M("clica"), seg = t >= tc, aperto = 1 - 0.1 * sn(PI * cl((t - tc + 0.06) / 0.22)), ar = (t - tc) / 0.5;
    const visto = `<svg width="${f1(40 * u)}" height="${f1(40 * u)}" viewBox="0 0 24 24" style="vertical-align:-18%;margin-left:${f1(10 * u)}px"><path d="M4 12.5l5 5L20 6.5" stroke="${AMBAR}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    let s = `<div style="position:absolute;left:${f1(bx)}px;top:${f1(by)}px;transform:translate(-50%,-50%) scale(${(kb * aperto).toFixed(3)});white-space:nowrap;padding:${f1(22 * u)}px ${f1(46 * u)}px;border-radius:${f1(60 * u)}px;border:${f1(4 * u)}px solid ${AMBAR};background:${seg ? "rgba(255,176,46,.1)" : AMBAR};color:${seg ? AMBAR : "#1a1205"};font:800 ${f1(46 * u)}px/1 'Outfit';box-shadow:0 0 ${f1(46 * u)}px rgba(255,176,46,${seg ? 0.28 : 0.5})">${seg ? "Seguindo" + visto : "+ Seguir"}</div>`;
    if (ar >= 0 && ar < 1) s += `<div style="position:absolute;left:${f1(bx)}px;top:${f1(by)}px;width:${f1(lerp(120, 560, eo(ar)) * u)}px;height:${f1(lerp(120, 560, eo(ar)) * u)}px;transform:translate(-50%,-50%);border-radius:50%;border:${f1(5 * u * (1 - ar) + 1)}px solid ${AMBAR};opacity:${f1(1 - ar)}"></div>`;
    const kq = entra(t, M("comenta", -0.32), 0.4), frase = "Meu dia um foi quando…", n = Math.floor((t - M("comenta")) / 0.055), dig = n > 0, txt = dig ? frase.slice(0, n) : "Adicionar comentário…", fim = eo(A(t, M("diaum"), 0.3)), bw = L(820, 700) * u;
    s += `<div style="position:absolute;left:${f1(qx)}px;top:${f1(qy)}px;width:${f1(bw)}px;transform:translate(-50%,-50%) scale(${(kq * (1 + 0.04 * sn(PI * cl((t - M("diaum")) / 0.3)))).toFixed(3)});display:flex;align-items:center;gap:${f1(22 * u)}px;padding:${f1(22 * u)}px ${f1(26 * u)}px;border-radius:${f1(64 * u)}px;background:#141418;border:${f1(3 * u)}px solid rgba(255,${f1(lerp(255, 176, fim))},${f1(lerp(255, 46, fim))},${f1(lerp(0.2, 0.95, fim))});box-shadow:0 ${f1(14 * u)}px ${f1(50 * u)}px rgba(0,0,0,.7),0 0 ${f1(60 * u * fim)}px rgba(255,176,46,.4)"><div style="flex:none;width:${f1(70 * u)}px;height:${f1(70 * u)}px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#fff 0 22%,transparent 23%),radial-gradient(circle at 50% 108%,#fff 0 44%,transparent 45%),#2b2b33"></div><div style="flex:1;font:${dig ? 400 : 300} ${f1(40 * u)}px/1.1 'Outfit';color:${dig ? "#fff" : "rgba(255,255,255,.42)"};white-space:nowrap;overflow:hidden">${txt}${dig && n <= frase.length + 60 && Math.floor(t * 2.6) % 2 === 0 ? `<span style="display:inline-block;width:${f1(3 * u)}px;height:${f1(40 * u)}px;margin-left:${f1(4 * u)}px;background:${AMBAR};vertical-align:-12%"></span>` : ""}</div><div style="flex:none;width:${f1(70 * u)}px;height:${f1(70 * u)}px;border-radius:50%;background:${AMBAR};display:flex;align-items:center;justify-content:center"><svg width="${f1(36 * u)}" height="${f1(36 * u)}" viewBox="0 0 24 24"><path d="M12 19V5m-6.5 6.5L12 5l6.5 6.5" stroke="#1a1205" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
    return s + folhinha(1, HK - L(262, 255), L(-372, -392), t, M("diaum"), 99, { rot: -7, esc: 1.12 });
  }

  // ---------- a cena ----------
  window.cena = (t) => {
    const ato = t < C6 ? 1 : t < C12 ? 2 : 3; let he;
    if (ato === 1) { const a = heroiAto1(t); he = { ...a, hx: a.x, py: 0 }; }
    else if (ato === 2 && t < tS0) { const a = heroiPulos(t); he = { ...a, hx: a.x, py: a.y < -sh * 0.98 && a.x > X0 + 50 ? Py(1) : 0 }; }
    else if (ato === 2) { const s = sDe(t), e = poseEscada(s, bracosTopo(t)); he = { x: S0, y: 0, p: e.p, hx: e.hx, py: e.py, ik: true, s }; }
    else he = { x: HK, y: 0, p: { ...POSE.aceno, bD: [146 + 5 * sn(t * 9), 26 + 24 * sn(t * 9)] }, hx: HK, py: 0 };
    usaCam(camera(t, he), tremor(t));
    const ouro = t >= tW, nv = D.nv[Math.min(D.nv.length - 1, Math.round(t * 30))] || 0, tx = Px(NS), ty = Py(NS);
    const brilho = (ouro ? 1.3 + 0.5 * (1 - A(t, tW, 1.2)) : t >= tDx ? 1.2 : 1) + 0.5 * (t >= M("gancho") ? 1 - A(t, M("gancho"), 0.5) : 0) + 0.12 * nv;

    // palco (SVG, em coordenadas do mundo)
    const onda = (x) => { const d = t - tW; if (d < 0 || d > 2.4) return 0; const fr = d * 1500, a = 430 * Math.exp(-d * 1.5), u1 = (x - tx - fr) / 150, u2 = (x - tx + fr) / 150; return a * (Math.exp(-u1 * u1) + Math.exp(-u2 * u2)); };
    const amp = ato === 1 ? 0.85 : t < tW ? 0.9 + 0.3 * A(t, M("sozinho"), tW - M("sozinho")) : 1.2 + 0.55 * (1 - A(t, tW, 1.5));
    let palco = barras(t, { amp, onda, op: ouro ? 0.62 : 0.5 }) + escada(t) + chao(he.hx, 1 + 0.25 * nv);
    if (t >= M("pequeno") && t < C6) { const k = volta(A(t, M("pequeno"), 0.3)) * some(t, tDx + 0.1, 0.25), bx = HX + PT + L(-150, 136); for (let b = -1; b <= 1; b++) palco += `<rect x="${bx + b * 26 - 7}" y="${f1(-(30 + 5 * (b === 0)) * k)}" width="14" height="${f1((30 + 5 * (b === 0)) * k)}" rx="4" fill="url(#gd)" opacity="${f1(k)}"/>`; }
    palco += (ato === 1 || t < M("plateia") + 1.3 ? povo1(t) : "") + povo3(t);
    if (ato === 2) palco += sol(t, tx, ty - 265);
    // os "eus" de cada dia aparecendo nos degraus
    if (ato === 2 && t >= M("repetindo") - 0.05) for (let m = 1; m < NS; m++) { const tg = M("repetindo") + (m - 1) * 0.15, k = A(t, tg, 0.3); if (k <= 0) continue; const e = poseEscada(m === 1 ? 1 : m, POSE.parado); palco += anel(e.hx, e.py - 200, t, tg, { r0: 30, r1: 190, dur: 0.6, w: 4 }) + boneco({ x: S0, y: 0, h, p: e.p, cor: "#ffdca6", op: (0.2 + 0.055 * m) * k + 0.6 * (1 - eo(A(t, tg, 0.7))) * k + 0.3 * Math.max(0, sn(t * 5.2 - m * 0.85)) ** 3 * A(t, M("repetindo") + 1.1, 0.4), brilho: 0.5, luz: "#ffb93a", espelho: false }); }
    palco += boneco({ x: he.x, y: he.y, h, p: vivo(he.p, t), cor: ouro ? "#fff4dc" : "#fff", brilho, luz: ouro ? "#ffb93a" : "#ffffff", espelho: !he.ik });
    // anéis, faíscas, brasas e cacos
    const pe = [he.hx, he.py], peito = [he.hx, (he.ik ? he.py : he.y) - 250];
    palco += anel(HX, -240, t, M("gancho"), { r0: 40, r1: 520, dur: 0.8, w: 7 }) + anel(HX, -240, t, M("gancho", 0.12), { r0: 20, r1: 340, dur: 0.7, cor: "#fff", w: 3 }) + anel(HX, -250, t, M("comeco"), { r0: 60, r1: 330, dur: 0.7 });
    palco += anel(HX + 40, -485, t, M("guarda", 0.04), { r0: 12, r1: 170, dur: 0.6 }) + faiscas(HX + 40, -485, t, M("guarda", 0.04), { n: 10, v: 380, dur: 0.5, g: 200 });
    palco += faiscas(HX + PT + 150, -6, t, M("torto", 0.38), { n: 12, v: 300, dur: 0.5, cor: "#9a9aa6", a0: -PI, a1: 0, g: 600, tam: 16 });
    palco += anel(HX + PT, -240, t, tDx + 0.3, { r0: 60, r1: 430, dur: 0.8, cor: "#fff", w: 4 }) + anel(HX + PT, -240, t, tDx + 0.42, { r0: 40, r1: 300, dur: 0.7 });
    for (let j = 0; j < 2; j++) palco += faiscas(X0, -4, t, TJ[j] + 0.5, { n: 9, v: 260, dur: 0.4, cor: "#9a9aa6", a0: -PI, a1: 0, g: 700, tam: 14, sem: j + 3 });
    palco += anel(Px(1), Py(1), t, TJ[2] + 0.5, { r0: 20, r1: 260, dur: 0.7 }) + faiscas(Px(1), Py(1) - 6, t, TJ[2] + 0.5, { n: 16, v: 460, dur: 0.6, a0: -PI, a1: 0, g: 700 });
    PL1.forEach((c, i) => { palco += anel(c.x, -210, t, M("plateia") + ((i * 6) / PL1.length) * 0.16, { r0: 30, r1: 150, dur: 0.4, cor: "#8b8b98", w: 3 }); });
    for (let m = 2; m <= NS; m++) palco += anel(Px(m), Py(m), t, pousa(m), { r0: 8, r1: 100, dur: 0.4, w: 3 }) + faiscas(Px(m), Py(m) - 4, t, pousa(m), { n: 6, v: 240, dur: 0.35, a0: -PI, a1: 0, g: 600, tam: 14, sem: m });
    for (let i = 0; i < 3; i++) palco += anel(tx, ty - 260, t, tW + i * 0.16, { r0: 60, r1: 900 - i * 180, dur: 1.1, cor: i === 1 ? "#fff" : AMBAR, w: 9 - i * 2 });
    palco += faiscas(tx, ty - 260, t, tW, { n: 34, v: 980, dur: 1.0, g: 420, tam: 34, sem: 9 }) + faiscas(tx, ty - 260, t, tW + 0.1, { n: 20, v: 560, dur: 0.9, g: 300, cor: "#fff", sem: 4 });
    if (ato === 2) palco += brasas(t, tW, { x0: tx - 650, x1: tx + 650, y0: ty + 240, n: 40 }) + (t >= M("repetindo") - 0.4 ? brasas(t, M("repetindo") - 0.4, { x0: S0 - 300, x1: tx + 500, y0: 0, n: 46, op: A(t, M("repetindo") - 0.4, 1) }) : "");
    if (ato === 3) palco += brasas(t, C12 - 3, { x0: X2 - 800, x1: X2 + 800, y0: 0, n: 40, op: 0.8 }) + anel(HK, -250, t, M("diaum"), { r0: 60, r1: 420, dur: 0.8 }) + anel(HK, -250, t, C12 + 0.05, { r0: 40, r1: 360, dur: 0.7, cor: "#fff", w: 3 });
    const tam = 56, u = L(1, 1.08), pw = 4.5 * tam * u, ph = 1.55 * tam * u, sx = tx + L(262, 285), sy = ty - 345;
    palco += cacos(t, sx, sy, pw, ph) + anel(sx - 60, sy, t, M("quebra"), { r0: 20, r1: 330, dur: 0.6, cor: "#fff", w: 6 }) + faiscas(sx - 40, sy, t, M("quebra"), { n: 22, v: 700, dur: 0.7, cor: "#fff", a0: -1.2, a1: 1.2, g: 500, sem: 6 });
    palco += anel(peito[0], peito[1], t, M("foi", 0.02), { r0: 60, r1: 420, dur: 0.8 });

    // por cima (HTML)
    let fr = bolhas(t) + `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 56%,transparent 52%,rgba(0,0,0,.62) 100%)"></div>`;
    if (ato === 1) {
      if (t < C2) fr += pilula("zero palmas", L(310, 600), -hc - 105, t, M("aplaude"), C2 - 0.1, { bg: "#2a2a31", tinta: "#d8d8e0", rot: 4, tam: 34, borda: "#55555f" }) + pilula("seu começo", HX, -h - 92, t, M("comeco"), C2 - 0.1, { rot: -4, tam: 38 });
      else if (t < C3) fr += pilula("guarda isso", HX + L(170, 195), -h - 135, t, M("guarda", 0.02), C3 - 0.1, { rot: -5, tam: 40 }) + pilula("· · ·", L(175, 600), -hc - 100, t, M("avisar"), C3 - 0.1, { bg: "#2a2a31", tinta: "#d8d8e0", rot: 3, tam: 36, borda: "#55555f" });
      else {
        fr += folhinha(1, HX - L(168, 195), -h - 78, t, M("dia1"), tDx + 0.05, { rot: -6 });
        PL1.forEach((c, i) => { fr += solto("HA HA", c.x + (i % 2 ? 14 : -8), -hc * c.e - 64 - 16 * Math.abs(sn(t * 9.5 + i * 1.7)), t, tRir + 0.1 + i * 0.09, tDx - 0.02, { cor: "#ff5a4d", tam: L(40, 44), rot: i % 2 ? 7 : -8 }); });
        fr += pilula("pequeno", HX + PT + L(-150, 136), -98, t, M("pequeno", 0.05), tDx + 0.05, { bg: "#17171c", tinta: AMBAR, borda: AMBAR, rot: -3, tam: 34 });
      }
    } else if (ato === 2) {
      const px = X0 - L(150, 170), py = -h - 72;
      fr += pilula("tentativa 1", px, py, t, TJ[0], TJ[1] - 0.08, { bg: "#2a2a31", tinta: "#d8d8e0", borda: "#55555f", rot: -4, tam: 32 }) + pilula("tentativa 2", px, py, t, TJ[1], TJ[2] - 0.08, { bg: "#2a2a31", tinta: "#d8d8e0", borda: "#55555f", rot: -4, tam: 32 });
      fr += pilula("tentativa 3", px, py, t, TJ[2], TJ[2] + 0.42, { bg: "#2a2a31", tinta: "#d8d8e0", borda: "#55555f", rot: -4, tam: 32 }) + pilula("degrau 1", px, py, t, TJ[2] + 0.5, M("sozinho") + 0.25, { rot: -4, tam: 36 });
      fr += pilula("só assistindo", L(310, 600), -hc - 100, t, M("assistem"), M("sozinho") + 0.1, { bg: "#2a2a31", tinta: "#d8d8e0", borda: "#55555f", rot: 4, tam: 30 });
      if (t >= M("degrau") - 0.35 && t < M("mesmos") + 0.5) { const m = cl(Math.floor(he.s || 1), 1, NS), tl = m === 1 ? -9 : pousa(m); fr += folhinha(DIAS[m - 1], he.hx - L(195, 205), he.py - 335, t, M("degrau") - 0.35, M("mesmos") + 0.3, { rot: -6, esc: 1 + 0.2 * (1 - A(t, tl, 0.28)) }); }
      fr += pilula("deu certo", tx, ty - h - 128, t, tW + 0.14, M("mesmos") + 0.3, { rot: -3, tam: 46 });
      PL3.forEach((c, i) => { fr += pilula(["sorte!", "foi sorte", "sortudo", "sorte!"][i], c.x + 12, -hc * c.e - 96 - (i % 2) * 66, t, M("sorte") + i * 0.1, C10 - 0.1, { bg: "#efeff4", tinta: "#15151a", rot: i % 2 ? 5 : -5, tam: 36 }); });
      if (t >= C10) fr += pilula("sorte", sx, sy, t, C10 + 0.04, M("quebra") - 0.03, { bg: "#efeff4", tinta: "#15151a", rot: -3, tam });
      fr += pilula("repetição", S0 + L(1.75, 0.6) * sw, -(NS * sh * L(0.8, 0.86) + h * 0.62), t, M("repetindo", 0.95), C12 - 0.1, { rot: -4, tam: L(54, 58) });
    } else fr += chamada(t);
    fr += legenda(t);
    for (const k of ["t2", "t3", "t6", "nao", "t12"]) fr += risco(t, M(k));
    const cl_ = t >= tW && t < tW + 0.6 ? 0.68 * (1 - A(t, tW, 0.6)) ** 2 : t >= M("quebra") && t < M("quebra") + 0.3 ? 0.3 * (1 - A(t, M("quebra"), 0.3)) : t < 0.3 ? 0.25 * (1 - A(t, M("gancho"), 0.22)) * (t >= M("gancho")) : 0;
    if (cl_ > 0.005) fr += `<div style="position:absolute;inset:0;background:#fff3dc;opacity:${cl_.toFixed(3)}"></div>`;
    const [nx_, ny_] = tela(he.hx, 0);
    const fundo = `<div style="position:absolute;left:${f1(nx_ - W * 0.75)}px;top:${f1(ny_ - H * 0.2)}px;width:${f1(W * 1.5)}px;height:${f1(H * 0.4)}px;background:radial-gradient(closest-side,rgba(255,140,30,${(0.15 + 0.1 * nv + (ouro ? 0.08 : 0)).toFixed(3)}),transparent)"></div>` + poeira(t);
    return compor({ fundo, palco, frente: fr, glitch: glitch(t), t });
  };
})();
