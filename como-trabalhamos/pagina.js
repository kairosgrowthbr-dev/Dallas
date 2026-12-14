import '../src/styles/pecas.css';
import './pagina.css';

// o exemplo de cada passo se monta quando chega na tela
const olho = new IntersectionObserver((vistos) => {
  vistos.forEach((v) => {
    if (!v.isIntersecting) return;
    v.target.classList.add('is-on');
    olho.unobserve(v.target);
  });
}, { threshold: 0.45 });
document.querySelectorAll('.passo').forEach((el) => olho.observe(el));
