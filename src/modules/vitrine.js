/**
 * "Quem já fechou com a gente": um celular por cliente. O da frente fica em pé no meio e a fala
 * dele aparece ao lado; os outros esperam inclinados atrás. Celular com data-video preenchido
 * toca sem som enquanto está na tela e abre grande, com som, ao tocar.
 * [data-open="id"] abre a janela com o que foi criado para o cliente.
 */
export function initVitrine({ reduceMotion = false } = {}) {
  const root = document.getElementById('depoimentos');
  if (!root) return;
  const videoDialog = root.querySelector('#video-dialog');
  const player = videoDialog.querySelector('video');
  const cels = [...root.querySelectorAll('.cel')];
  const falas = [...root.querySelectorAll('.fala')];
  const n = cels.length;
  let atual = 0;

  const mostra = (k) => {
    atual = (k + n) % n;
    cels.forEach((el, i) => {
      const d = ((i - atual + n + 1) % n) - 1;
      el.style.setProperty('--d', d);
      el.classList.toggle('is-on', d === 0);
    });
    falas.forEach((el, i) => el.classList.toggle('is-on', i === atual));
  };
  root.querySelector('[data-volta]').addEventListener('click', () => mostra(atual - 1));
  root.querySelector('[data-vai]').addEventListener('click', () => mostra(atual + 1));
  mostra(0);

  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const video = e.target.querySelector('video');
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
  });

  cels.forEach((el, i) => {
    const button = el.querySelector('.vid');
    const src = button.dataset.video;
    if (src) {
      const preview = document.createElement('video');
      Object.assign(preview, { src, muted: true, loop: true, playsInline: true, preload: 'metadata' });
      button.prepend(preview);
      button.classList.add('has-video');
      if (!reduceMotion) seen.observe(button);
    }
    button.addEventListener('click', () => {
      if (i !== atual) {
        mostra(i);
        return;
      }
      if (!src) return;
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
}
