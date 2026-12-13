/**
 * "Nossa Casa": a conversa do WhatsApp sendo digitada, tecla por tecla.
 * Os textos vêm do HTML (já traduzidos na build). Só roda enquanto está na tela;
 * com "reduzir movimento", a conversa fica parada e completa.
 */
export function initCasaChat({ reduceMotion = false } = {}) {
  const root = document.querySelector('#onde-ficamos .wa');
  if (!root || reduceMotion) return;
  const msgs = [...root.querySelectorAll('.wa__msg:not(.wa__dots)')];
  const dots = root.querySelector('.wa__dots');
  const typed = root.querySelector('.wa__typed');
  const send = root.querySelector('.wa__send');
  const keys = new Map([...root.querySelectorAll('[data-key]')].map((k) => [k.dataset.key, k]));
  let run = 0;

  const reset = () => {
    msgs.forEach((m) => m.classList.add('is-off'));
    dots.classList.remove('is-on');
    root.classList.remove('is-writing');
    typed.textContent = '';
  };

  async function play(id) {
    // espera e avisa se esta rodada ainda vale
    const wait = (ms) => new Promise((ok) => setTimeout(() => ok(id === run), ms));
    while (id === run) {
      reset();
      if (!(await wait(600))) return;
      for (const msg of msgs) {
        if (msg.classList.contains('wa__msg--out')) {
          for (const char of msg.textContent) {
            typed.textContent += char;
            // "é" acende a tecla "e"
            const key = keys.get(char.normalize('NFD')[0].toLowerCase());
            key?.classList.add('is-hit');
            const alive = await wait(45 + Math.random() * 70);
            key?.classList.remove('is-hit');
            if (!alive) return;
          }
          if (!(await wait(350))) return;
          send.classList.add('is-press');
          if (!(await wait(160))) return;
          send.classList.remove('is-press');
          typed.textContent = '';
        } else {
          if (!(await wait(500))) return;
          root.classList.add('is-writing');
          dots.classList.add('is-on');
          if (!(await wait(1300))) return;
          root.classList.remove('is-writing');
          dots.classList.remove('is-on');
        }
        msg.classList.remove('is-off');
        if (!(await wait(500))) return;
      }
      if (!(await wait(3800))) return;
    }
  }

  new IntersectionObserver(
    ([entry]) => {
      run += 1;
      if (entry.isIntersecting) play(run);
    },
    { threshold: 0.3 },
  ).observe(root);
}
