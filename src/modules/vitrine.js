import { t } from '../i18n.js';

/**
 * "Quem já fechou com a gente": um cartão de vídeo por cliente, a Sigemec no meio, e efeitos no fundo.
 * Cartão com data-video preenchido toca sem som enquanto está na tela e abre grande, com som, ao tocar.
 * [data-open="id"] abre a janela com o que foi criado para o cliente.
 */
export function initVitrine({ reduceMotion = false } = {}) {
  const root = document.getElementById('depoimentos');
  if (!root) return;
  const videoDialog = root.querySelector('#video-dialog');
  const player = videoDialog.querySelector('video');

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const video = e.target.querySelector('video');
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
  });
  root.querySelectorAll('.vid').forEach((button) => {
    const src = button.dataset.video;
    if (!src) return;
    const preview = document.createElement('video');
    Object.assign(preview, { src, muted: true, loop: true, playsInline: true, preload: 'metadata' });
    button.prepend(preview);
    button.classList.add('has-video');
    const etiqueta = button.querySelector('.vid__soon');
    etiqueta.textContent = t('Assistir');
    preview.addEventListener('loadedmetadata', () => {
      const s = Math.round(preview.duration);
      etiqueta.textContent += ` · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    });
    if (!reduceMotion) seen.observe(button);
    button.addEventListener('click', () => {
      player.src = src;
      videoDialog.showModal();
      player.play().catch(() => {});
    });
  });
  videoDialog.addEventListener('close', () => player.pause());

  root.querySelectorAll('[data-open]').forEach((button) => {
    button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
  });
  root.querySelectorAll('dialog').forEach((dialog) => {
    // fecha no × ou tocando fora da janela
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    });
  });
  if (reduceMotion) return;
  pontos(root.querySelector('#provas-pontos'));
}

/** Um mar de pontos em perspectiva, azul, dourado e verde: ondula sozinho e corre quando a pessoa rola a página. */
function pontos(tela) {
  const ctx = tela.getContext('2d');
  const cores = ['#2f6bff', '#6f9bff', '#e0ac3c', '#e8c46a', '#1fbf68', '#4b84ff'];
  let visto = false;
  let antes = 0;
  let t = 0;
  let rolagem = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const dt = Math.min(0.05, (agora - antes) / 1000);
    antes = agora;
    t += dt + Math.min(120, Math.abs(window.scrollY - rolagem)) * 0.004;
    rolagem = window.scrollY;
    const { width: w, height: h } = tela;
    ctx.clearRect(0, 0, w, h);
    const colunas = Math.round(Math.max(26, w / 26));
    for (let l = 0; l < 30; l += 1) {
      const perto = (l / 29) ** 1.5; // 0 lá no fundo, 1 na frente
      const base = h * (0.2 + 0.76 * perto);
      const abre = 1 + perto * 0.9;
      for (let c = 0; c < colunas; c += 1) {
        const f = c / (colunas - 1) - 0.5;
        const onda = Math.sin(f * 9 + l * 0.34 + t * 1.1) + Math.sin(f * 4.5 - l * 0.5 + t * 0.7);
        const x = w / 2 + f * w * 1.1 * abre;
        if (x < -8 || x > w + 8) continue;
        const r = (0.9 + perto * 2.5) * (1 + onda * 0.28);
        // a cor passeia pela onda
        const cor = Math.floor((((f + 0.5) * 3 + l * 0.05 + t * 0.12) % 1) * cores.length);
        ctx.globalAlpha = (0.25 + perto * 0.45) * (0.65 + onda * 0.175);
        ctx.fillStyle = cores[cor];
        ctx.beginPath();
        ctx.arc(x, base + onda * (10 + perto * 26), Math.max(0.4, r), 0, 6.3);
        ctx.fill();
      }
    }
    requestAnimationFrame(quadro);
  };
  const mede = () => {
    tela.width = tela.clientWidth;
    tela.height = tela.clientHeight;
  };
  mede();
  new ResizeObserver(mede).observe(tela);
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    if (!visto || era) return;
    antes = performance.now();
    rolagem = window.scrollY;
    requestAnimationFrame(quadro);
  }).observe(tela);
}
