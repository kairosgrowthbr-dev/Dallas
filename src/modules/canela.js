/**
 * Igreja de Canela: acende o letreiro quando o cartão aparece e vai trocando
 * sozinha a cor das luzes da torre, só enquanto está na tela.
 */
const CORES = ['ouro', 'azul', 'verde', 'rosa'];

export function initCanela({ reduceMotion }) {
  const cena = document.getElementById('canela');
  if (!cena) return;
  const imagens = cena.querySelectorAll('[data-cor]');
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
      if (!e.isIntersecting) return;
      cena.classList.add('is-acesa');
      if (!reduceMotion) relogio = setInterval(troca, 4200);
    },
    { threshold: 0.35 },
  ).observe(cena);
}
