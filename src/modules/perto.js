/** Chama `faz` uma vez só, quando o elemento está chegando na tela: o que está longe não pesa na entrada. */
export function quandoPerto(alvo, faz, margem = 900) {
  if (!alvo) return;
  const olho = new IntersectionObserver((vistos) => {
    if (!vistos.some((v) => v.isIntersecting)) return;
    olho.disconnect();
    faz();
  }, { rootMargin: `${margem}px 0px` });
  olho.observe(alvo);
}

/** Fora da tela as animações das seções param, para não gastar bateria nem processador. */
export function descansaLonge(secoes) {
  const olho = new IntersectionObserver((vistos) => {
    vistos.forEach((v) => v.target.classList.toggle('esta-longe', !v.isIntersecting));
  }, { rootMargin: '150px 0px' });
  secoes.forEach((s) => olho.observe(s));
}
