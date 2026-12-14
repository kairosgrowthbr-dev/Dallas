/**
 * Vidro canelado, como o de uma vitrine: atrás dele passam luzes azul, celeste
 * e dourada. Elas passam sozinhas, acendendo e apagando de leve (a rolagem
 * não mexe nelas); o mouse acende um ponto.
 * Uma tela por parte com [data-vidro="claro" | "escuro"], parada enquanto a parte rola.
 */
const VERT = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime, uCana, uDark, uCalma;

float bola(vec2 p, vec2 c, float r) {
  float d = length(p - c) / (r * clamp(uRes.x / uRes.y, 0.5, 1.0)); // tela estreita, luz menor
  return exp(-d * d * 1.6);
}
void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float asp = uRes.x / uRes.y;

  // cada cana do vidro é uma lente: estica e inverte o que está atrás
  float k = p.x / uCana;
  float f = fract(k) - 0.5;
  float lente = f * (1.0 - 1.1 * f * f);
  vec2 q = p;
  q.x -= lente * uCana * 4.6;
  q.y += f * f * 0.22;

  // as luzes dão a volta na tela em uns 20 segundos
  float a = uTime * 0.31;
  vec2 m = vec2(asp * 0.5, 0.5);
  vec2 orb = vec2(asp * 0.52, 0.5);
  float azul = bola(q, m + orb * vec2(cos(a), sin(a * 1.1)), 0.62);
  float ceu = bola(q, m + orb * vec2(cos(a + 3.9), sin(a * 0.9 + 3.6)), 0.56);
  float ouro = bola(q, m + orb * vec2(cos(a + 2.1), sin(a + 2.3)), 0.54);
  float luz = bola(q, uMouse * vec2(asp, 1.0), 0.26);

  // cada cor acende e apaga no seu ritmo, de 5 a 7 segundos
  azul *= 0.78 + 0.22 * sin(uTime * 1.2);
  ceu *= 0.78 + 0.22 * sin(uTime * 0.95 + 2.1);
  ouro *= 0.8 + 0.2 * sin(uTime * 1.05 + 4.2);

  // azul e dourado não se misturam (viraria cinza): onde se encontram, fica branco
  float frio = max(azul, ceu);
  float choque = min(frio, ouro);
  azul = max(azul - choque, 0.0);
  ceu = max(ceu - choque, 0.0);
  ouro = max(ouro - choque, 0.0);

  // no meio, atrás do texto, as cores ficam mais leves
  float lado = mix(uCalma, 1.0, smoothstep(0.1, 0.46, abs(p.x / asp - 0.5)));
  float brilho = pow(abs(f) * 2.0, 5.0);

  vec3 claro = vec3(0.985, 0.99, 1.0);
  claro = mix(claro, vec3(1.0, 0.76, 0.2), ouro * 0.95 * lado);
  claro = mix(claro, vec3(0.36, 0.74, 1.0), ceu * 0.85 * lado);
  claro = mix(claro, vec3(0.07, 0.27, 1.0), azul * 0.95 * lado);
  claro = mix(claro, vec3(1.0, 0.88, 0.55), luz * 0.25 * lado);
  claro *= 1.0 - vec3(0.07, 0.05, 0.015) * smoothstep(0.0, 0.5, f);
  claro = mix(claro, vec3(1.0), brilho * 0.45);

  vec3 escuro = vec3(0.039, 0.082, 0.212);
  escuro += vec3(0.05, 0.24, 0.95) * azul * 0.85 * lado;
  escuro += vec3(0.08, 0.42, 0.8) * ceu * 0.55 * lado;
  escuro = mix(escuro, vec3(0.92, 0.62, 0.16), ouro * 0.7 * lado);
  escuro += vec3(0.5, 0.42, 0.25) * luz * 0.25 * lado;
  escuro *= 1.0 - 0.3 * smoothstep(-0.1, 0.5, f);
  escuro += brilho * vec3(0.05, 0.07, 0.13) * (0.4 + azul + ouro);

  vec3 cor = mix(claro, escuro, uDark);
  cor += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  gl_FragColor = vec4(cor, 1.0);
}`;

function monta(host, { reduceMotion, lowPower }) {
  const layer = document.createElement('div');
  layer.className = 'vidro';
  layer.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  layer.append(canvas);
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return; // sem WebGL fica o degradê do CSS
  const prog = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(tipo);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uRes', 'uMouse', 'uTime', 'uCana', 'uDark', 'uCalma'].map((n) => [n, gl.getUniformLocation(prog, n)]));
  host.prepend(layer);

  const escala = lowPower ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.25);
  const alvo = { x: 0.5, y: 0.5 };
  let x = 0.5;
  let y = 0.5;
  let raf = 0;
  let visto = false;
  let ultimo = 0;

  function tamanho() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * escala));
    canvas.height = Math.max(1, Math.round(h * escala));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    const canas = w < 700 ? 9 : Math.round(w / 96);
    gl.uniform1f(u.uCana, w / h / canas);
    gl.uniform1f(u.uCalma, w < 700 ? 0.2 : 0.3);
    gl.uniform1f(u.uDark, host.dataset.vidro === 'escuro' ? 1 : 0);
  }
  function desenha(t) {
    x += (alvo.x - x) * 0.05;
    y += (alvo.y - y) * 0.05;
    gl.uniform1f(u.uTime, t / 1000);
    gl.uniform2f(u.uMouse, x, y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // 30 quadros por segundo bastam para um movimento lento
  const anda = (t) => {
    if (t - ultimo > 30) {
      ultimo = t;
      desenha(t);
    }
    raf = visto ? requestAnimationFrame(anda) : 0;
  };

  tamanho();
  new ResizeObserver(() => {
    tamanho();
    desenha(ultimo);
  }).observe(canvas);
  if (reduceMotion) {
    desenha(0);
    return;
  }
  window.addEventListener('pointermove', (e) => {
    alvo.x = e.clientX / window.innerWidth;
    alvo.y = 1 - e.clientY / window.innerHeight;
  }, { passive: true });
  new IntersectionObserver(([e]) => {
    visto = e.isIntersecting;
    if (visto && !raf) raf = requestAnimationFrame(anda);
  }, { rootMargin: '120px' }).observe(host);
}

export function initVidro(opts = {}) {
  document.querySelectorAll('[data-vidro]').forEach((host) => monta(host, opts));
}
