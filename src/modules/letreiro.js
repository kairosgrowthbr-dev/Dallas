/**
 * "Nossa Casa": o letreiro acende letra por letra, uma vez só, quando entra na tela.
 */
export function initLetreiro({ reduceMotion = false } = {}) {
  const sign = document.getElementById('casa-sign');
  if (!sign || reduceMotion || !('IntersectionObserver' in window)) return;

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
    ([e]) => {
      if (!e.isIntersecting) return;
      sign.classList.replace('is-off', 'is-on');
      io.disconnect();
    },
    { threshold: 0.35 },
  );
  sign.classList.add('is-off');
  io.observe(sign);
}
