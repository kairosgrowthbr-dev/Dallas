/**
 * "Como a Dalas trabalha": a asa, as mensagens em volta dela e o palco dos celulares andam juntos.
 * O passo da frente troca sozinho; clicar num passo, numa mensagem ou num celular do lado escolhe.
 */
// quanto cada passo fica na frente, o bastante para a cena do celular acontecer
const TEMPOS = [7600, 6500, 12500, 15000, 15000, 8000];

export function initMethod({ reduceMotion = false } = {}) {
  const palco = document.getElementById('palco');
  const ninho = document.getElementById('ninho');
  if (!palco || !ninho) return;
  const passos = [...palco.querySelectorAll('.palco__passos button')];
  const textos = [...palco.querySelectorAll('.palco__texto')];
  const celulares = [...palco.querySelectorAll('.palco__cels .celular')];
  const total = passos.length;

  let atual = 0;
  let relogio = 0;
  let visto = false;
  const mostra = (k) => {
    atual = (k + total) % total;
    [passos, textos].forEach((grupo) => grupo.forEach((el, j) => el.classList.toggle('is-on', j === atual)));
    celulares.forEach((el, j) => {
      // distância até o da frente, dando a volta: -2, -1, 0, 1, 2, 3
      let d = (j - atual + total) % total;
      if (d > total / 2) d -= total;
      el.style.cssText = `--d: ${d}; --a: ${Math.abs(d)}`;
    });
    celulares[atual].firstElementChild.dispatchEvent(new CustomEvent('recomeca'));
    palco.style.setProperty('--tempo', `${TEMPOS[atual]}ms`);
    ninho.dispatchEvent(new CustomEvent('acende', { detail: atual }));
    anda();
  };
  // só troca sozinho com esta parte na tela
  const anda = () => {
    clearTimeout(relogio);
    const vai = visto && !reduceMotion;
    palco.classList.toggle('is-andando', vai);
    if (vai) relogio = setTimeout(() => mostra(atual + 1), TEMPOS[atual]);
  };
  [passos, celulares, [...ninho.querySelectorAll('.msg')]].forEach((grupo) => {
    grupo.forEach((el, k) => el.addEventListener('click', () => mostra(k)));
  });
  // no celular, passar o dedo para o lado também troca
  let x = 0;
  palco.addEventListener('touchstart', (e) => {
    x = e.touches[0].clientX;
  }, { passive: true });
  palco.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (Math.abs(dx) > 50) mostra(atual + (dx < 0 ? 1 : -1));
  }, { passive: true });

  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
    anda();
  }, { threshold: 0.15 }).observe(palco.closest('section'));
  mostra(0);
}
