/**
 * Abertura: o vídeo manda no resto. A palavra dourada do título troca junto com as
 * cenas, o título dá lugar à frase do vídeo que passa no mesmo canto e, no celular,
 * a luz do fundo acompanha as cores do vídeo.
 * O vídeo tenta começar com som. Os navegadores só deixam isso depois de um toque na página;
 * quando recusam, ele começa mudo e o som entra sozinho no primeiro toque, clique ou tecla.
 */

/* [segundo do vídeo, posição da palavra em #hero-rot]
   0 sites, 1 funis, 2 assistentes, 3 anúncios, 4 conversas */
const CENAS = [
  [0, 0],
  [2.2, 1],
  [4.3, 3], // "já fechou contrato"
  [7.1, 4], // a conversa na mesa
  [10.5, 2], // "nosso lar"
  [12.8, 1],
  [14.7, 3],
  [16.4, 0], // "Sites · Sistemas · Cardápios"
  [19.2, 2],
  [21.1, 3], // Canela
  [23.6, 1],
  [25.8, 4], // "na Serra Gaúcha"
  [28.2, 0],
  [30.6, 2], // Gramado
  [33, 1],
  [35.5, 3], // "todo o Brasil"
  [38.7, 2], // "na palma da sua mão"
  [41.6, 0], // "Precisou de um site?"
  [44, 4],
];
/* em tela larga sobra altura: estas cenas mostram o topo ou a base do vídeo */
const MENSAGEM_NO_TOPO = [0, 4.3];
const MENSAGEM_NA_BASE = [41.5, 60];
const FRASE_A_ESQUERDA = [7.1, 10.6];
const BOTAO_NO_VIDEO = [43.9, 46.2];
const entre = (t, [a, b]) => t >= a && t < b;

export function initAbertura({ reduceMotion = false, lowPower = false } = {}) {
  const hero = document.querySelector('.hero');
  const video = document.getElementById('hero-video');
  if (!hero || !video) return;
  const toque = document.getElementById('hero-toque');
  const som = document.getElementById('hero-som');
  const tecido = document.getElementById('hero-luz');
  const luz = tecido.getContext('2d');
  const palavras = [...document.getElementById('hero-rot').children];
  let atual = 0;
  let visivel = true;

  const mostra = (n) => {
    if (n === atual) return;
    const sai = palavras[atual];
    sai.classList.remove('is-on');
    sai.classList.add('is-out');
    setTimeout(() => sai.classList.remove('is-out'), 650);
    atual = n;
    palavras[n].classList.remove('is-out');
    palavras[n].classList.add('is-on');
  };

  // a luz só aparece no celular; no computador o vídeo já ocupa a tela toda. O desfoque é feito
  // encolhendo o quadro até poucos pontos e esticando de volta: um filtro de desfoque na tela
  // inteira, refeito a cada quadro do vídeo, travava o iPhone na entrada
  const mini = [[32, 18], [5, 7], [12, 18]].map(([w, h]) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    return x;
  });
  luz.imageSmoothingQuality = 'high';
  let acesa = false;
  const ilumina = () => {
    if (video.readyState < 2 || !tecido.offsetParent) return;
    let de = video;
    for (const x of mini) {
      x.drawImage(de, 0, 0, x.canvas.width, x.canvas.height);
      de = x.canvas;
    }
    // cada quadro entra por cima do anterior aos poucos, sem degraus
    luz.globalAlpha = acesa ? 0.45 : 1;
    luz.drawImage(de, 0, 0, tecido.width, tecido.height);
    luz.globalAlpha = 1;
    acesa = true;
  };

  let querSom = true; // vira falso quando a pessoa desliga o som pelo botão
  // celular nunca deixa começar com som: tentar e ser recusado só atrasa o vídeo
  const podeSom = () => !matchMedia('(pointer: coarse)').matches || navigator.userActivation?.hasBeenActive !== false;
  const mudo = (sim) => {
    video.muted = sim;
    som.setAttribute('aria-pressed', String(!sim));
  };
  const toca = async () => {
    mudo(!querSom || !podeSom());
    try {
      await video.play();
    } catch (e) {
      // NotAllowedError: o navegador ainda não deixa tocar com som
      if (e.name !== 'NotAllowedError' || video.muted) return;
      mudo(true);
      video.play().catch(() => {});
    }
  };
  som.addEventListener('click', () => {
    querSom = video.muted;
    toca();
  });
  const cine = initCine(video, () => {
    if (visivel && !reduceMotion) toca();
  });
  if (reduceMotion) {
    video.addEventListener('loadeddata', ilumina, { once: true });
    ilumina();
    return;
  }

  let ultimaLuz = 0;
  const quadro = (agora) => {
    if (video.paused) return;
    const t = video.currentTime;
    let cena = CENAS[0];
    for (const c of CENAS) if (t >= c[0]) cena = c;
    mostra(cena[1]);
    hero.classList.toggle('is-topo', entre(t, MENSAGEM_NO_TOPO));
    hero.classList.toggle('is-base', entre(t, MENSAGEM_NA_BASE));
    hero.classList.toggle('is-esquerda', entre(t, FRASE_A_ESQUERDA));
    toque.hidden = !entre(t, BOTAO_NO_VIDEO);
    if (agora - ultimaLuz > (lowPower ? 200 : 80)) {
      ultimaLuz = agora;
      ilumina();
    }
    requestAnimationFrame(quadro);
  };
  video.addEventListener('play', () => requestAnimationFrame(quadro));

  // se o navegador não deixar o vídeo tocar sozinho, a palavra continua trocando
  setInterval(() => {
    if (video.paused && visivel && !document.hidden) mostra((atual + 1) % palavras.length);
  }, 2400);

  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && !cine.open) toca();
    else video.pause();
  }).observe(hero);

  // o primeiro toque em qualquer lugar liga o som (os dois botões do vídeo cuidam do deles)
  const gestos = ['pointerup', 'keydown'];
  const primeiro = (e) => {
    if (e.key === 'Tab' || e.key === 'Escape') return;
    gestos.forEach((g) => removeEventListener(g, primeiro, true));
    if (e.target.closest?.('#hero-som, #hero-ver')) return;
    if (querSom && video.muted && visivel && !cine.open) toca();
  };
  gestos.forEach((g) => addEventListener(g, primeiro, true));
}

/** "Ver o vídeo": abre o vídeo inteiro, do começo, com som, controles e a luz dele em volta. */
function initCine(fundo, aoFechar) {
  const cine = document.getElementById('cine');
  const filme = cine.querySelector('video');
  const luz = cine.querySelector('canvas').getContext('2d');
  const brilha = () => {
    if (filme.paused || !cine.open) return;
    luz.drawImage(filme, 0, 0, 32, 18);
    setTimeout(brilha, 120);
  };
  filme.addEventListener('playing', brilha);

  const abre = (e) => {
    e.preventDefault();
    fundo.pause();
    if (!filme.src) filme.src = fundo.currentSrc || fundo.querySelector('source:last-of-type').src;
    filme.currentTime = 0;
    cine.showModal();
    filme.play().catch(() => {});
    // no celular, tela cheia e deitado quando o aparelho deixa (o iPhone já faz isso sozinho)
    if (matchMedia('(max-width: 900px) and (pointer: coarse)').matches && filme.requestFullscreen) {
      filme.requestFullscreen().then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
    }
  };
  // "Ver o vídeo" na abertura e "Conheça a Dalas" no cabeçalho e no menu
  document.querySelectorAll('#hero-ver, [data-ver-video]').forEach((el) => el.addEventListener('click', abre));
  cine.addEventListener('click', (e) => {
    if (e.target === cine || e.target.closest('.cine__x')) cine.close();
  });
  cine.addEventListener('close', () => {
    filme.pause();
    aoFechar();
  });
  filme.addEventListener('ended', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    cine.close();
  });
  return cine;
}
