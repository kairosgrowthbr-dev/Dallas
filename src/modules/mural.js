/** Vitrine de projetos: os cartões em vídeo só tocam enquanto estão na tela. */
export function initMural({ reduceMotion = false } = {}) {
  const stage = document.getElementById('mural');
  if (!stage || reduceMotion) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    { threshold: 0.2 }
  );
  stage.querySelectorAll('video').forEach((v) => io.observe(v));
}
