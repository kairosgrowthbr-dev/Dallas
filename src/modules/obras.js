/**
 * Vitrine dos sites: o da frente rola sozinho no computador e no celular, com pedaços dele
 * flutuando em volta; os outros esperam dos lados, em perspectiva, e a fila passa sozinha.
 * Setas, nomes, teclado, arrastar ou tocar num site do lado também trocam.
 */
const TEMPO = 2800; // cada site fica quase 3 segundos na frente (o mesmo tempo da rolagem em claro.css)

export function initObras({ reduceMotion = false } = {}) {
  const palco = document.getElementById('obras-palco');
  if (!palco) return;
  const secao = palco.closest('section');
  const sites = [...palco.querySelectorAll('.site')];
  const nomes = [...secao.querySelectorAll('.obras__nomes button')];
  const n = sites.length;
  let atual = 0;
  let visto = false;
  let parado = false;
  let passou = 0;
  let antes = 0;
  let arrastou = false;

  const mostra = (k) => {
    atual = (k + n) % n;
    passou = 0;
    sites.forEach((el, i) => {
      const d = ((i - atual + n + n / 2) % n) - n / 2;
      el.style.setProperty('--d', d);
      el.style.setProperty('--a', Math.abs(d));
      el.classList.toggle('is-frente', d === 0);
      el.classList.toggle('is-longe', Math.abs(d) > 2);
      // quem está atrás não recebe foco nem é lido
      el.querySelector('.site__abrir').tabIndex = d === 0 ? 0 : -1;
      el.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
    nomes.forEach((b, i) => b.setAttribute('aria-pressed', String(i === atual)));
    secao.style.setProperty('--tom', sites[atual].dataset.tom);
    secao.style.setProperty('--luz', sites[atual].dataset.luz);
    const fila = nomes[atual].parentElement;
    fila.scrollTo({ left: nomes[atual].offsetLeft - (fila.clientWidth - nomes[atual].offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  nomes.forEach((b, i) => b.addEventListener('click', () => mostra(i)));
  secao.querySelector('[data-volta]').addEventListener('click', () => mostra(atual - 1));
  secao.querySelector('[data-vai]').addEventListener('click', () => mostra(atual + 1));
  sites.forEach((el, i) => el.addEventListener('click', (e) => {
    if (i === atual && !arrastou) return;
    e.preventDefault();
    if (!arrastou) mostra(i);
  }));

  let x0 = null;
  palco.addEventListener('pointerdown', (e) => {
    x0 = e.clientX;
    arrastou = false;
  });
  window.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 46) return;
    arrastou = true;
    mostra(atual + (dx < 0 ? 1 : -1));
    setTimeout(() => {
      arrastou = false;
    }, 60);
  });
  window.addEventListener('pointercancel', () => {
    x0 = null;
  });
  palco.addEventListener('dragstart', (e) => e.preventDefault());
  palco.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduceMotion) return;
    const r = palco.getBoundingClientRect();
    palco.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    palco.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  // só espera com o mouse ou o foco no botão de abrir, para dar tempo de clicar
  palco.querySelectorAll('.site__nome').forEach((el) => {
    ['pointerenter', 'focusin'].forEach((tipo) => el.addEventListener(tipo, (e) => {
      parado = e.pointerType !== 'touch';
    }));
    ['pointerleave', 'focusout'].forEach((tipo) => el.addEventListener(tipo, () => {
      parado = false;
    }));
  });

  mostra(0);
  const quadro = (agora) => {
    if (!visto) return;
    if (!parado) passou += Math.min(1000, agora - antes); // pelo relógio: em aparelho lento o tempo é o mesmo
    antes = agora;
    secao.style.setProperty('--passou', (passou / TEMPO).toFixed(3));
    if (passou > TEMPO) mostra(atual + 1);
    requestAnimationFrame(quadro);
  };
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    secao.classList.toggle('is-viva', visto);
    if (visto && !era && !reduceMotion) {
      antes = performance.now();
      requestAnimationFrame(quadro);
    }
  }, { threshold: 0.3 }).observe(palco);
}
