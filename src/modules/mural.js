/** Vídeos de projetos e dos sites do grupo: só tocam enquanto estão na tela. */
export function initMural({ reduceMotion = false } = {}) {
  const videos = document.querySelectorAll('#mural video, .gk__tela video');
  if (!videos.length || reduceMotion) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    { threshold: 0.2 }
  );
  videos.forEach((v) => io.observe(v));
}
