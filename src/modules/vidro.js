/**
 * Fundos que se mexem sozinhos, uma tela por parte com [data-vidro]:
 * "seda", fitas azuis, douradas e verdes ondulando sobre o marinho do site;
 * "escuro", vidro canelado com luzes azul, celeste e dourada passando por trás.
 * A tela fica parada enquanto a parte rola; o mouse acende um ponto.
 */
const VERT = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';
const VIDRO = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime, uCana, uCalma;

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

  vec3 escuro = vec3(0.039, 0.082, 0.212);
  escuro += vec3(0.05, 0.24, 0.95) * azul * 0.85 * lado;
  escuro += vec3(0.08, 0.42, 0.8) * ceu * 0.55 * lado;
  escuro = mix(escuro, vec3(0.92, 0.62, 0.16), ouro * 0.7 * lado);
  escuro += vec3(0.5, 0.42, 0.25) * luz * 0.25 * lado;
  escuro *= 1.0 - 0.3 * smoothstep(-0.1, 0.5, f);
  escuro += brilho * vec3(0.05, 0.07, 0.13) * (0.4 + azul + ouro);

  vec3 cor = escuro + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  gl_FragColor = vec4(cor, 1.0);
}`;

const SEDA = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime, uCalma;

// uma fita: borda viva embaixo, tecido que se desfaz para cima, com dobras finas
float fita(vec2 p, float base, float onda, float passo, float fase, float larg) {
  float t = uTime * 0.22;
  float y = base + onda * sin(p.x * passo + t + fase) + onda * 0.45 * sin(p.x * passo * 2.3 - t * 1.6 + fase * 2.0);
  float d = p.y - y;
  float dobra = 0.72 + 0.28 * sin(d * 46.0 + p.x * 5.0 + sin(p.x * 3.0 + t) * 2.0 + fase);
  float tecido = smoothstep(-0.006, 0.006, d) * exp(-max(d, 0.0) / larg) * dobra;
  return tecido * 0.8 + exp(-abs(d) * 240.0) * 0.7 + exp(-abs(d) * 14.0) * 0.16;
}
void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float asp = uRes.x / uRes.y;
  vec2 c = p - vec2(asp * 0.5, 0.5);
  vec2 q = vec2(c.x * 0.94 + c.y * 0.34, c.y * 0.94 - c.x * 0.34); // as fitas sobem na diagonal
  // atrás do texto, no meio, elas ficam mais leves
  float lado = mix(uCalma, 1.0, smoothstep(0.08, 0.48, abs(p.x / asp - 0.5)));

  vec3 cor = mix(vec3(0.045, 0.1, 0.27), vec3(0.06, 0.16, 0.42), smoothstep(0.9, 0.0, length(c / vec2(asp, 1.0))));
  cor += vec3(0.05, 0.3, 1.0) * fita(q, 0.34, 0.09, 1.9, 0.0, 0.2) * 0.85 * lado;
  cor += vec3(0.1, 0.45, 1.0) * fita(q, -0.1, 0.11, 1.5, 2.2, 0.16) * 0.7 * lado;
  cor = mix(cor, vec3(0.16, 0.72, 0.4), clamp(fita(q, -0.46, 0.08, 1.8, 4.0, 0.15) * 0.8 * lado, 0.0, 1.0));
  cor = mix(cor, vec3(1.0, 0.76, 0.32), clamp(fita(q, 0.12, 0.1, 1.7, 1.1, 0.1) * 0.85 * lado, 0.0, 1.0));
  cor = mix(cor, vec3(1.0, 0.8, 0.4), clamp(fita(q, -0.3, 0.1, 1.6, 5.2, 0.06) * 0.7 * lado, 0.0, 1.0));

  float m = length(p - uMouse * vec2(asp, 1.0));
  cor += vec3(0.5, 0.42, 0.25) * exp(-m * m * 14.0) * 0.16;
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
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, host.dataset.vidro === 'seda' ? SEDA : VIDRO]]) {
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
  const u = Object.fromEntries(['uRes', 'uMouse', 'uTime', 'uCana', 'uCalma'].map((n) => [n, gl.getUniformLocation(prog, n)]));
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
