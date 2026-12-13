import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

/**
 * Alguém pensando, em 3D de verdade: um busto feito de milhares de pontos que
 * gira devagar e segue o mouse, com uma rede de neurônios acesa dentro da
 * cabeça (sinais correndo pelas ligações), três bolhas de vidro que crescem
 * até uma nuvem de pensamento. O texto do balão fica em HTML, por cima.
 */

// ---------- a forma do busto (campo de distância) ----------
const ell = (p, c, r) => {
  const x = (p.x - c[0]) / r[0];
  const y = (p.y - c[1]) / r[1];
  const z = (p.z - c[2]) / r[2];
  return (Math.hypot(x, y, z) - 1) * Math.min(r[0], r[1], r[2]);
};
const smin = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
function sdBust(p) {
  let d = ell(p, [-0.05, 0.4, 0], [0.86, 0.94, 0.74]); // crânio
  d = smin(d, ell(p, [0.3, -0.25, 0], [0.58, 0.66, 0.5]), 0.35); // rosto e maxilar
  d = smin(d, ell(p, [0.97, 0.02, 0], [0.2, 0.3, 0.15]), 0.18); // nariz
  d = smin(d, ell(p, [0.66, -0.72, 0], [0.24, 0.22, 0.24]), 0.2); // queixo
  const neck = Math.max(Math.hypot(p.x + 0.2, p.z) - 0.36, Math.max(p.y + 0.35, -1.5 - p.y));
  d = smin(d, neck, 0.25);
  d = smin(d, ell(p, [-0.2, -1.62, 0], [1.15, 0.42, 0.62]), 0.3); // ombros
  return d;
}

const POINT_VERT = /* glsl */ `
uniform float uTime;
uniform float uPR;
uniform float uSize;
attribute float aSeed;
attribute vec3 aN;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  // contorno aceso, como um holograma: pontos de lado brilham mais
  float rim = pow(1.0 - abs(dot(normalize(normalMatrix * aN), normalize(-mv.xyz))), 1.4);
  // os ombros somem para baixo, sem corte seco
  float fadeB = smoothstep(-2.0, -1.2, position.y);
  // uma faixa de luz sobe pelo busto, como o pensamento passando
  float band = fract(uTime * 0.16) * 3.8 - 1.9;
  float scan = smoothstep(0.32, 0.0, abs(position.y - band));
  float tw = 0.65 + 0.35 * sin(uTime * 2.0 + aSeed * 40.0);
  float k = clamp((position.y + 1.8) / 3.2, 0.0, 1.0);
  vec3 gold = vec3(0.96, 0.82, 0.5);
  vec3 green = vec3(0.45, 0.9, 0.62);
  vColor = mix(green, gold, k) + vec3(0.5) * scan;
  vAlpha = (0.5 + 0.5 * tw) * (0.3 + rim * 0.95 + scan * 0.9) * fadeB;
  gl_PointSize = uSize * uPR * (0.55 + aSeed * 0.7 + scan * 0.8 + rim * 0.5) * (0.4 + 0.6 * fadeB) / -mv.z;
}`;

const POINT_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor * (0.7 + a), a * a * vAlpha);
}`;

const GLOW_VERT = /* glsl */ `
uniform float uTime;
uniform float uPR;
uniform float uSize;
attribute float aSeed;
varying float vP;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vP = 0.45 + 0.55 * sin(uTime * 2.4 + aSeed * 30.0);
  gl_PointSize = uSize * uPR * (0.7 + vP * 0.7) / -mv.z;
}`;

const GLOW_FRAG = /* glsl */ `
varying float vP;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.14, 0.0, d);
  float halo = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vec3(1.0, 0.92, 0.7) * (core * 1.6 + halo * 0.5), (core + halo * halo * 0.75) * vP);
}`;

const GLASS_VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const GLASS_FRAG = /* glsl */ `
uniform float uAlpha;
uniform vec3 uColA;
uniform vec3 uColB;
varying vec3 vN;
varying vec3 vV;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  vec3 col = mix(uColA, uColB, f);
  gl_FragColor = vec4(col * (0.5 + f * 1.3), (0.1 + f * 0.62) * uAlpha);
}`;

function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function initThink3d({ stage, canvas, text, reduceMotion = false, lowPower = false }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }
  const PR = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.75);
  renderer.setPixelRatio(PR);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1.6, 0.1, 60);
  const world = new Group();
  scene.add(world);
  const rand = rng(1313);

  // ---------- busto de pontos ----------
  const head = new Group();
  head.position.set(-1.45, -0.55, 0);
  head.scale.setScalar(1.15);
  world.add(head);
  const N = lowPower ? 3600 : 7600;
  const pts = [];
  const nrm = [];
  const p = new Vector3();
  const q = new Vector3();
  const e = 0.01;
  for (let tries = 0; pts.length < N * 3 && tries < 1200000; tries++) {
    p.set(-1.3 + rand() * 2.7, -2.1 + rand() * 3.6, -0.85 + rand() * 1.7);
    if (Math.abs(sdBust(p)) < 0.014) {
      pts.push(p.x, p.y, p.z);
      q.set(sdBust(p.clone().add(new Vector3(e, 0, 0))) - sdBust(p.clone().add(new Vector3(-e, 0, 0))), sdBust(p.clone().add(new Vector3(0, e, 0))) - sdBust(p.clone().add(new Vector3(0, -e, 0))), sdBust(p.clone().add(new Vector3(0, 0, e))) - sdBust(p.clone().add(new Vector3(0, 0, -e)))).normalize();
      nrm.push(q.x, q.y, q.z);
    }
  }
  const pos = new Float32Array(pts.slice(0, N * 3));
  const seeds = new Float32Array(pos.length / 3).map(() => rand());
  const headGeo = new BufferGeometry();
  headGeo.setAttribute('aN', new Float32BufferAttribute(nrm.slice(0, N * 3), 3));
  headGeo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  headGeo.setAttribute('aSeed', new Float32BufferAttribute(seeds, 1));
  const uniforms = { uTime: { value: 0 }, uPR: { value: PR }, uSize: { value: lowPower ? 34 : 30 } };
  const shell = new Points(
    headGeo,
    new ShaderMaterial({ uniforms, vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending }),
  );
  shell.frustumCulled = false;
  head.add(shell);

  // ---------- rede de neurônios dentro da cabeça ----------
  const nodes = [];
  while (nodes.length < 24) {
    const q = new Vector3((rand() * 2 - 1) * 0.62, (rand() * 2 - 1) * 0.62, (rand() * 2 - 1) * 0.5);
    if (q.x * q.x / 0.38 + q.y * q.y / 0.38 + q.z * q.z / 0.25 < 1 && q.x + q.y * 0.2 < 0.55) nodes.push(q.add(new Vector3(-0.05, 0.4, 0)));
  }
  const edges = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => [a.distanceTo(b), j])
      .filter(([, j]) => j !== i)
      .sort((u, v) => u[0] - v[0])
      .slice(0, 2)
      .forEach(([, j]) => {
        if (!edges.some(([x, y]) => (x === i && y === j) || (x === j && y === i))) edges.push([i, j]);
      });
  });
  const seg = [];
  edges.forEach(([i, j]) => seg.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z));
  const netGeo = new BufferGeometry();
  netGeo.setAttribute('position', new Float32BufferAttribute(seg, 3));
  const net = new LineSegments(netGeo, new LineBasicMaterial({ color: 0xf1dca6, transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false }));
  head.add(net);

  const glowMat = new ShaderMaterial({
    uniforms: { uTime: uniforms.uTime, uPR: uniforms.uPR, uSize: { value: lowPower ? 150 : 130 } },
    vertexShader: GLOW_VERT,
    fragmentShader: GLOW_FRAG,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute('position', new Float32BufferAttribute(nodes.flatMap((n) => [n.x, n.y, n.z]), 3));
  nodeGeo.setAttribute('aSeed', new Float32BufferAttribute(nodes.map(() => rand()), 1));
  const nodePts = new Points(nodeGeo, glowMat);
  nodePts.frustumCulled = false;
  head.add(nodePts);

  // sinais correndo pelas ligações
  const SIG = 14;
  const sig = Array.from({ length: SIG }, () => ({ e: Math.floor(rand() * edges.length), t: rand(), v: 0.5 + rand() * 0.7, dir: rand() < 0.5 ? 1 : -1 }));
  const sigArr = new Float32Array(SIG * 3);
  const sigGeo = new BufferGeometry();
  sigGeo.setAttribute('position', new Float32BufferAttribute(sigArr, 3));
  sigGeo.setAttribute('aSeed', new Float32BufferAttribute(sig.map(() => rand()), 1));
  const sigPts = new Points(sigGeo, glowMat);
  sigPts.frustumCulled = false;
  head.add(sigPts);

  // ---------- bolhas de pensamento, em vidro ----------
  const glassMat = (a, b, alpha) =>
    new ShaderMaterial({
      uniforms: { uAlpha: { value: alpha }, uColA: { value: new Vector3(...a) }, uColB: { value: new Vector3(...b) } },
      vertexShader: GLASS_VERT,
      fragmentShader: GLASS_FRAG,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
  const sph = new SphereGeometry(1, 40, 28);
  const trail = [
    { x: -0.05, y: 0.7, z: 0.3, r: 0.13 },
    { x: 0.6, y: 1.2, z: 0.4, r: 0.22 },
    { x: 1.3, y: 1.75, z: 0.5, r: 0.34 },
  ].map((t) => {
    const m = new Mesh(sph, glassMat([0.95, 0.85, 0.55], [0.55, 1, 0.7], 1));
    m.position.set(t.x, t.y, t.z);
    m.userData = { ...t };
    m.scale.setScalar(t.r);
    world.add(m);
    return m;
  });
  const cloud = new Group();
  cloud.position.set(3.0, 2.3, 0.5);
  cloud.scale.setScalar(1.25);
  world.add(cloud);
  const puffs = [
    [0, 0, 0, 0.88],
    [-0.8, -0.1, 0.1, 0.58],
    [0.82, -0.05, 0, 0.62],
    [-0.35, 0.52, 0.1, 0.52],
    [0.42, 0.52, 0, 0.56],
    [0, -0.48, 0.1, 0.52],
    [1.3, -0.22, 0, 0.42],
    [-1.3, -0.22, 0, 0.4],
  ].map(([x, y, z, r], i) => {
    const m = new Mesh(sph, glassMat([0.5, 0.95, 0.65], [1, 0.9, 0.55], 0.95));
    m.position.set(x, y, z);
    m.scale.setScalar(r);
    m.userData = { r, ph: i * 0.8 };
    cloud.add(m);
    return m;
  });

  // ---------- tela ----------
  let W = 1;
  let H = 1;
  const look = new Vector3(0.95, 0.55, 0);
  function layout() {
    W = stage.clientWidth || 600;
    H = stage.clientHeight || 360;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const t = Math.tan((camera.fov * Math.PI) / 360);
    const dH = 6.9 / (2 * t);
    const dW = 8.8 / (2 * t * camera.aspect);
    camera.position.set(look.x, look.y, Math.max(dH, dW));
    camera.lookAt(look);
    camera.updateProjectionMatrix();
  }
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(stage);

  // o texto do balão fica no centro da nuvem
  const tmp = new Vector3();
  const tmp2 = new Vector3();
  function placeText() {
    if (!text) return;
    cloud.getWorldPosition(tmp);
    tmp2.copy(tmp).add(new Vector3(1.6, 0, 0));
    tmp.project(camera);
    tmp2.project(camera);
    const cx = (tmp.x * 0.5 + 0.5) * W;
    const cy = (-tmp.y * 0.5 + 0.5) * H;
    const hw = Math.abs((tmp2.x - tmp.x) * 0.5 * W);
    text.style.width = `${Math.round(hw * 1.55)}px`;
    text.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) translate(-50%, -50%)`;
  }

  // ---------- movimento ----------
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    const r = stage.getBoundingClientRect();
    ptr.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    ptr.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => {
    ptr.tx = 0;
    ptr.ty = 0;
  };
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
  }

  let raf = 0;
  let running = false;
  let last = performance.now();
  let t = 0;
  const A = new Vector3();
  const B = new Vector3();

  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    uniforms.uTime.value = t;
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;

    // o busto olha para a nuvem, balança de leve e acompanha o mouse
    head.rotation.y = -0.12 + Math.sin(t * 0.45) * 0.2 + ptr.x * 0.5;
    head.rotation.x = Math.sin(t * 0.6) * 0.03 + ptr.y * 0.12;
    head.position.y = -0.55 + Math.sin(t * 0.9) * 0.04;
    world.rotation.y = ptr.x * 0.12;
    world.rotation.x = ptr.y * 0.06;

    // sinais nas ligações
    for (let i = 0; i < SIG; i++) {
      const s = sig[i];
      s.t += dt * s.v * s.dir;
      if (s.t > 1 || s.t < 0) {
        s.e = Math.floor(rand() * edges.length);
        s.dir = rand() < 0.5 ? 1 : -1;
        s.t = s.dir > 0 ? 0 : 1;
      }
      const [a, b] = edges[s.e];
      A.copy(nodes[a]);
      B.copy(nodes[b]);
      A.lerp(B, s.t);
      sigArr[i * 3] = A.x;
      sigArr[i * 3 + 1] = A.y;
      sigArr[i * 3 + 2] = A.z;
    }
    sigGeo.attributes.position.needsUpdate = true;
    net.material.opacity = 0.32 + 0.2 * Math.sin(t * 2.2);

    // as bolhas crescem uma depois da outra, a nuvem respira
    trail.forEach((m, i) => {
      const k = 0.78 + 0.22 * Math.sin(t * 2.2 - i * 0.9);
      m.scale.setScalar(m.userData.r * k);
      m.position.y = m.userData.y + Math.sin(t * 1.3 + i) * 0.05;
    });
    cloud.position.y = 2.3 + Math.sin(t * 1.1) * 0.09;
    cloud.rotation.z = Math.sin(t * 0.5) * 0.02;
    puffs.forEach((m) => m.scale.setScalar(m.userData.r * (1 + 0.035 * Math.sin(t * 1.6 + m.userData.ph))));

    world.updateMatrixWorld(true);
    placeText();
    renderer.render(scene, camera);
    if (running && !reduceMotion) raf = requestAnimationFrame(frame);
  }

  return {
    start() {
      running = true;
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
    },
    destroy() {
      running = false;
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      renderer.dispose();
    },
    frameOnce() {
      frame(performance.now());
    },
  };
}
