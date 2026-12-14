import { t } from '../i18n.js';

const W = 3340;
const H = 2160;
const CASA = { x: 1260, y: 790, width: 0, height: 0 };
const DESTINO = '-29.3618891,-50.8200083';

/**
 * "Onde nós ficamos": a pessoa escolhe de onde vem, o mapa se afasta até caber
 * o caminho e a rota é desenhada até a porta. Tocar de novo volta para a Central.
 */
export function initMapa({ reduceMotion = false } = {}) {
  const view = document.getElementById('casa-mapa');
  if (!view) return;
  const chao = view.querySelector('.mapa__chao');
  const painel = view.parentElement.querySelector('.mapa__painel');
  const botoes = [...painel.querySelectorAll('[data-rota]')];
  const go = document.getElementById('mapa-go');
  const goText = go.querySelector('span');
  const casaHref = go.href;
  let atual = null;

  function enquadra() {
    const vw = view.clientWidth;
    const vh = view.clientHeight;
    if (!vw) return;
    const sobre = getComputedStyle(painel).position === 'absolute';
    const esq = sobre ? painel.offsetLeft + painel.offsetWidth + 84 : 56;
    const dir = sobre ? 84 : atual ? 34 : 50;
    const cima = sobre ? 150 : 104;
    const baixo = sobre ? 60 : 34;
    const b = atual ? document.getElementById(`rota-${atual}`).getBBox() : CASA;
    const livreW = vw - esq - dir;
    const livreH = vh - cima - baixo;
    const max = sobre ? 1.8 : 1.5;
    const min = Math.max(vw / W, vh / H);
    const z = Math.max(min, Math.min(max, livreW / (b.width || 1), livreH / (b.height || 1)));
    const prende = (v, tela, mapa) => Math.min(0, Math.max(tela - mapa * z, v));
    const x = prende(esq + livreW / 2 - (b.x + b.width / 2) * z, vw, W);
    const y = prende(cima + livreH / 2 - (b.y + b.height / 2) * z, vh, H);
    chao.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${z.toFixed(4)})`;
    chao.style.setProperty('--z', z.toFixed(4));
    view.classList.toggle('is-longe', z < 1.1);
  }

  function escolhe(id) {
    atual = id === atual ? null : id;
    let origem = '';
    botoes.forEach((b) => {
      const on = b.dataset.rota === atual;
      b.setAttribute('aria-pressed', String(on));
      if (on) origem = b.dataset.de;
      document.getElementById(`rota-${b.dataset.rota}`).classList.toggle('is-on', on);
      view.querySelector(`[data-lugar="${b.dataset.rota}"]`).classList.toggle('is-on', on);
    });
    go.href = origem
      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origem)}&destination=${encodeURIComponent(DESTINO)}&travelmode=walking`
      : casaHref;
    goText.textContent = t(origem ? 'Abrir este caminho' : 'Ver onde fica a Central');
    chao.classList.add('is-viva');
    enquadra();
    // no celular o mapa fica acima da lista: traz de volta se ele saiu da tela
    if (atual && view.getBoundingClientRect().top < 60) {
      const top = window.scrollY + view.getBoundingClientRect().top - 84;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }
  botoes.forEach((b) => b.addEventListener('click', () => escolhe(b.dataset.rota)));

  let largura = 0;
  new ResizeObserver(() => {
    if (view.clientWidth === largura) return;
    largura = view.clientWidth;
    chao.classList.remove('is-viva');
    enquadra();
  }).observe(view);

  const copiar = document.getElementById('mapa-copiar');
  const rotulo = copiar.textContent;
  let volta;
  copiar.addEventListener('click', async () => {
    let msg = 'Endereço copiado';
    try {
      await navigator.clipboard.writeText(copiar.dataset.texto);
    } catch {
      msg = copiar.dataset.texto; // sem permissão para copiar: mostra o endereço
    }
    copiar.textContent = t(msg);
    clearTimeout(volta);
    volta = setTimeout(() => (copiar.textContent = rotulo), 3000);
  });
}
