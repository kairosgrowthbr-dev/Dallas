import { gsap } from 'gsap';
import { initSilk } from './hero-orbit.js';

/**
 * "Como a Dalas trabalha": a explicação acompanha a roda. A barra da peça da vez
 * enche e, no fim, passa para a próxima; dá para tocar numa peça, na barra ou na
 * própria roda. Com o mouse em cima do texto, espera a leitura.
 */
export function initMethod({ reduceMotion = false, lowPower = false } = {}) {
  const pecas = document.getElementById('pecas');
  const orbit = document.getElementById('orbit');
  if (!pecas || !orbit) return;
  const section = pecas.closest('.method');
  const textos = [...pecas.querySelectorAll('.peca')];
  const botoes = [...pecas.querySelectorAll('button')];
  const chips = [...orbit.querySelectorAll('.onode')];

  const mostra = (k) => {
    textos.forEach((el, j) => el.classList.toggle('is-on', j === k));
    botoes.forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
    orbit.dispatchEvent(new CustomEvent('acende', { detail: k }));
  };
  botoes.forEach((b, k) => {
    b.addEventListener('click', () => mostra(k));
    b.addEventListener('animationend', () => mostra((k + 1) % botoes.length));
  });
  chips.forEach((c, k) => c.addEventListener('click', () => mostra(k)));

  // fundo: a seda do hero em resolução baixa (não no modo leve) e os raios, só com a seção na tela
  let visible = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  }).observe(section);
  // a explicação só anda com a roda ou o texto à vista
  section.classList.add('is-off');
  new IntersectionObserver(([e]) => section.classList.toggle('is-off', !e.isIntersecting), { threshold: 0.3 }).observe(section);

  const silkCanvas = document.getElementById('method-silk');
  const silk = silkCanvas && !lowPower && !reduceMotion ? initSilk(silkCanvas, 0.28) : null;
  if (!silk) return;
  let time = 40;
  let acc = 0;
  silk(time);
  silkCanvas.classList.add('is-on');
  gsap.ticker.add((_t, dt) => {
    if (!visible || document.hidden) return;
    acc += Math.min(dt || 16, 60) / 1000;
    if (acc < 1 / 30) return;
    time += acc;
    acc = 0;
    silk(time);
  });
}
