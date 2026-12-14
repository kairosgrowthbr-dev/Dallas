import { gsap } from 'gsap';
import { initSilk } from './hero-orbit.js';

/**
 * "Como a Dalas trabalha": a roda e os cartões andam juntos. Um cartão por vez acende
 * a sua peça na roda; o mouse, o toque ou o teclado escolhem, e aí a volta espera.
 */
export function initMethod({ reduceMotion = false, lowPower = false } = {}) {
  const pecas = document.getElementById('pecas');
  const orbit = document.getElementById('orbit');
  if (!pecas || !orbit) return;
  const section = pecas.closest('.method');
  const cartoes = [...pecas.querySelectorAll('.peca')];
  const chips = [...orbit.querySelectorAll('.onode')];

  let atual = 0;
  let parado = false;
  const mostra = (k) => {
    atual = k;
    cartoes.forEach((el, j) => el.classList.toggle('is-on', j === k));
    orbit.dispatchEvent(new CustomEvent('acende', { detail: k }));
  };
  cartoes.forEach((el, k) => {
    ['pointerenter', 'focus', 'click'].forEach((tipo) => el.addEventListener(tipo, () => {
      parado = true;
      mostra(k);
    }));
    ['pointerleave', 'blur'].forEach((tipo) => el.addEventListener(tipo, () => {
      parado = false;
    }));
  });
  chips.forEach((c, k) => c.addEventListener('click', () => mostra(k)));

  // fundo: a seda do hero em resolução baixa (não no modo leve) e os raios, só com a seção na tela
  let visible = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  }).observe(section);
  // os raios do fundo param fora da tela
  new IntersectionObserver(([e]) => section.classList.toggle('is-off', !e.isIntersecting), { threshold: 0.1 }).observe(section);
  // a volta só anda com a seção na tela
  if (!reduceMotion) {
    setInterval(() => {
      if (visible && !parado && !document.hidden) mostra((atual + 1) % cartoes.length);
    }, 3600);
  }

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
