/**
 * Abertura: o vídeo manda no resto. A palavra dourada do título troca junto com as
 * cenas, a luz do fundo acompanha as cores do vídeo e, no celular, o quadro anda para
 * a esquerda na cena em que a frase fica nesse canto.
 */

/* [segundo do vídeo, posição da palavra em #hero-rot]
   0 sites, 1 funis, 2 automações, 3 assistentes, 4 anúncios, 5 conversas */
const CENAS = [
  [0, 0],
  [2.2, 1],
  [4.3, 4], // "já fechou contrato"
  [7.1, 5], // a conversa na mesa
  [10.5, 3], // "nosso lar"
  [12.8, 1],
  [14.7, 4],
  [16.4, 0], // "Sites · Sistemas · Cardápios"
  [17.9, 2], // "Portfólios · Automações"
  [19.2, 3],
  [21.1, 4], // Canela
  [23.6, 1],
  [25.8, 5], // "na Serra Gaúcha"
  [28.2, 0],
  [30.6, 3], // Gramado
  [33, 1],
  [35.5, 4], // "todo o Brasil"
  [38.7, 2], // "na palma da sua mão"
  [41.6, 0], // "Precisou de um site?"
  [44, 5],
];
const FRASE_A_ESQUERDA = [7.1, 10.6];
const BOTAO_NO_VIDEO = [43.9, 46.2];
const entre = (t, [a, b]) => t >= a && t < b;

export function initAbertura({ reduceMotion = false, lowPower = false } = {}) {
  const hero = document.querySelector('.hero');
  const video = document.getElementById('hero-video');
  if (!hero || !video) return;
  const tela = document.getElementById('hero-tela');
  const toque = document.getElementById('hero-toque');
  const som = document.getElementById('hero-som');
  const luz = document.getElementById('hero-luz').getContext('2d');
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

  const ilumina = () => {
    if (video.readyState > 1) luz.drawImage(video, 0, 0, 32, 18);
  };

  som.addEventListener('click', () => {
    video.muted = !video.muted;
    som.setAttribute('aria-pressed', String(!video.muted));
    if (video.paused) video.play().catch(() => {});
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
    tela.classList.toggle('is-esquerda', entre(t, FRASE_A_ESQUERDA));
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
    if (visivel) video.play().catch(() => {});
    else video.pause();
  }).observe(hero);
}
