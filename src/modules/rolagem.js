import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Rolagem suave com o mouse e o touchpad (Lenis): a página desliza e vai parando, em vez de pular.
 * No celular e no tablet fica a rolagem do próprio aparelho, que já é suave.
 */
export function initRolagem({ reduceMotion }) {
  if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
  const lenis = new Lenis({
    lerp: 0.085,
    autoRaf: true,
    allowNestedScroll: true, // listas e janelas com rolagem própria continuam rolando
    // com a animação de abertura, o menu ou o diagnóstico abertos, a página está travada
    virtualScroll: () => document.body.style.overflow !== 'hidden' && document.documentElement.style.overflow !== 'hidden',
    prevent: (el) => el.tagName === 'DIALOG' || el.id === 'diag',
  });
  lenis.on('scroll', ScrollTrigger.update);

  // os links que levam a um ponto da página também deslizam (pelo teclado, o navegador cuida)
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || !e.detail || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = e.target.closest('a[href^="#"]')?.getAttribute('href').slice(1);
    const alvo = id && document.getElementById(id);
    if (!alvo) return;
    e.preventDefault();
    history.pushState(null, '', `#${id}`);
    lenis.scrollTo(alvo, { duration: 1.4 });
  });
}
