/**
 * "Nossa casa": o nome DALAS, gigante atrás das fotos, anda de lado conforme a página rola,
 * e a foto da Central sobe um pouco sobre a da igreja.
 */
export function initCasa({ reduceMotion = false } = {}) {
  const secao = document.getElementById('onde-ficamos');
  const palavra = document.getElementById('lar-palavra');
  if (!secao || !palavra || reduceMotion) return;
  const central = secao.querySelector('.lar__central');
  let visto = false;
  let pedido = 0;
  const anda = () => {
    pedido = 0;
    const r = secao.getBoundingClientRect();
    // 0 quando a parte entra por baixo, 1 quando sai por cima
    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
    palavra.style.transform = `translate3d(${(12 - p * 20).toFixed(2)}%, 0, 0)`;
    if (central) central.style.transform = `translate3d(0, ${((0.5 - p) * 44).toFixed(1)}px, 0)`;
  };
  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
    if (visto) anda();
  }).observe(secao);
  window.addEventListener('scroll', () => {
    if (visto) pedido ||= requestAnimationFrame(anda);
  }, { passive: true });
}
