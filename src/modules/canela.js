/**
 * Cena de Canela: acende o letreiro quando a seção aparece e troca a cor das luzes
 * da catedral sozinha, até a pessoa escolher uma.
 */
const CORES = ['ouro', 'azul', 'verde', 'rosa'];

export function initCanela({ reduceMotion }) {
  const secao = document.getElementById('canela');
  if (!secao) return;
  const imagens = secao.querySelectorAll('[data-cor]');
  const botoes = secao.querySelectorAll('button[data-luz]');
  let atual = 'ouro';
  let relogio = 0;
  let escolheu = false;

  const acender = (cor) => {
    if (cor === atual) return;
    imagens.forEach((img) => {
      img.classList.toggle('prev', img.dataset.cor === atual);
      img.classList.toggle('on', img.dataset.cor === cor);
    });
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.luz === cor)));
    secao.dataset.luz = cor;
    atual = cor;
  };

  botoes.forEach((b) =>
    b.addEventListener('click', () => {
      escolheu = true;
      clearInterval(relogio);
      acender(b.dataset.luz);
    }),
  );

  new IntersectionObserver(
    ([e]) => {
      clearInterval(relogio);
      if (!e.isIntersecting) return;
      secao.classList.add('is-acesa');
      if (!reduceMotion && !escolheu) relogio = setInterval(() => acender(CORES[(CORES.indexOf(atual) + 1) % CORES.length]), 4200);
    },
    { threshold: 0.35 },
  ).observe(secao);
}
