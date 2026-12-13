/** O botão "O que é o Grupo Kairos?": a cena inclina em 3D com o mouse e só anima enquanto está na tela. */
export function initThinking({ reduceMotion = false } = {}) {
  const root = document.getElementById('think');
  if (!root) return;
  const scene = root.querySelector('.think__scene');
  new IntersectionObserver(([e]) => root.classList.toggle('is-live', e.isIntersecting), { threshold: 0.15 }).observe(root);
  if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.addEventListener('pointermove', (e) => {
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
