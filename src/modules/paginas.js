/** O que só as páginas como-trabalhamos/ e projetos/ usam. */

/** A fila de sites da abertura é repetida uma vez, para a passagem não ter emenda. */
export function initCorrida() {
  document.querySelectorAll('.corrida ul').forEach((fila) => fila.append(...[...fila.children].map((el) => el.cloneNode(true))));
}

/** As telas (.janela e .celular--mini) só rolam enquanto estão visíveis. */
export function initRola({ reduceMotion = false } = {}) {
  if (reduceMotion) return;
  const olho = new IntersectionObserver((vistos) => vistos.forEach((v) => {
    v.target.classList.toggle('is-viva', v.isIntersecting);
    // o vídeo do site só toca enquanto a tela está à vista
    v.target.querySelectorAll('video').forEach((video) => (v.isIntersecting ? video.play().catch(() => {}) : video.pause()));
  }), { threshold: 0.3 });
  document.querySelectorAll('.janela, .celular--mini').forEach((el) => olho.observe(el));
}

/** A linha de luz que liga os passos acompanha a rolagem; a trilha do funil acende junto com o celular. */
export function initCaminho() {
  const caminho = document.getElementById('caminho');
  const passos = [...caminho.querySelectorAll('.passo')];
  let pedido = 0;
  const mede = () => {
    pedido = 0;
    const r = caminho.getBoundingClientRect();
    const ate = Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
    caminho.style.setProperty('--ate', ate.toFixed(4));
    passos.forEach((p) => {
      const c = p.getBoundingClientRect();
      p.classList.toggle('is-on', c.top + c.height / 2 < innerHeight * 0.7);
    });
  };
  const pede = () => {
    if (!pedido) pedido = requestAnimationFrame(mede);
  };
  addEventListener('scroll', pede, { passive: true });
  addEventListener('resize', pede);
  mede();

  const trilha = [...caminho.querySelectorAll('.trilha li')];
  caminho.addEventListener('passo', (e) => trilha.forEach((li, i) => li.classList.toggle('is-on', i <= e.detail)));
}
