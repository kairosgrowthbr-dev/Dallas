/**
 * A asa da Dalas feita de pontos de luz: eles chegam voando, formam a asa, e ela bate
 * devagar. O dourado é o contorno da logo, as pontas são azuis e a raiz é verde.
 * O mouse abre espaço entre os pontos, e a cada serviço uma onda de luz percorre a asa
 * e faíscas correm até a mensagem dele.
 */
const AZUL = [96, 154, 255];
const VERDE = [58, 205, 122];
const OURO = [244, 211, 132];
const RAIZ = { x: 0.95, y: 0.9 }; // de onde a asa bate, em fração da imagem

const mistura = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export function initAsa({ reduceMotion = false, lowPower = false } = {}) {
  const ninho = document.getElementById('ninho');
  const tela = document.getElementById('asa');
  const logo = ninho?.querySelector('.ninho__logo');
  const ctx = tela?.getContext('2d');
  if (!ctx || !logo) return;
  const mensagens = [...ninho.querySelectorAll('.msg')];

  let W = 0;
  let H = 0;
  let alt = 0; // altura da asa na tela
  let pontos = [];
  let faiscas = [];
  let t = 0;
  let nasceu = 0;
  let onda = -1;
  let visto = false;
  let raf = 0;
  let antes = 0;
  const mouse = { x: -999, y: -999 };

  function mede() {
    const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 2);
    W = tela.clientWidth;
    H = tela.clientHeight;
    tela.width = Math.round(W * dpr);
    tela.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    alt = W < 480 ? Math.min(H * 0.56, W * 0.85) : Math.min(H * 0.74, W * 0.62);
  }

  function semeia() {
    // lê a logo em tamanho pequeno: cada pixel cheio vira um ponto
    const h = lowPower ? 76 : 104;
    const w = Math.round((h * logo.naturalWidth) / logo.naturalHeight);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(logo, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    pontos = [];
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const i = (y * w + x) * 4;
        if (d[i + 3] < 130) continue;
        const fx = x / w;
        const fy = y / h;
        const longe = Math.min(1, Math.hypot(fx - RAIZ.x, fy - RAIZ.y) / 1.2);
        const ouro = d[i] > 105 && d[i] > d[i + 1] * 1.03;
        const cor = ouro ? OURO : mistura(VERDE, AZUL, Math.min(1, Math.max(0, (longe - 0.28) / 0.4)));
        const giro = Math.random() * Math.PI * 2;
        pontos.push({
          fx: fx + (Math.random() - 0.5) / w,
          fy: fy + (Math.random() - 0.5) / h,
          longe,
          cor: cor.join(','),
          r: (ouro ? 1.15 : 0.95) * (0.75 + Math.random() * 0.6),
          luz: (ouro ? 0.85 : 0.6) + Math.random() * 0.25,
          fase: Math.random() * 6.28,
          // de onde cada ponto vem voando
          ox: Math.cos(giro) * (0.6 + Math.random() * 0.7),
          oy: Math.sin(giro) * (0.6 + Math.random() * 0.7),
          espera: longe * 0.9 + Math.random() * 0.35,
        });
      }
    }
    // os da mesma cor juntos: troca menos de tinta por quadro
    pontos.sort((a, b) => (a.cor < b.cor ? -1 : 1));
  }

  const lugar = (p) => {
    const larg = (alt * logo.naturalWidth) / logo.naturalHeight;
    const bate = reduceMotion ? 0 : Math.sin(t * 1.5 - p.longe * 2.1);
    const forca = p.longe * p.longe;
    return [
      (W - larg) / 2 + p.fx * larg + bate * forca * alt * 0.035,
      (H - alt) / 2 + p.fy * alt - bate * forca * alt * 0.1,
    ];
  };

  function desenha(dt) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const escala = alt / 400;
    let tinta = '';
    for (const p of pontos) {
      let [x, y] = lugar(p);
      const chegada = reduceMotion ? 1 : Math.min(1, Math.max(0, (nasceu - p.espera) / 1.5));
      if (chegada === 0) continue;
      const falta = (1 - chegada) ** 3;
      if (falta) {
        const g = falta * 2.4;
        x += (p.ox * Math.cos(g) - p.oy * Math.sin(g)) * W * 0.6 * falta;
        y += (p.ox * Math.sin(g) + p.oy * Math.cos(g)) * H * 0.6 * falta;
      }
      const mx = x - mouse.x;
      const my = y - mouse.y;
      const md = Math.hypot(mx, my);
      if (md < 74) {
        const empurra = ((74 - md) / 74) ** 2 * 34;
        x += (mx / (md || 1)) * empurra;
        y += (my / (md || 1)) * empurra;
      }
      const brilho = onda < 0 ? 0 : Math.max(0, 1 - Math.abs(p.longe - onda) * 7);
      if (p.cor !== tinta) {
        tinta = p.cor;
        ctx.fillStyle = `rgb(${tinta})`;
      }
      ctx.globalAlpha = Math.min(1, (p.luz + 0.15 * Math.sin(t * 2 + p.fase) + brilho * 0.6) * chegada);
      const s = p.r * escala * (2 + brilho * 1.8) + 0.5;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
    if (onda >= 0) {
      onda += dt * 1.3;
      if (onda > 1.3) onda = -1;
    }
    faiscas = faiscas.filter((f) => (f.t += dt / f.dura) < 1);
    for (const f of faiscas) {
      if (f.t < 0) continue;
      const e = f.t * f.t * (3 - 2 * f.t);
      const x = (1 - e) ** 2 * f.x0 + 2 * (1 - e) * e * f.cx + e * e * f.x1;
      const y = (1 - e) ** 2 * f.y0 + 2 * (1 - e) * e * f.cy + e * e * f.y1;
      ctx.fillStyle = `rgb(${f.cor})`;
      ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, f.t + 0.1));
      ctx.beginPath();
      ctx.arc(x, y, f.r, 0, 6.28);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function solta(k) {
    onda = 0;
    const m = mensagens[k];
    if (reduceMotion || nasceu < 2.4 || !m) return;
    const base = tela.getBoundingClientRect();
    const r = m.getBoundingClientRect();
    const x1 = r.left + r.width / 2 - base.left;
    const y1 = r.top + r.height / 2 - base.top;
    for (let i = 0; i < (lowPower ? 22 : 44); i += 1) {
      const p = pontos[Math.floor(Math.random() * pontos.length)];
      const [x0, y0] = lugar(p);
      faiscas.push({
        x0, y0, x1, y1,
        cx: (x0 + x1) / 2 + (Math.random() - 0.5) * 130,
        cy: (y0 + y1) / 2 + (Math.random() - 0.5) * 130,
        cor: p.cor, r: 0.9 + Math.random() * 1.7, t: -Math.random() * 0.5, dura: 0.7 + Math.random() * 0.4,
      });
    }
  }

  const quadro = (agora) => {
    const dt = Math.min(0.05, (agora - (antes || agora)) / 1000);
    antes = agora;
    t += dt;
    nasceu += dt;
    desenha(dt);
    raf = visto ? requestAnimationFrame(quadro) : 0;
  };

  function comeca() {
    mede();
    semeia();
    new ResizeObserver(() => {
      mede();
      if (reduceMotion || !visto) desenha(0);
    }).observe(tela);
    ninho.addEventListener('acende', (e) => {
      mensagens.forEach((m, j) => m.classList.toggle('is-lit', j === e.detail));
      solta(e.detail);
    });
    if (reduceMotion) {
      ninho.classList.add('is-vivo');
      desenha(0);
      return;
    }
    ninho.addEventListener('pointermove', (e) => {
      const r = tela.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    ninho.addEventListener('pointerleave', () => {
      mouse.x = -999;
    });
    new IntersectionObserver(([e]) => {
      visto = e.isIntersecting;
      if (!visto) return;
      ninho.classList.add('is-vivo');
      antes = 0;
      raf ||= requestAnimationFrame(quadro);
    }, { threshold: 0.2 }).observe(ninho);
  }
  if (logo.complete && logo.naturalWidth) comeca();
  else logo.addEventListener('load', comeca, { once: true });
}
