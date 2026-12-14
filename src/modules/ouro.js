/**
 * O fundo de "Quem já fechou": branco, com penas douradas (as da asa da Dalas) que se viram para o
 * mouse e abrem caminho, um clarão que o acompanha e faíscas de ouro no rastro. Clicar solta uma onda.
 * No toque, segue o dedo. Sem ninguém mexendo, um ponto passeia devagar para o fundo não parar.
 */
const RAIO = 260;

export function initOuro(secao, { reduceMotion = false } = {}) {
  const fundo = secao.querySelector('#provas-ouro');
  const frente = secao.querySelector('#provas-faisca');
  const f = fundo.getContext('2d');
  const g = frente.getContext('2d');
  const pena = desenhaPena();
  const mouse = { x: 0, y: 0, quando: -9 };
  const ponto = { x: 0, y: 0 };
  const penas = [];
  const faiscas = [];
  const ondas = [];
  let W = 0;
  let H = 0;
  let dpr = 1;
  let t = 0;
  let forca = 0;

  function mede() {
    W = secao.clientWidth;
    H = secao.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [fundo, frente]) {
      c.width = W * dpr;
      c.height = H * dpr;
    }
    penas.length = 0;
    const passo = W < 700 ? 42 : 50;
    for (let l = 0; l * passo < H + passo; l += 1) {
      for (let c = 0; c * passo < W + passo; c += 1) {
        const x = c * passo + (l % 2) * passo * 0.5 + (Math.random() - 0.5) * 16;
        const y = l * passo + (Math.random() - 0.5) * 16;
        penas.push({ x, y, dx: 0, dy: 0, a: -0.6, tam: 0.75 + Math.random() * 0.5 });
      }
    }
    desenha(0);
  }

  function desenha(dt) {
    t += dt;
    const parado = t - mouse.quando > 3.5;
    const alvo = parado
      ? { x: W * (0.5 + 0.43 * Math.sin(t * 0.33)), y: H * (0.45 + 0.36 * Math.sin(t * 0.47 + 1)) }
      : mouse;
    const k = Math.min(1, dt * (parado ? 1.6 : 12)) || 1;
    ponto.x += (alvo.x - ponto.x) * k;
    ponto.y += (alvo.y - ponto.y) * k;
    forca += ((parado ? 0.6 : 1) - forca) * (Math.min(1, dt * 3) || 1);

    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    f.clearRect(0, 0, W, H);
    const luz = f.createRadialGradient(ponto.x, ponto.y, 0, ponto.x, ponto.y, 360);
    luz.addColorStop(0, `rgba(255, 206, 92, ${0.34 * forca})`);
    luz.addColorStop(1, 'rgba(255, 206, 92, 0)');
    f.fillStyle = luz;
    f.fillRect(ponto.x - 360, ponto.y - 360, 720, 720);

    for (let i = ondas.length - 1; i >= 0; i -= 1) {
      ondas[i].t += dt;
      if (ondas[i].t > 1.3) ondas.splice(i, 1);
    }

    const perto = [];
    for (const p of penas) {
      const vx = p.x - ponto.x;
      const vy = p.y - ponto.y;
      const d = Math.hypot(vx, vy) || 1;
      let puxa = Math.max(0, 1 - d / RAIO) ** 1.3 * forca;
      for (const o of ondas) {
        const falta = Math.abs(Math.hypot(p.x - o.x, p.y - o.y) - o.t * 720);
        if (falta < 70) puxa += (1 - falta / 70) * (1 - o.t / 1.3);
      }
      puxa = Math.min(1, puxa);
      // paradas, ondulam como um vento; perto do mouse, giram em volta dele
      const vento = -0.6 + Math.sin(p.x * 0.006 + t * 0.6) * 0.5 + Math.cos(p.y * 0.008 - t * 0.45) * 0.5;
      const roda = Math.atan2(vy, vx) + Math.PI / 2;
      const quer = vento + Math.atan2(Math.sin(roda - vento), Math.cos(roda - vento)) * Math.min(1, puxa * 1.8);
      const giro = Math.atan2(Math.sin(quer - p.a), Math.cos(quer - p.a));
      p.a += giro * (Math.min(1, dt * 9) || 1);
      const mola = Math.min(1, dt * 7) || 1;
      p.dx += ((vx / d) * puxa * 30 - p.dx) * mola;
      p.dy += ((vy / d) * puxa * 30 - p.dy) * mola;
      const esc = p.tam * (0.72 + puxa * 0.9) * dpr;
      const c = Math.cos(p.a) * esc;
      const s = Math.sin(p.a) * esc;
      const x = p.x + p.dx;
      const y = p.y + p.dy;
      f.setTransform(c, s, -s, c, x * dpr, y * dpr);
      f.globalAlpha = 0.46 + puxa * 0.54;
      f.drawImage(pena, -18, -6, 36, 12);
      if (puxa > 0.5) perto.push([x, y, puxa]);
    }

    // fios de ouro do ponto até as penas mais próximas
    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    f.strokeStyle = '#d9a63a';
    f.lineWidth = 1;
    for (const [x, y, puxa] of perto) {
      f.globalAlpha = Math.min(0.8, (puxa - 0.45) * 1.5);
      f.beginPath();
      f.moveTo(ponto.x, ponto.y);
      f.lineTo(x, y);
      f.stroke();
    }
    f.globalAlpha = 1;

    // o rastro fica por cima dos cartões
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    for (let i = faiscas.length - 1; i >= 0; i -= 1) {
      const q = faiscas[i];
      q.vida -= dt * 1.25;
      if (q.vida <= 0) {
        faiscas.splice(i, 1);
        continue;
      }
      q.vy += 60 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      const r = q.r * q.vida;
      g.globalAlpha = Math.min(1, q.vida * 1.4);
      g.fillStyle = q.cor;
      g.beginPath();
      // estrelinha de quatro pontas
      g.moveTo(q.x, q.y - r * 2.6);
      g.quadraticCurveTo(q.x, q.y, q.x + r * 2.6, q.y);
      g.quadraticCurveTo(q.x, q.y, q.x, q.y + r * 2.6);
      g.quadraticCurveTo(q.x, q.y, q.x - r * 2.6, q.y);
      g.quadraticCurveTo(q.x, q.y, q.x, q.y - r * 2.6);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  const solta = (x, y, quantas, forte) => {
    for (let i = 0; i < quantas && faiscas.length < 140; i += 1) {
      const a = Math.random() * 6.28;
      const v = 20 + Math.random() * forte;
      faiscas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1.4 + Math.random() * 2.6, vida: 1, cor: ['#e0a92f', '#f2c75a', '#b98520'][i % 3] });
    }
  };
  let sobra = 0;
  const move = (cx, cy) => {
    const r = secao.getBoundingClientRect();
    const x = cx - r.left;
    const y = cy - r.top;
    sobra += Math.min(160, Math.hypot(x - mouse.x, y - mouse.y));
    if (sobra > 16) {
      solta(x, y, Math.min(4, Math.floor(sobra / 16)), 55);
      sobra = 0;
    }
    Object.assign(mouse, { x, y, quando: t });
  };

  mede();
  new ResizeObserver(() => {
    if (secao.clientWidth !== W || secao.clientHeight !== H) mede();
  }).observe(secao);
  if (reduceMotion) return;

  secao.addEventListener('pointermove', (e) => move(e.clientX, e.clientY), { passive: true });
  secao.addEventListener('touchmove', (e) => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  secao.addEventListener('pointerdown', (e) => {
    const r = secao.getBoundingClientRect();
    move(e.clientX, e.clientY);
    ondas.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: 0 });
    solta(e.clientX - r.left, e.clientY - r.top, 22, 190);
  }, { passive: true });

  let visto = false;
  let antes = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const dt = Math.max(0, Math.min(0.05, (agora - antes) / 1000));
    antes = agora;
    desenha(dt);
    requestAnimationFrame(quadro);
  };
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    if (!visto || era) return;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }).observe(secao);
}

/** Uma pena de ouro, pontuda nas duas pontas, com o fio claro no meio. */
function desenhaPena() {
  const c = document.createElement('canvas');
  c.width = 144;
  c.height = 48;
  const x = c.getContext('2d');
  const ouro = x.createLinearGradient(0, 0, 144, 48);
  ouro.addColorStop(0, '#a9781d');
  ouro.addColorStop(0.5, '#f3cf72');
  ouro.addColorStop(1, '#c08c24');
  x.fillStyle = ouro;
  x.beginPath();
  x.moveTo(4, 30);
  x.quadraticCurveTo(62, -6, 142, 18);
  x.quadraticCurveTo(78, 46, 4, 30);
  x.fill();
  x.strokeStyle = 'rgba(255, 248, 224, .85)';
  x.lineWidth = 2.5;
  x.beginPath();
  x.moveTo(6, 30);
  x.quadraticCurveTo(70, 18, 138, 18);
  x.stroke();
  return c;
}
