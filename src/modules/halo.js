/**
 * Em volta de "Quem cuida da sua conta": o mesmo clima da chamada final (seda e mostradores girando),
 * de leve e no claro. A chamada final continua em final.js, sem mudanças.
 */
const NS = 'http://www.w3.org/2000/svg';

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = 1.5 * (gl_FragCoord.xy - 0.5 * uRes) / max(min(uRes.x, uRes.y), uRes.y * 0.6);
  float t = uTime * 0.05;
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p * 1.5 + 2.6 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p * 1.5 + 2.6 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.1 + 2.2 * r);
  float folds = 0.5 + 0.5 * sin((f * 5.0 + r.x * 2.4 - q.y) * 3.14159);
  float silk = pow(smoothstep(0.35, 1.0, folds), 2.2) * smoothstep(0.25, 0.75, f);
  float sheen = pow(smoothstep(0.85, 1.0, folds), 6.0);
  // aparece nas bordas, some no meio e emenda sem risco em cima e embaixo
  float borda = 0.25 + 0.75 * smoothstep(0.12, 0.55, length((uv - 0.5) * vec2(1.0, 0.75)));
  float m = borda * smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.8, uv.y);
  vec3 col = vec3(0.949, 0.961, 0.988);
  col = mix(col, vec3(0.62, 0.72, 0.98), silk * m * 0.4);
  col = mix(col, vec3(0.95, 0.77, 0.38), sheen * m * 0.42);
  gl_FragColor = vec4(col, 1.0);
}`;

function riscos(svg, { r, count, long, every }) {
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const big = i % every === 0;
    const r2 = r - (big ? long : long * 0.4);
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', 500 + Math.sin(a) * r);
    line.setAttribute('y1', 500 - Math.cos(a) * r);
    line.setAttribute('x2', 500 + Math.sin(a) * r2);
    line.setAttribute('y2', 500 - Math.cos(a) * r2);
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('stroke-width', big ? 2.4 : 1.2);
    line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);
  }
}

export function initHalo({ reduceMotion = false, lowPower = false } = {}) {
  const secao = document.getElementById('time');
  if (!secao) return;
  riscos(secao.querySelector('.gente__anel--a'), { r: 490, count: 150, long: 30, every: 5 });
  riscos(secao.querySelector('.gente__anel--b'), { r: 490, count: 72, long: 20, every: 6 });

  const canvas = secao.querySelector('.gente__seda');
  let gl = null;
  try {
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  } catch (error) {
    gl = null;
  }
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(tipo);
    gl.shaderSource(sh, fonte);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');

  // resolução baixa: a seda é suave e assim custa pouco
  const escala = lowPower ? 0.3 : 0.45;
  let tempo = 7;
  const desenha = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, tempo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const mede = () => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * escala));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * escala));
    gl.viewport(0, 0, canvas.width, canvas.height);
    desenha();
  };
  new ResizeObserver(mede).observe(canvas);
  mede();
  canvas.classList.add('is-on');
  if (reduceMotion) return;

  let visto = false;
  let antes = 0;
  const quadro = (agora) => {
    if (!visto) return;
    if (agora - antes >= 33) {
      tempo += Math.min(agora - antes, 60) / 1000;
      antes = agora;
      desenha();
    }
    requestAnimationFrame(quadro);
  };
  new IntersectionObserver(([e]) => {
    const era = visto;
    visto = e.isIntersecting;
    if (!visto || era) return;
    antes = performance.now();
    requestAnimationFrame(quadro);
  }).observe(secao);
}
