/** O botão "Conheça o Grupo Kairos agora mesmo!": a cena 3D carrega quando a seção chega perto e só anima na tela. */
export function initThinking({ reduceMotion = false, lowPower = false } = {}) {
  const root = document.getElementById('think');
  if (!root) return;
  const scene = root.querySelector('.think__scene');
  const stage = root.querySelector('.think__stage');
  let api = null;
  let loading = false;
  let visible = false;

  const load = () => {
    if (loading) return;
    loading = true;
    import('./think3d.js')
      .then(({ initThink3d }) => {
        api = initThink3d({ stage, canvas: root.querySelector('.think__canvas'), text: root.querySelector('.think__bubble'), reduceMotion, lowPower });
        if (!api) return;
        root.classList.add('is-3d');
        if (reduceMotion) api.frameOnce();
        else if (visible) api.start();
      })
      .catch(() => {});
  };

  // começa a baixar o 3D um pouco antes da seção aparecer
  new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '600px 0px' }).observe(root);
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      root.classList.toggle('is-live', visible);
      if (api && !reduceMotion) (visible ? api.start() : api.stop());
    },
    { threshold: 0.1 },
  ).observe(root);

  // versão simples (sem WebGL): a cena inclina com o mouse
  if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.addEventListener('pointermove', (e) => {
    if (root.classList.contains('is-3d')) return;
    const r = root.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    scene.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`);
    scene.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
  });
  root.addEventListener('pointerleave', () => {
    scene.style.setProperty('--ry', '0deg');
    scene.style.setProperty('--rx', '0deg');
  });
}
