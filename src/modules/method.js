/**
 * "Como a Dalas trabalha", em duas partes. Em cima, uma coluna por serviço e a aranha em 3D andando
 * embaixo delas (src/modules/aranha.js, que só é baixada quando a pessoa chega perto). Embaixo, o palco
 * com um celular por serviço. O botão Ver de cada objetivo desce até o palco já no serviço certo.
 */

// quanto cada passo fica na frente do palco, o bastante para a cena do celular acontecer
const TEMPOS = [7600, 9500, 12500, 15000, 15000, 9800];

export function initMethod(opts = {}) {
  const palco = initPalco(opts);
  initMapa(opts, palco);
}

function initMapa({ reduceMotion = false, lowPower = false, entrou = Promise.resolve() }, palco) {
  const mapa = document.getElementById('mapa');
  if (!mapa) return;
  const metas = [...mapa.querySelectorAll('.meta')];
  let aranha = null;
  let visto = false;
  let atual = 0;

  const marca = (k) => {
    atual = k;
    metas.forEach((el, i) => el.classList.toggle('is-on', i === k));
  };
  const vai = (k) => {
    if (aranha) aranha.vai(k);
    else marca(k);
  };

  metas.forEach((el, k) => {
    el.querySelector('.meta__nome').addEventListener('click', () => vai(k));
    el.querySelector('.meta__ver').addEventListener('click', () => {
      vai(k);
      palco?.abre(k);
    });
  });

  // a parte 3D só é baixada quando a seção está chegando
  const perto = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    perto.disconnect();
    try {
      const { criaAranha } = await import('./aranha.js');
      aranha = await criaAranha({ caixa: mapa, tela: mapa.querySelector('canvas'), colunas: metas, chao: mapa.querySelector('.mapa__chao'), aoPassar: marca, reduceMotion, leve: lowPower });
      mapa.classList.add('is-3d');
      aranha.liga(visto);
    } catch (erro) {
      // sem WebGL: ficam as colunas, paradas
      console.warn('Aranha em 3D indisponível:', erro.message);
    }
  }, { rootMargin: '1600px' }); // cedo, para não engasgar na chegada
  // no celular ela fica logo abaixo do topo: espera o site entrar e assentar antes de montar
  entrou.then(() => setTimeout(() => perto.observe(mapa), 1400));
  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
    aranha?.liga(visto);
  }, { threshold: 0.12 }).observe(mapa);
  marca(atual);
}

function initPalco({ reduceMotion = false }) {
  const palco = document.getElementById('palco');
  if (!palco) return null;
  const passos = [...palco.querySelectorAll('.palco__passos button')];
  const textos = [...palco.querySelectorAll('.palco__texto')];
  const pedidos = [...palco.querySelectorAll('.palco__pedido')];
  const celulares = [...palco.querySelectorAll('.palco__cels .celular')];
  const total = passos.length;

  let atual = 0;
  let relogio = 0;
  let visto = false;
  const mostra = (k) => {
    atual = (k + total) % total;
    [passos, textos, pedidos].forEach((grupo) => grupo.forEach((el, j) => {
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
  // com o mouse em cima dos exemplos de sites, o palco espera
  const vitrine = palco.querySelector('.palco__vitrine');
  vitrine?.addEventListener('pointerenter', () => {
    clearTimeout(relogio);
    palco.classList.remove('is-andando');
  });
  vitrine?.addEventListener('pointerleave', () => anda());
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
