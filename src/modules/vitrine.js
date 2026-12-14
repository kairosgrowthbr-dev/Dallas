/**
 * "Quem já fechou com a gente": uma porta por empresa. Tocar numa porta abre ela e fecha as outras.
 * Porta com data-video preenchido toca sem som enquanto está na tela e abre grande, com som, ao tocar.
 * [data-open="id"] abre a janela com o que foi criado para o cliente.
 */
export function initVitrine({ reduceMotion = false } = {}) {
  const root = document.getElementById('depoimentos');
  if (!root) return;
  const videoDialog = root.querySelector('#video-dialog');
  const player = videoDialog.querySelector('video');
  const empresas = [...root.querySelectorAll('.empresa')];

  // o celular da porta fechada é só desenho: quem recebe o toque e o foco é a porta
  const abre = (aberta) => empresas.forEach((el) => {
    const on = el === aberta;
    el.classList.toggle('is-on', on);
    el.querySelector('.vid').tabIndex = on ? 0 : -1;
  });

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const video = e.target.querySelector('video');
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
  });

  empresas.forEach((el) => {
    const button = el.querySelector('.vid');
    const src = button.dataset.video;
    el.querySelector('.empresa__abre').addEventListener('click', () => {
      abre(el);
      button.focus({ preventScroll: true });
    });
    if (!src) return;
    const preview = document.createElement('video');
    Object.assign(preview, { src, muted: true, loop: true, playsInline: true, preload: 'metadata' });
    button.prepend(preview);
    button.classList.add('has-video');
    if (!reduceMotion) seen.observe(button);
    button.addEventListener('click', () => {
      player.src = src;
      videoDialog.showModal();
      player.play().catch(() => {});
    });
  });
  abre(empresas[0]);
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
}
