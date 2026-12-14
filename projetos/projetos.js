import '../src/styles/main.css';
import '../src/styles/apps.css';
import '../src/styles/claro.css';
import '../src/styles/paginas.css';
import { initCorrida, initRola } from '../src/modules/paginas.js';
import { initRolagem } from '../src/modules/rolagem.js';

const opts = { reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches };
initCorrida();
initRola(opts);
initRolagem(opts);
