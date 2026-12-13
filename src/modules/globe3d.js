import { feature } from 'topojson-client';
import land from 'world-atlas/land-110m.json';
import {
  AdditiveBlending,
  FrontSide,
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Quaternion,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

/**
 * Globo 3D feito de pontos (só a terra, com os mapas do Natural Earth), girando
 * até a Serra Gaúcha, onde fica a base do Grupo Kairos: um pino com ondas de
 * radar, arcos de luz com cometas indo para o Brasil e para o exterior, névoa
 * de atmosfera e estrelas. Dá para arrastar para girar; solto, volta sozinho.
 */

const PIN = { lat: -29.37, lon: -50.81 }; // Canela, Serra Gaúcha (RS)
const DESTS = [
  { key: 'sp', lat: -23.55, lon: -46.63 },
  { key: 'ba', lat: -34.6, lon: -58.38 },
  { key: 'mi', lat: 25.76, lon: -80.19 },
  { key: 'li', lat: 38.72, lon: -9.14 },
];

const rad = (d) => (d * Math.PI) / 180;
const ll2v = (lat, lon, r = 1) => new Vector3(r * Math.cos(rad(lat)) * Math.sin(rad(lon)), r * Math.sin(rad(lat)), r * Math.cos(rad(lat)) * Math.cos(rad(lon)));

// ---------- terra: máscara a partir do mapa ----------
function landMask(W = 1024, H = 512) {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const g = cv.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#fff';
  const geo = feature(land, land.objects.land);
  const geoms = geo.type === 'FeatureCollection' ? geo.features.map((f) => f.geometry) : [geo.geometry || geo];
  geoms.forEach((gm) => {
    const polys = gm.type === 'Polygon' ? [gm.coordinates] : gm.coordinates;
    polys.forEach((poly) => {
      g.beginPath();
      poly.forEach((ring) => {
        ring.forEach(([lon, lat], i) => {
          const x = ((lon + 180) / 360) * W;
          const y = ((90 - lat) / 180) * H;
          if (i) g.lineTo(x, y);
          else g.moveTo(x, y);
        });
        g.closePath();
      });
      g.fill('evenodd');
    });
  });
  const data = g.getImageData(0, 0, W, H).data;
  return (lat, lon) => {
    const x = Math.min(W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * W)));
    const y = Math.min(H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * H)));
    return data[(y * W + x) * 4 + 3] > 128;
  };
}

const DOT_VERT = /* glsl */ `
uniform float uTime;
uniform float uPR;
uniform float uSize;
uniform vec3 uPin;
attribute float aSeed;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float facing = normalize(mat3(modelViewMatrix) * position).z;
  float front = smoothstep(-0.2, 0.4, facing);
  float dPin = distance(position, uPin);
  float near = smoothstep(0.62, 0.0, dPin);
  // onda de radar saindo do pino
  float wave = smoothstep(0.07, 0.0, abs(dPin - mod(uTime * 0.42, 1.9))) * smoothstep(1.9, 0.5, dPin);
  vec3 green = mix(vec3(0.3, 0.82, 0.56), vec3(0.4, 0.72, 0.85), aSeed);
  vec3 gold = vec3(1.0, 0.86, 0.52);
  vColor = mix(green, gold, near) + vec3(0.65, 0.6, 0.35) * wave;
  float tw = 0.75 + 0.25 * sin(uTime * 2.0 + aSeed * 60.0);
  vAlpha = mix(0.1, 1.0, front) * (0.85 + near * 0.5 + wave) * tw;
  gl_PointSize = uSize * uPR * (0.55 + aSeed * 0.5 + near * 0.6 + wave * 0.9) * mix(0.6, 1.0, front) / -mv.z;
}`;

const DOT_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(vColor * (0.8 + a * 0.6), a * vAlpha);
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
  vP = 0.6 + 0.4 * sin(uTime * 3.0 + aSeed * 20.0);
  gl_PointSize = uSize * uPR * (0.8 + vP * 0.5) / -mv.z;
}`;

const GLOW_FRAG = /* glsl */ `
varying float vP;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.12, 0.0, d);
  float halo = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.62) * (core * 1.7 + halo * 0.5), (core + halo * halo * 0.8) * vP);
}`;

const BODY_FRAG = /* glsl */ `
varying vec3 vN;
void main() {
  float f = pow(1.0 - abs(vN.z), 2.4);
  vec3 col = mix(vec3(0.02, 0.06, 0.05), vec3(0.18, 0.55, 0.4), f * 0.8);
  gl_FragColor = vec4(col, 0.86);
}`;
const BODY_VERT = /* glsl */ `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const ATMO_VERT = /* glsl */ `
varying vec3 vP;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vP = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const ATMO_FRAG = /* glsl */ `
varying vec3 vP;
void main() {
  float r = length(vP.xy);
  float i = pow(smoothstep(1.22, 0.99, r), 3.4) * smoothstep(0.7, 1.0, r);
  gl_FragColor = vec4(vec3(0.3, 0.95, 0.62) * i * 0.5, i * 0.5);
}`;

function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function initGlobe3d({ stage, canvas, tags = [], reduceMotion = false, lowPower = false }) {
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
  const camera = new PerspectiveCamera(30, 1, 0.1, 80);
  const rand = rng(77);
  const globe = new Group();
  scene.add(globe);

  const pinV = ll2v(PIN.lat, PIN.lon, 1);
  const uniforms = { uTime: { value: 0 }, uPR: { value: PR }, uSize: { value: lowPower ? 25 : 22 }, uPin: { value: pinV.clone() } };

  // ---------- corpo, atmosfera e linhas de grade ----------
  globe.add(
    new Mesh(
      new SphereGeometry(0.985, 64, 48),
      new ShaderMaterial({ vertexShader: BODY_VERT, fragmentShader: BODY_FRAG, transparent: true, depthWrite: false }),
    ),
  );
  const atmo = new Mesh(new SphereGeometry(1.22, 64, 48), new ShaderMaterial({ vertexShader: ATMO_VERT, fragmentShader: ATMO_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending, side: FrontSide }));
  scene.add(atmo);
  const grid = [];
  for (let lat = -60; lat <= 60; lat += 30) for (let lon = -180; lon < 180; lon += 4) grid.push(...ll2v(lat, lon, 1.002).toArray(), ...ll2v(lat, lon + 4, 1.002).toArray());
  for (let lon = -180; lon < 180; lon += 30) for (let lat = -88; lat < 88; lat += 4) grid.push(...ll2v(lat, lon, 1.002).toArray(), ...ll2v(lat + 4, lon, 1.002).toArray());
  const gridGeo = new BufferGeometry();
  gridGeo.setAttribute('position', new Float32BufferAttribute(grid, 3));
  globe.add(new LineSegments(gridGeo, new LineBasicMaterial({ color: 0x5fd0a0, transparent: true, opacity: 0.1, blending: AdditiveBlending, depthWrite: false })));

  // ---------- a terra, em pontos ----------
  const isLand = landMask();
  const NS = lowPower ? 12000 : 26000;
  const dots = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NS; i++) {
    const lat = (Math.asin(1 - (2 * (i + 0.5)) / NS) * 180) / Math.PI;
    const lon = ((((golden * i) % (Math.PI * 2)) * 180) / Math.PI) - 180;
    if (isLand(lat, lon)) dots.push(...ll2v(lat, lon, 1.004).toArray());
  }
  const dotGeo = new BufferGeometry();
  dotGeo.setAttribute('position', new Float32BufferAttribute(dots, 3));
  dotGeo.setAttribute('aSeed', new Float32BufferAttribute(Array.from({ length: dots.length / 3 }, () => rand()), 1));
  const land3d = new Points(dotGeo, new ShaderMaterial({ uniforms, vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending }));
  land3d.frustumCulled = false;
  globe.add(land3d);

  // ---------- o pino da base ----------
  const glowMat = new ShaderMaterial({
    uniforms: { uTime: uniforms.uTime, uPR: uniforms.uPR, uSize: { value: lowPower ? 90 : 78 } },
    vertexShader: GLOW_VERT,
    fragmentShader: GLOW_FRAG,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const glowPts = (vs) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(vs.flatMap((v) => v.toArray()), 3));
    g.setAttribute('aSeed', new Float32BufferAttribute(vs.map(() => rand()), 1));
    const pts = new Points(g, glowMat);
    pts.frustumCulled = false;
    return pts;
  };
  const pinTop = pinV.clone().multiplyScalar(1.2);
  globe.add(glowPts([pinTop]));
  const beam = new Line(new BufferGeometry().setFromPoints([pinV.clone().multiplyScalar(1.004), pinTop]), new LineBasicMaterial({ color: 0xf1dca6, transparent: true, opacity: 0.9, blending: AdditiveBlending }));
  globe.add(beam);
  const pinDot = new Mesh(new SphereGeometry(0.02, 20, 14), new MeshBasicMaterial({ color: 0xfff1c9 }));
  pinDot.position.copy(pinV).multiplyScalar(1.006);
  globe.add(pinDot);
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), pinV.clone().normalize());
  const rings = [0, 1, 2].map((i) => {
    const m = new Mesh(new RingGeometry(0.02, 0.026, 64), new MeshBasicMaterial({ color: 0xf1dca6, transparent: true, opacity: 0, side: DoubleSide, blending: AdditiveBlending, depthWrite: false }));
    m.position.copy(pinV).multiplyScalar(1.006);
    m.quaternion.copy(q);
    m.userData.ph = i / 3;
    globe.add(m);
    return m;
  });

  // ---------- arcos de luz com cometas ----------
  const arcs = DESTS.map((d) => {
    const b = ll2v(d.lat, d.lon, 1);
    const ang = pinV.angleTo(b);
    const h = 0.12 + 0.3 * (ang / Math.PI);
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const t = i / 72;
      const s = Math.sin(ang);
      const v = pinV.clone().multiplyScalar(Math.sin((1 - t) * ang) / s).add(b.clone().multiplyScalar(Math.sin(t * ang) / s));
      v.normalize().multiplyScalar(1.004 + h * Math.sin(Math.PI * t));
      pts.push(v);
    }
    globe.add(new Line(new BufferGeometry().setFromPoints(pts), new LineBasicMaterial({ color: 0xf1dca6, transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false })));
    globe.add(glowPts([b.clone().multiplyScalar(1.01)]));
    return { ...d, pts, b, t: rand(), v: 0.16 + rand() * 0.1 };
  });
  const cometArr = new Float32Array(arcs.length * 3);
  const cometGeo = new BufferGeometry();
  cometGeo.setAttribute('position', new Float32BufferAttribute(cometArr, 3));
  cometGeo.setAttribute('aSeed', new Float32BufferAttribute(arcs.map(() => rand()), 1));
  const comets = new Points(cometGeo, glowMat);
  comets.frustumCulled = false;
  globe.add(comets);

  // ---------- estrelas ----------
  const st = [];
  for (let i = 0; i < 420; i++) {
    const v = new Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(3.2 + rand() * 3);
    st.push(v.x, v.y, v.z);
  }
  const starGeo = new BufferGeometry();
  starGeo.setAttribute('position', new Float32BufferAttribute(st, 3));
  const stars = new Points(starGeo, new PointsMaterial({ color: 0xcfeadf, size: 0.014, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(stars);

  // ---------- tela ----------
  let W = 1;
  let H = 1;
  function layout() {
    W = stage.clientWidth || 560;
    H = stage.clientHeight || 560;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const tn = Math.tan((camera.fov * Math.PI) / 360);
    const d = Math.max(2.85 / (2 * tn), 2.85 / (2 * tn * camera.aspect));
    camera.position.set(0, 0, d);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(stage);

  // etiquetas em HTML presas aos pontos do globo
  const anchors = tags.map((el) => {
    const k = el.dataset.k;
    const dest = DESTS.find((d) => d.key === k);
    const off = { sp: 'translate(20px, 30%)', ba: 'translate(calc(-100% - 14px), 20%)' }[k] || 'translate(-50%, calc(-100% - 52px))';
    return { el, off, v: k === 'pin' ? pinV.clone().multiplyScalar(1.2) : ll2v(dest.lat, dest.lon, 1.03), nrm: k === 'pin' ? pinV.clone() : ll2v(dest.lat, dest.lon, 1) };
  });
  const tmp = new Vector3();
  const nw = new Vector3();
  function placeTags() {
    anchors.forEach((a) => {
      tmp.copy(a.v);
      globe.localToWorld(tmp);
      nw.copy(a.nrm).transformDirection(globe.matrixWorld);
      const facing = nw.dot(new Vector3(0, 0, 1)) ;
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * W;
      const y = (-tmp.y * 0.5 + 0.5) * H;
      const o = Math.max(0, Math.min(1, (facing - 0.05) / 0.3));
      a.el.style.opacity = o.toFixed(2);
      a.el.style.visibility = o < 0.02 ? 'hidden' : 'visible';
      a.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) ${a.off}`;
    });
  }

  // ---------- arrastar para girar ----------
  const drag = { on: false, x: 0, y: 0, yaw: 0, pitch: 0, id: -1 };
  const down = (e) => {
    drag.on = true;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.id = e.pointerId;
    stage.classList.add('is-drag');
    try { stage.setPointerCapture(e.pointerId); } catch (err) { /* sem captura */ }
  };
  const move = (e) => {
    if (!drag.on) return;
    drag.yaw += (e.clientX - drag.x) * 0.007;
    drag.pitch = Math.max(-0.7, Math.min(0.7, drag.pitch + (e.clientY - drag.y) * 0.004));
    drag.x = e.clientX;
    drag.y = e.clientY;
  };
  const up = () => {
    drag.on = false;
    stage.classList.remove('is-drag');
  };
  if (!reduceMotion) {
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
  }

  // ---------- movimento ----------
  let raf = 0;
  let running = false;
  let last = performance.now();
  let t = reduceMotion ? 2 : 0;
  const A = new Vector3();

  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!reduceMotion) t += dt;
    uniforms.uTime.value = t;
    if (!drag.on) {
      drag.yaw *= 0.985;
      drag.pitch *= 0.985;
    }
    const swing = reduceMotion ? 0 : Math.sin(t * 0.32) * 0.42;
    globe.rotation.y = -rad(PIN.lon) + swing + drag.yaw;
    globe.rotation.x = rad(PIN.lat) * 0.78 + drag.pitch;
    stars.rotation.y = t * 0.01;

    rings.forEach((r) => {
      const k = (t * 0.35 + r.userData.ph) % 1;
      r.scale.setScalar(1 + k * 11);
      r.material.opacity = (1 - k) * 0.7;
    });
    pinDot.scale.setScalar(1 + 0.25 * Math.sin(t * 4));

    arcs.forEach((a, i) => {
      if (!reduceMotion) a.t = (a.t + dt * a.v) % 1;
      const f = a.t * (a.pts.length - 1);
      const i0 = Math.floor(f);
      A.copy(a.pts[i0]).lerp(a.pts[Math.min(i0 + 1, a.pts.length - 1)], f - i0);
      cometArr[i * 3] = A.x;
      cometArr[i * 3 + 1] = A.y;
      cometArr[i * 3 + 2] = A.z;
    });
    cometGeo.attributes.position.needsUpdate = true;

    globe.updateMatrixWorld(true);
    placeTags();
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
    frameOnce() {
      frame(performance.now());
    },
  };
}
