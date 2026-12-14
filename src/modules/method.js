/**
 * "Como a Dalas trabalha": a asa, as mensagens em volta dela e os cartões andam juntos. Um cartão por vez acende
 * a sua mensagem e vem para a frente da fila; as setas, o mouse, o toque ou o
 * teclado escolhem, e aí a volta espera.
 */
export function initMethod({ reduceMotion = false } = {}) {
  const trilho = document.getElementById('pecas');
  const ninho = document.getElementById('ninho');
  if (!trilho || !ninho) return;
  const secao = trilho.closest('section');
  const cartoes = [...trilho.children];
  const mensagens = [...ninho.querySelectorAll('.msg')];

  let atual = 0;
  let parado = false;
  const mostra = (k, rola = true) => {
    atual = (k + cartoes.length) % cartoes.length;
    cartoes.forEach((el, j) => el.classList.toggle('is-on', j === atual));
    ninho.dispatchEvent(new CustomEvent('acende', { detail: atual }));
    if (!rola) return;
    // só a fila anda de lado; a página fica onde está
    const el = cartoes[atual];
    const alvo = el.offsetLeft - (trilho.clientWidth - el.offsetWidth) / 2;
    trilho.scrollTo({ left: alvo, behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  cartoes.forEach((el, k) => {
    ['pointerenter', 'focus', 'click'].forEach((tipo) => el.addEventListener(tipo, () => {
      parado = true;
      mostra(k, tipo !== 'pointerenter');
    }));
    ['pointerleave', 'blur'].forEach((tipo) => el.addEventListener(tipo, () => {
      parado = false;
    }));
  });
  trilho.addEventListener('touchstart', () => {
    parado = true;
  }, { passive: true });
  mensagens.forEach((c, k) => c.addEventListener('click', () => mostra(k)));
  document.getElementById('srv-volta')?.addEventListener('click', () => mostra(atual - 1));
  document.getElementById('srv-vai')?.addEventListener('click', () => mostra(atual + 1));

  // a volta só anda com a parte na tela
  let visto = false;
  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
  }, { threshold: 0.35 }).observe(secao);
  if (!reduceMotion) {
    setInterval(() => {
      if (visto && !parado && !document.hidden) mostra(atual + 1);
    }, 3600);
  }
}
