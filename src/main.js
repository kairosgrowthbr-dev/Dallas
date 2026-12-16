import './styles/main.css';
import './styles/apps.css';
import './styles/claro.css';
import './styles/gente.css';
import './styles/final.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { siteConfig } from './config.js';
import { initContact } from './modules/contact.js';
import { runIntro } from './modules/intro.js';
import { initNav } from './modules/nav.js';
import { initAbertura } from './modules/abertura.js';
import { initReveals } from './modules/reveals.js';
import { initObras } from './modules/obras.js';
import { initVitrine } from './modules/vitrine.js';
import { initHalo } from './modules/halo.js';
import { initApps } from './modules/apps.js';
import { initMethod } from './modules/method.js';
import { initFinal } from './modules/final.js';
import { initFaq } from './modules/faq.js';
import { initFloating } from './modules/floating.js';
import { initDiag } from './modules/diag.js';
import { descansaLonge, quandoPerto } from './modules/perto.js';
import { initRolagem } from './modules/rolagem.js';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.matchMedia('(max-width: 900px)').matches;
const lowPower = mobile || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
const opts = { reduceMotion, lowPower };

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash || location.hash === '#diagnostico') window.scrollTo(0, 0);

initContact(siteConfig);
initNav();
initDiag(siteConfig, opts);
initRolagem(opts);
initFloating(opts);

// tudo que prepara a página acontece com a asa ainda parada, para nada disputar com o movimento dela
const { abriu, acabou } = runIntro(opts);
initReveals(opts);
initObras(opts);
initVitrine(opts);
initApps(opts);
initMethod({ ...opts, entrou: acabou });
initFaq(opts);

// o vídeo começa do zero, já dentro da asa
abriu.then(() => initAbertura(opts));

// os fundos desenhados na placa de vídeo só nascem depois da entrada e quando estão chegando
acabou.then(() => {
  quandoPerto(document.getElementById('time'), () => initHalo(opts));
  quandoPerto(document.getElementById('contato'), () => initFinal(opts));
  descansaLonge(document.querySelectorAll('main > *'));
  // as posições da página são medidas de novo com as letras e imagens no lugar;
  // true: se a pessoa estiver rolando, espera ela parar
  const remede = () => ScrollTrigger.refresh(true);
  document.fonts.ready.then(remede);
  if (document.readyState === 'complete') remede();
  else window.addEventListener('load', remede);
});
