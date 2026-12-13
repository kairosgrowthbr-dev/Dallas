/** Seção "Onde ficamos": o globo 3D carrega quando a seção chega perto e só anima enquanto está na tela. */
export function initGlobe({ reduceMotion = false, lowPower = false } = {}) {
  const root = document.getElementById('onde-ficamos');
  if (!root) return;
  const stage = root.querySelector('.globe__stage');
  const canvas = root.querySelector('.globe__canvas');
  let api = null;
  let loading = false;
  let visible = false;

  const load = () => {
    if (loading) return;
    loading = true;
    import('./globe3d.js')
      .then(({ initGlobe3d }) => {
        api = initGlobe3d({ stage, canvas, tags: [...root.querySelectorAll('.globe__tag')], reduceMotion, lowPower });
        if (!api) return;
        root.classList.add('is-3d');
        if (reduceMotion) api.frameOnce();
        else if (visible) api.start();
      })
      .catch(() => {});
  };

  new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '700px 0px' }).observe(root);
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (api && !reduceMotion) (visible ? api.start() : api.stop());
    },
    { threshold: 0.05 },
  ).observe(root);
}
