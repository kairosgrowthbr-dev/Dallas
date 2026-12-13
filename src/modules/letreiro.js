/**
 * "Onde nós ficamos": o letreiro da vitrine acende letra por letra e o
 * alfinete cai no mapa, uma vez só, quando cada um entra na tela.
 */
export function initLetreiro({ reduceMotion = false } = {}) {
  const sign = document.getElementById('casa-sign');
  const map = document.getElementById('casa-map');
  if (!sign || !map || reduceMotion || !('IntersectionObserver' in window)) return;

  // o texto inteiro continua disponível para leitores de tela
  const text = sign.textContent.trim();
  const full = document.createElement('span');
  full.className = 'casa__sr';
  full.textContent = text;
  const show = document.createElement('span');
  show.setAttribute('aria-hidden', 'true');
  let i = 0;
  text.split(/\s+/).forEach((word, n) => {
    if (n) show.append(' ');
    const p = document.createElement('span');
    p.className = 'p';
    [...word].forEach((ch) => {
      const l = document.createElement('span');
      l.className = 'l';
      l.style.setProperty('--i', i++);
      l.textContent = ch;
      p.append(l);
    });
    show.append(p);
  });
  sign.replaceChildren(full, show);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target === sign ? sign : map).classList.replace('is-off', 'is-on');
        io.unobserve(e.target);
      });
    },
    { threshold: 0.35 },
  );
  sign.classList.add('is-off');
  map.classList.add('is-off');
  io.observe(sign);
  io.observe(map.parentElement); // a faixa visível; o desenho é maior que ela
}
