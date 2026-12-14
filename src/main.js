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
import { initAsa } from './modules/asa.js';
import { initReveals } from './modules/reveals.js';
import { initMural } from './modules/mural.js';
import { initObras } from './modules/obras.js';
import { initVitrine } from './modules/vitrine.js';
import { initCasa } from './modules/casa.js';
import { initApps } from './modules/apps.js';
import { initMethod } from './modules/method.js';
import { initFinal } from './modules/final.js';
import { initFaq } from './modules/faq.js';
import { initFloating } from './modules/floating.js';
import { initDiag } from './modules/diag.js';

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
initFloating(opts);

// o vídeo começa do zero quando a animação da logo termina
runIntro(opts).then(() => initAbertura(opts));

document.fonts.ready.then(() => {
  initReveals(opts);
  initMural(opts);
  initObras(opts);
  initVitrine(opts);
  initCasa(opts);
  initAsa(opts);
  initApps(opts);
  initMethod(opts);
  initFinal(opts);
  initFaq(opts);
  ScrollTrigger.refresh();
});
window.addEventListener('load', () => ScrollTrigger.refresh());
