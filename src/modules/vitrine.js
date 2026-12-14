import { t } from '../i18n.js';

/**
 * "Quem já fechou com a gente": um cartão de vídeo por cliente, a Sigemec no meio, e a poeira de luz no fundo.
 * Cartão com data-video preenchido toca sem som enquanto está na tela e abre grande, com som, ao tocar.
 * [data-open="id"] abre a janela com o que foi criado para o cliente.
 */
export function initVitrine({ reduceMotion = false } = {}) {
  const root = document.getElementById('depoimentos');
  if (!root) return;
  // enquanto o fundo não é escolhido: ?fundo=1, 2 ou 3 no endereço troca a versão
  const escolha = new URLSearchParams(location.search).get('fundo');
  if (['1', '2', '3'].includes(escolha)) root.dataset.fundo = escolha;
  root.toggleAttribute('data-escuro', root.dataset.fundo !== '3'); // para o cabeçalho usar a logo certa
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
  poeira(root.querySelector('#provas-poeira'), root);
}

/** A poeira de luz: pontinhos dourados e azuis que sobem devagar e piscam, como no ar de um estúdio. */
function poeira(tela, root) {
  const ctx = tela.getContext('2d');
  const graos = Array.from({ length: 130 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() ** 3 * 2.8, v: 0.012 + Math.random() * 0.03, f: Math.random() * 6.3 }));
  let visto = false;
  let antes = 0;
  let t = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const dt = Math.min(0.05, (agora - antes) / 1000);
    antes = agora;
    t += dt;
    const { width: w, height: h } = tela;
    const claro = root.dataset.fundo === '3';
    ctx.clearRect(0, 0, w, h);
    graos.forEach((g, i) => {
      g.y = (g.y - g.v * dt + 1) % 1;
      ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.3 + g.f));
      ctx.fillStyle = i % 3 ? (claro ? '#d79e2f' : '#ffe6ad') : (claro ? '#3567e8' : '#a8c4ff');
      ctx.beginPath();
      ctx.arc(g.x * w + Math.sin(t * 0.5 + g.f) * 18, g.y * h, g.r, 0, 6.3);
      ctx.fill();
    });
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
    requestAnimationFrame(quadro);
  }).observe(tela);
}
