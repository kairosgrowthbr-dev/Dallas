/**
 * Serra Gaúcha: acende o letreiro de Canela quando ele aparece, vai trocando sozinha
 * a cor das luzes da torre e toca o vídeo de Gramado, só enquanto estão na tela.
 */
const CORES = ['ouro', 'azul', 'verde', 'rosa'];

export function initCanela({ reduceMotion }) {
  const cena = document.getElementById('canela');
  if (!cena) return;
  const imagens = cena.querySelectorAll('[data-cor]');
  const video = cena.querySelector('video');
  let n = 0;
  let relogio = 0;

  const troca = () => {
    const antes = CORES[n];
    n = (n + 1) % CORES.length;
    imagens.forEach((img) => {
      img.classList.toggle('prev', img.dataset.cor === antes);
      img.classList.toggle('on', img.dataset.cor === CORES[n]);
    });
    cena.dataset.luz = CORES[n];
  };

  new IntersectionObserver(
    ([e]) => {
      clearInterval(relogio);
      if (!e.isIntersecting) {
        video.pause();
        return;
      }
      cena.classList.add('is-acesa');
      if (reduceMotion) return;
      relogio = setInterval(troca, 4200);
      video.play().catch(() => {});
    },
    { threshold: 0.3 },
  ).observe(cena);
}
