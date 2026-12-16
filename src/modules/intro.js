/**
 * Tela de carregamento: a asa e o nome da Dalas aparecem prontos (uma imagem só) e logo dão
 * lugar ao site. Tudo aqui é feito de opacidade e escala, que o celular anima sem esforço.
 *
 * Um toque, clique ou tecla pula. Aparece na primeira página da visita e quando a pessoa
 * recarrega; quem pediu menos movimento no aparelho entra direto no site.
 */
const FICA = 850; // a marca na tela, contando de quando ela aparece
const SAI = 420; // o mesmo tempo de .intro.is-saindo, em main.css
const LIMITE = 1600; // com internet ruim a imagem não segura a entrada

const espera = (ms) => new Promise((segue) => setTimeout(segue, ms));

/** Termina (resolve) quando a tela começa a sair: é a hora de o vídeo do início tocar. */
export async function runIntro({ reduceMotion }) {
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  const pronto = () => {
    root.classList.add('is-ready');
    try {
      sessionStorage.setItem('dalas-intro', '1');
    } catch (error) {
      /* sem storage: a abertura volta na próxima visita */
    }
  };
  if (!intro || root.classList.contains('no-intro') || reduceMotion) {
    intro?.remove();
    pronto();
    return;
  }

  intro.classList.add('is-vivo');
  document.body.style.overflow = 'hidden';
  const ouvintes = new AbortController();
  const pulou = new Promise((segue) => {
    const pula = (e) => e.key !== 'Tab' && segue();
    addEventListener('pointerdown', pula, { signal: ouvintes.signal });
    addEventListener('keydown', pula, { signal: ouvintes.signal });
  });
  const marca = intro.querySelector('img');
  const mostrada = async () => {
    await Promise.race([marca.decode().catch(() => {}), espera(LIMITE)]);
    // a imagem pode ter aparecido antes de este código chegar: esse tempo já conta
    const chegou = performance.getEntriesByName(marca.currentSrc)[0]?.responseEnd || performance.now();
    const pintou = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || performance.now();
    await espera(Math.max(0, Math.max(chegou, pintou) + FICA - performance.now()));
  };
  await Promise.race([mostrada(), pulou]);

  ouvintes.abort();
  intro.classList.add('is-saindo');
  document.body.style.overflow = '';
  pronto();
  setTimeout(() => intro.remove(), SAI);
}
