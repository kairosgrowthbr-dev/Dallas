/**
 * O fundo de "Quem já fechou": branco, com três fitas de fios dourados que ondulam e se torcem sem
 * parar, brilhos que correm por elas e um pó de ouro subindo. O mouse (ou o dedo) puxa os fios
 * e o clique solta uma onda.
 */
const FIOS = 24;
const PASSO = 14;
const FITAS = [
  { y: 0.075, inclina: -0.07, amp: 34, abre: 100, onda: 1.15, vel: 0.75, fase: 0 },
  { y: 0.56, inclina: 0.24, amp: 84, abre: 230, onda: 0.85, vel: -0.55, fase: 2.1 },
  { y: 0.87, inclina: -0.16, amp: 60, abre: 170, onda: 1.3, vel: 0.85, fase: 4.2 },
];

export function initOuro(secao, { reduceMotion = false, lowPower = false } = {}) {
  const tela = secao.querySelector('#provas-ouro');
  const c = tela.getContext('2d');
  const brilho = desenhaBrilho();
  const mouse = { x: 0, y: 0, dentro: false };
  const ponto = { x: 0, y: 0 };
  const ondas = [];
  let po = [];
  let W = 0;
  let H = 0;
  let dpr = 1;
  let t = 3;
  let forca = 0;
  let cores = [];

  function mede() {
    W = secao.clientWidth;
    H = secao.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    tela.width = W * dpr;
    tela.height = H * dpr;
    cores = FITAS.map((_, i) => {
      const g = c.createLinearGradient(0, 0, W, 0);
      const tons = ['#b07d17', '#f0c65a', '#9c6c10', '#e8b844', '#b07d17'];
      tons.forEach((tom, k) => g.addColorStop(k / (tons.length - 1), tons[(k + i) % tons.length]));
      return g;
    });
    po = Array.from({ length: W < 700 ? 26 : 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      v: 10 + Math.random() * 26,
      r: 1 + Math.random() * 2.2,
      f: Math.random() * 6.28,
    }));
    desenha(0);
  }

  /** Altura de um fio (u vai de -0,5 a 0,5 na largura da fita) no ponto x. */
  function altura(f, x, u) {
    let y =
      H * f.y +
      H * f.inclina * (x / W - 0.5) +
      Math.sin(x * 0.0044 * f.onda + t * f.vel + f.fase) * f.amp +
      Math.sin(x * 0.0091 * f.onda - t * f.vel * 1.6 + f.fase * 2 + u * 2.2) * f.amp * 0.36 +
      u * f.abre * Math.sin(x * 0.0031 + t * f.vel * 0.8 + f.fase + u * 0.7);
    const dx = x - ponto.x;
    const dy = ponto.y - y;
    y += dy * Math.exp(-(dx * dx) / 45000) * Math.exp(-(dy * dy) / 80000) * 0.78 * forca;
    for (const o of ondas) {
      const d = Math.abs(x - o.x) - o.t * 700;
      if (Math.abs(d) < 110) y += Math.cos((d / 110) * (Math.PI / 2)) * 46 * (1 - o.t / 1.4) * (y < o.y ? -1 : 1);
    }
    return y;
  }

  function desenha(dt) {
    t += dt;
    const k = Math.min(1, dt * 9);
    ponto.x += (mouse.x - ponto.x) * k;
    ponto.y += (mouse.y - ponto.y) * k;
    forca += ((mouse.dentro ? 1 : 0) - forca) * Math.min(1, dt * 3);
    for (let i = ondas.length - 1; i >= 0; i -= 1) {
      ondas[i].t += dt;
      if (ondas[i].t > 1.4) ondas.splice(i, 1);
    }

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    if (forca > 0.02) {
      const luz = c.createRadialGradient(ponto.x, ponto.y, 0, ponto.x, ponto.y, 330);
      luz.addColorStop(0, `rgba(255, 204, 84, ${0.26 * forca})`);
      luz.addColorStop(1, 'rgba(255, 204, 84, 0)');
      c.fillStyle = luz;
      c.fillRect(ponto.x - 330, ponto.y - 330, 660, 660);
    }

    FITAS.forEach((f, i) => {
      const linhas = [];
      for (let n = 0; n < FIOS; n += 1) {
        const u = n / (FIOS - 1) - 0.5;
        const linha = [];
        for (let x = -PASSO; x <= W + PASSO; x += PASSO) linha.push(x, altura(f, x, u));
        linhas.push(linha);
      }
      // o corpo da fita, bem leve
      c.beginPath();
      const [a, b] = [linhas[0], linhas[FIOS - 1]];
      for (let p = 0; p < a.length; p += 2) c.lineTo(a[p], a[p + 1]);
      for (let p = b.length - 2; p >= 0; p -= 2) c.lineTo(b[p], b[p + 1]);
      c.closePath();
      c.globalAlpha = 0.07;
      c.fillStyle = cores[i];
      c.fill();
      // os fios
      c.strokeStyle = cores[i];
      linhas.forEach((linha, n) => {
        const meio = 1 - Math.abs(n / (FIOS - 1) - 0.5) * 1.5;
        const forte = n % 7 === 3;
        c.globalAlpha = forte ? 0.95 : 0.2 + meio * 0.42;
        c.lineWidth = forte ? 1.9 : 1;
        c.beginPath();
        for (let p = 0; p < linha.length; p += 2) c.lineTo(linha[p], linha[p + 1]);
        c.stroke();
      });
      // brilhos correndo pela fita
      c.globalAlpha = 1;
      const volta = W + 240;
      for (let q = 0; q < 3; q += 1) {
        const anda = t * 130 * Math.sign(f.vel) + (q * volta) / 3 + f.fase * 90;
        const x = (((anda % volta) + volta) % volta) - 120;
        const tam = 26 + 12 * Math.sin(t * 3 + q * 2 + i);
        c.drawImage(brilho, x - tam, altura(f, x, ((q - 1) * 7) / (FIOS - 1)) - tam, tam * 2, tam * 2);
      }
    });

    c.fillStyle = '#d19c2a';
    for (const q of po) {
      q.y -= q.v * dt;
      if (q.y < -6) {
        q.y = H + 6;
        q.x = Math.random() * W;
      }
      c.globalAlpha = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2 + q.f));
      c.beginPath();
      c.arc(q.x + Math.sin(t * 0.8 + q.f) * 12, q.y, q.r, 0, 6.28);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  mede();
  new ResizeObserver(() => {
    if (secao.clientWidth !== W || secao.clientHeight !== H) mede();
  }).observe(secao);
  if (reduceMotion) return;

  const move = (cx, cy) => {
    const r = secao.getBoundingClientRect();
    if (!mouse.dentro && forca < 0.02) Object.assign(ponto, { x: cx - r.left, y: cy - r.top });
    Object.assign(mouse, { x: cx - r.left, y: cy - r.top, dentro: true });
  };
  const sai = () => {
    mouse.dentro = false;
  };
  secao.addEventListener('pointermove', (e) => move(e.clientX, e.clientY), { passive: true });
  secao.addEventListener('touchmove', (e) => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  secao.addEventListener('pointerleave', sai);
  secao.addEventListener('touchend', sai, { passive: true });
  secao.addEventListener('pointerdown', (e) => {
    move(e.clientX, e.clientY);
    ondas.push({ x: mouse.x, y: mouse.y, t: 0 });
  }, { passive: true });

  let visto = false;
  let antes = 0;
  const intervalo = lowPower ? 30 : 0; // no celular, 30 desenhos por segundo bastam para as fitas
  const quadro = (agora) => {
    if (!visto) return;
    requestAnimationFrame(quadro);
    if (agora - antes < intervalo) return;
    const dt = Math.max(0, Math.min(0.05, (agora - antes) / 1000));
    antes = agora;
    desenha(dt);
  };
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    if (!visto || era) return;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }).observe(secao);
}

/** Uma estrelinha de quatro pontas com um clarão em volta. */
function desenhaBrilho() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d');
  const luz = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  luz.addColorStop(0, 'rgba(255, 224, 140, .95)');
  luz.addColorStop(0.3, 'rgba(240, 190, 70, .45)');
  luz.addColorStop(1, 'rgba(240, 190, 70, 0)');
  x.fillStyle = luz;
  x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#c8901c';
  x.beginPath();
  x.moveTo(64, 18);
  x.quadraticCurveTo(64, 64, 110, 64);
  x.quadraticCurveTo(64, 64, 64, 110);
  x.quadraticCurveTo(64, 64, 18, 64);
  x.quadraticCurveTo(64, 64, 64, 18);
  x.fill();
  return c;
}
