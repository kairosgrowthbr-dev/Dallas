import { t } from '../i18n.js';

/**
 * "Quem já fechou com a gente": um cartão por empresa, a do meio em destaque, com luzes no fundo.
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
    etiqueta.textContent = t('Assistir depoimento');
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
  // no celular a fila começa na empresa do meio
  const fila = root.querySelector('.empresas');
  const meio = fila.querySelector('.empresa--sigemec');
  fila.scrollLeft = meio.offsetLeft - (fila.clientWidth - meio.offsetWidth) / 2;

  if (!reduceMotion) pontos(root.querySelector('#provas-pontos'));
}

/** Pontos de luz azuis, dourados e verdes que sobem devagar; só se mexem com a seção na tela. */
function pontos(tela) {
  const ctx = tela.getContext('2d');
  const cores = ['#ffffff', '#bcd2ff', '#f1dca6', '#8ff0b4'];
  const lista = Array.from({ length: 70 }, (_, i) => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 3.2, v: 0.02 + Math.random() * 0.05, f: Math.random() * 6.3, cor: cores[i % 4],
  }));
  let visto = false;
  let antes = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const dt = Math.min(0.05, (agora - antes) / 1000);
    antes = agora;
    const { width: w, height: h } = tela;
    ctx.clearRect(0, 0, w, h);
    lista.forEach((p) => {
      p.y -= p.v * dt;
      if (p.y < -0.02) p.y = 1.02;
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(agora / 900 + p.f);
      ctx.fillStyle = p.cor;
      ctx.beginPath();
      ctx.arc((p.x + Math.sin(agora / 4000 + p.f) * 0.012) * w, p.y * h, p.r, 0, 7);
      ctx.fill();
    });
    requestAnimationFrame(quadro);
  };
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    if (!visto || era) return;
    tela.width = tela.clientWidth;
    tela.height = tela.clientHeight;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }).observe(tela);
}
