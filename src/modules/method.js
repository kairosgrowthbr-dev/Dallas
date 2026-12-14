import { t } from '../i18n.js';

/**
 * "Como a Dalas trabalha", em duas partes. Em cima, o mapa: a lista "Qual é o seu objetivo?" e a
 * teia em 3D (src/modules/teia.js, que só é baixada quando a pessoa chega perto). Embaixo, o palco
 * com um celular por serviço. O botão Ver de cada objetivo desce até o palco já no serviço certo.
 */

/* o que o cliente diz em cada parada da aranha */
const FALAS = ['Vi o anúncio de vocês!', 'Gostei do site. É isso que eu procuro.', 'Escolhi este aqui. Como eu faço?', 'Oi! Quero comprar.', 'Que rápido, já me responderam!', 'Obrigado por lembrar. Vou fechar!'];
// quanto cada passo fica na frente do palco, o bastante para a cena do celular acontecer
const TEMPOS = [7600, 6500, 12500, 15000, 15000, 8000];

export function initMethod(opts = {}) {
  const palco = initPalco(opts);
  initMapa(opts, palco);
}

function initMapa({ reduceMotion = false, lowPower = false }, palco) {
  const mapa = document.getElementById('mapa');
  if (!mapa) return;
  const caixa = mapa.querySelector('.mapa__cena');
  const balao = mapa.querySelector('.mapa__balao');
  const placas = [...mapa.querySelectorAll('.mapa__no')];
  const metas = [...mapa.querySelectorAll('.meta')];
  let teia = null;
  let visto = false;
  let atual = 0;
  let relogio = 0;

  const marca = () => [placas, metas].forEach((g) => g.forEach((el, k) => el.classList.toggle('is-on', k === atual)));
  const fala = () => {
    balao.textContent = t(FALAS[atual]);
    balao.classList.remove('is-indo');
  };
  const vai = (k, espera = 3600) => {
    const mudou = k !== atual;
    atual = k;
    marca();
    if (!teia) {
      fala();
      return;
    }
    if (mudou) balao.classList.add('is-indo');
    teia.vai(k);
    agenda(espera);
  };
  const agenda = (espera) => {
    clearTimeout(relogio);
    mapa.dataset.espera = espera;
  };
  const chegou = () => {
    fala();
    clearTimeout(relogio);
    if (visto && !reduceMotion) relogio = setTimeout(() => vai((atual + 1) % 6), Number(mapa.dataset.espera) || 3600);
  };

  placas.forEach((el, k) => el.addEventListener('click', () => vai(k, 9000)));
  metas.forEach((el, k) => {
    el.querySelector('.meta__nome').addEventListener('click', () => vai(k, 9000));
    el.querySelector('.meta__ver').addEventListener('click', () => {
      vai(k, 9000);
      palco?.abre(k);
    });
  });

  // a parte 3D só é baixada quando a seção está chegando
  const perto = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    perto.disconnect();
    try {
      const { criaTeia } = await import('./teia.js');
      teia = criaTeia({ caixa, tela: mapa.querySelector('canvas'), placas, balao, logo: mapa.dataset.logo, aoChegar: chegou, reduceMotion, leve: lowPower });
      mapa.classList.add('is-3d');
      teia.liga(visto);
      teia.vai(atual);
    } catch (erro) {
      // sem WebGL: ficam a lista e as plaquinhas, paradas
      console.warn('Mapa em 3D indisponível:', erro.message);
    }
  }, { rootMargin: '700px' });
  perto.observe(mapa);
  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
    teia?.liga(visto);
    if (visto && teia) chegou();
    else clearTimeout(relogio);
  }, { threshold: 0.12 }).observe(caixa);
  marca();
  fala();
}

function initPalco({ reduceMotion = false }) {
  const palco = document.getElementById('palco');
  if (!palco) return null;
  const passos = [...palco.querySelectorAll('.palco__passos button')];
  const textos = [...palco.querySelectorAll('.palco__texto')];
  const celulares = [...palco.querySelectorAll('.palco__cels .celular')];
  const total = passos.length;

  let atual = 0;
  let relogio = 0;
  let visto = false;
  const mostra = (k) => {
    atual = (k + total) % total;
    [passos, textos].forEach((grupo) => grupo.forEach((el, j) => {
      el.classList.toggle('is-on', j === atual);
    }));
    celulares.forEach((el, j) => {
      // distância até o da frente, dando a volta: -2, -1, 0, 1, 2, 3
      let d = (j - atual + total) % total;
      if (d > total / 2) d -= total;
      el.style.cssText = `--d: ${d}; --a: ${Math.abs(d)}`;
    });
    celulares[atual].firstElementChild.dispatchEvent(new CustomEvent('recomeca'));
    palco.dataset.passo = atual;
    palco.style.setProperty('--tempo', `${TEMPOS[atual]}ms`);
    anda();
  };
  // só troca sozinho com esta parte na tela
  const anda = () => {
    clearTimeout(relogio);
    const vai = visto && !reduceMotion;
    palco.classList.toggle('is-andando', vai);
    if (vai) relogio = setTimeout(() => mostra(atual + 1), TEMPOS[atual]);
  };
  [passos, celulares].forEach((grupo) => grupo.forEach((el, k) => el.addEventListener('click', () => mostra(k))));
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
  }, { threshold: 0.3 }).observe(palco);
  mostra(0);
  return {
    abre(k) {
      mostra(k);
      palco.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    },
  };
}
