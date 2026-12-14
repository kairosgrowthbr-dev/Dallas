import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Cabeçalho sem fundo que encolhe ao rolar, link ativo conforme a seção na tela e o painel do menu. */
export function initNav() {
  const nav = document.getElementById('nav');
  if (nav) {
    const solid = () => nav.classList.toggle('is-solid', window.scrollY > 24);
    solid();
    window.addEventListener('scroll', solid, { passive: true });

    // o cabeçalho não tem fundo: sobre as partes brancas o nome troca para azul
    const marca = nav.querySelector('.nav__brand');
    let pedido = 0;
    const clareia = () => {
      pedido = 0;
      const r = marca.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const atras = document.elementsFromPoint(r.left + r.width / 2, y).find((el) => !nav.contains(el));
      const zona = atras?.closest('.claro');
      let claro = false;
      if (zona && !atras.closest('.clients__faixa, .case, .vid')) {
        const z = zona.getBoundingClientRect();
        // o começo e o fim dessa parte são as ondas azuis
        claro = !!atras.closest('.pjcta__card, .gkcall') || (y - z.top > 390 && z.bottom - y > 320);
      }
      nav.classList.toggle('is-claro', claro);
    };
    const agenda = () => {
      pedido ||= requestAnimationFrame(clareia);
    };
    clareia();
    window.addEventListener('scroll', agenda, { passive: true });
    window.addEventListener('resize', agenda);
  }

  document.querySelectorAll('[data-spy]').forEach((link) => {
    const section = document.getElementById(link.dataset.spy);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => link.classList.toggle('is-active', self.isActive),
    });
  });

  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (!burger || !menu) return;
  const icon = burger.querySelector('use');
  const small = window.matchMedia('(max-width: 900px)');
  const set = (open) => {
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    icon.setAttribute('href', open ? '#i-x' : '#i-menu');
    // no celular o menu cobre a tela, então a página para de rolar
    document.body.style.overflow = open && small.matches ? 'hidden' : '';
  };
  burger.addEventListener('click', () => set(menu.hidden));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hidden) return;
    set(false);
    burger.focus();
  });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target) && !burger.contains(e.target)) set(false);
  });
}
