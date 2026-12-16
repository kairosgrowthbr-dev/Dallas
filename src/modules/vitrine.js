import { t } from '../i18n.js';
import { initOuro } from './ouro.js';
import { quandoPerto } from './perto.js';

/**
 * "Quem já fechou com a gente": um cartão de vídeo por cliente, a Sigemec no meio, e o fundo dourado de ouro.js.
 * Cartão com data-video preenchido toca sem som enquanto está na tela e abre grande, com som, ao tocar.
 * [data-open="id"] abre a janela com o que foi criado para o cliente.
 */
export function initVitrine({ reduceMotion = false, lowPower = false } = {}) {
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
  quandoPerto(root, () => initOuro(root, { reduceMotion, lowPower }), 700);
}
