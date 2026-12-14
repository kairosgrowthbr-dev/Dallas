/** Serra Gaúcha: o nome da cidade sobe de trás da igreja quando o banner aparece. */
export function initCanela() {
  const banner = document.getElementById('serra');
  if (!banner) return;
  const olho = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      banner.classList.add('is-acesa');
      olho.disconnect();
    },
    { threshold: 0.3 },
  );
  olho.observe(banner);
}
