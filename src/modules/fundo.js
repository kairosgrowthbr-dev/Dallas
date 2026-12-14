/**
 * Fundo em movimento: "penas" de luz (como a asa da Dalas) nas partes com
 * [data-fundo]. A rolagem desenha os fios, corre o brilho e move a asa.
 */
const FIOS = 9;

function asa(id) {
  let paths = '';
  for (let i = 0; i < FIOS; i++) {
    const d = `M-40 ${560 - i * 9}C${220 + i * 10} ${590 - i * 62} ${520 + i * 16} ${330 - i * 50} 1040 ${330 - i * 40}`;
    paths += `<path class="fio" pathLength="1" d="${d}" style="--i:${i}" />`;
    if (i % 3 === 1) paths += `<path class="brilho" pathLength="1" d="${d}" style="--i:${i}" />`;
  }
  return `<svg viewBox="0 0 1000 600" fill="none"><defs><linearGradient id="${id}" x1="0" y1="600" x2="1000" y2="0" gradientUnits="userSpaceOnUse"><stop class="a" /><stop class="b" offset="0.55" /><stop class="c" offset="1" /></linearGradient></defs><g stroke="url(#${id})">${paths}</g></svg>`;
}

export function initFundo({ reduceMotion = false } = {}) {
  const hosts = [...document.querySelectorAll('[data-fundo]')];
  const asas = [];
  hosts.forEach((host, h) => {
    const n = Number(host.dataset.fundo) || 1;
    const layer = document.createElement('div');
    layer.className = 'fundo';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div');
      el.className = `asa${(i + h) % 2 ? ' asa--esq' : ''}`;
      el.style.top = `${((i + 0.5) / n) * 100}%`;
      el.innerHTML = asa(`asa-${h}-${i}`);
      layer.append(el);
      asas.push({ el, host });
    }
    host.prepend(layer);
  });

  if (reduceMotion) {
    asas.forEach(({ el }) => el.style.setProperty('--p', '0.6'));
    return;
  }

  // 0 quando a parte entra por baixo, 1 quando sai por cima
  const andou = (el) => {
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height))).toFixed(4);
  };
  let pedido = 0;
  const pinta = () => {
    pedido = 0;
    asas.forEach(({ el }) => el.style.setProperty('--p', andou(el)));
    hosts.forEach((host) => host.style.setProperty('--rolou', andou(host)));
  };
  const pede = () => {
    pedido ||= requestAnimationFrame(pinta);
  };
  window.addEventListener('scroll', pede, { passive: true });
  window.addEventListener('resize', pede);
  pinta();
}
