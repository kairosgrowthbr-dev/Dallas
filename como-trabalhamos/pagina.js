import '../src/styles/main.css';
import '../src/styles/apps.css';
import '../src/styles/claro.css';
import '../src/styles/paginas.css';
import { initApps } from '../src/modules/apps.js';
import { initObras } from '../src/modules/obras.js';
import { initCaminho, initCorrida, initRola } from '../src/modules/paginas.js';
import { initRolagem } from '../src/modules/rolagem.js';

const opts = { reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches };
initCorrida();
initApps(opts);
initCaminho();
initObras(opts);
initRola(opts);
initRolagem(opts);
