import { gsap } from 'gsap';

/**
 * Botões flutuantes: o cronômetro volta ao topo e o ponteiro dele marca o
 * quanto da página já foi lido; no celular, uma barra leva ao diagnóstico;
 * o botão do WhatsApp pode ser arrastado e volta para o canto quando solto.
 */
export function initFloating({ reduceMotion = false } = {}) {
  const top = document.getElementById('totop');
  const hand = document.getElementById('totop-hand');
  if (top) {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      top.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.9);
      if (hand) hand.setAttribute('transform', `rotate(${p * 360} 20 26)`);
    };
    window.addEventListener('scroll', () => {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    update();
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  // barra do diagnóstico no celular: depois do topo, e some quando uma chamada grande ou o rodapé está na tela
  const bar = document.getElementById('cta-bar');
  if (bar) {
    const blockers = new Set();
    let past = false;
    const sync = () => bar.classList.toggle('is-on', past && blockers.size === 0);
    window.addEventListener('scroll', () => {
      const p = window.scrollY > window.innerHeight * 0.8;
      if (p !== past) {
        past = p;
        sync();
      }
    }, { passive: true });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? blockers.add(e.target) : blockers.delete(e.target)));
      sync();
    });
    ['contato'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const footer = document.querySelector('.footer');
    if (footer) io.observe(footer);
  }

  const wa = document.getElementById('wa-float');
  if (!wa) return;
  // em celular baixo o WhatsApp cairia em cima dos botões da abertura: some enquanto eles estão ali
  const acoes = document.querySelector('.hero__actions');
  if (acoes) {
    let pedido = 0;
    const confere = () => {
      pedido = 0;
      if (window.scrollY > window.innerHeight * 1.5) {
        wa.classList.remove('is-fora'); // os botões já ficaram para trás
        return;
      }
      const a = acoes.getBoundingClientRect();
      const b = wa.getBoundingClientRect();
      wa.classList.toggle('is-fora', a.left < b.right && a.right > b.left && a.top < b.bottom + 8 && a.bottom > b.top - 8);
    };
    const agenda = () => {
      if (!pedido) pedido = requestAnimationFrame(confere);
    };
    window.addEventListener('scroll', agenda, { passive: true });
    window.addEventListener('resize', agenda);
    acoes.addEventListener('animationend', agenda);
    acoes.addEventListener('transitionend', agenda);
    agenda();
    setTimeout(agenda, 1500);
  }
  if (reduceMotion) return;
  let start = null;
  let moved = false;
  wa.addEventListener('pointerdown', (e) => {
    start = { x: e.clientX, y: e.clientY };
    moved = false;
    wa.setPointerCapture(e.pointerId);
    gsap.killTweensOf(wa);
  });
  wa.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!moved && Math.hypot(dx, dy) > 6) {
      moved = true;
      wa.classList.add('is-drag');
    }
    if (moved) gsap.set(wa, { x: dx, y: dy });
  });
  const release = () => {
    if (!start) return;
    start = null;
    wa.classList.remove('is-drag');
    if (moved) gsap.to(wa, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.45)' });
  };
  wa.addEventListener('pointerup', release);
  wa.addEventListener('pointercancel', release);
  wa.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      moved = false;
    }
  });
}
