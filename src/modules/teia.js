import {
  AdditiveBlending, AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, Float32BufferAttribute, Group, LatheGeometry, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PointLight, Points, PointsMaterial, Scene, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial,
  SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';

/**
 * O mapa mental da Dalas em 3D: uma teia com seis serviços, um cérebro no meio e
 * uma aranha fina e escura, acesa por dentro, que anda de um serviço ao outro soltando raios azuis, dourados e verde neon:
 * o raio liga o serviço de onde ela saiu ao próximo, e a ligação fica acesa.
 * As pernas não são gravadas: cada pé fica preso no fio e só dá o passo quando o corpo se afasta.
 * Quem manda na ordem é src/modules/method.js, por vai(k).
 */
const OURO = 0xf1d48c;
const AZUL = 0x7caaff;
const VERDE = 0x2dff7e; // neon
const CORES = [OURO, AZUL, OURO, VERDE, AZUL, VERDE];
const ANGULOS = [150, 90, 30, -30, -90, -150].map((g) => (g * Math.PI) / 180);
const PARADA = 0.55; // onde a aranha para: entre o cérebro e o serviço

// a teia não é plana: tem uma ondulação leve, e tudo se apoia nela
const alturaDoFio = (x, y) => 0.3 * Math.sin(x * 0.7 + 0.6) + 0.3 * Math.cos(y * 0.9);

function brilho() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const luz = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  luz.addColorStop(0, 'rgba(255,255,255,1)');
  luz.addColorStop(0.25, 'rgba(255,255,255,.55)');
  luz.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = luz;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

/** Os riscos de luz que saem de dentro da aranha. */
function estrela() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.translate(128, 128);
  for (let i = 0; i < 34; i += 1) {
    const longe = 40 + Math.random() * 86;
    const luz = g.createLinearGradient(0, 0, longe, 0);
    luz.addColorStop(0, 'rgba(255,255,255,.85)');
    luz.addColorStop(1, 'rgba(255,255,255,0)');
    g.save();
    g.rotate((i / 34) * Math.PI * 2 + Math.random() * 0.14);
    g.fillStyle = luz;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(longe, -1 - Math.random() * 3.5);
    g.lineTo(longe, 1 + Math.random() * 3.5);
    g.fill();
    g.restore();
  }
  return new CanvasTexture(c);
}

/** As rachaduras acesas do abdome, com a ampulheta da viúva-negra nas costas. */
function rachaduras() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 512, 512);
  g.lineCap = 'round';
  const cores = ['#2dff7e', '#4f8dff', '#ffd877'];
  const rasga = (x, y, rumo, passos, grossura, cor) => {
    g.strokeStyle = cor;
    g.shadowColor = cor;
    g.shadowBlur = 8;
    for (let i = 0; i < passos; i += 1) {
      const nx = x + Math.cos(rumo) * 22;
      const ny = y + Math.sin(rumo) * 22;
      g.lineWidth = grossura * (1 - i / passos) + 0.8;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(nx, ny);
      g.stroke();
      x = nx;
      y = ny;
      rumo += (Math.random() - 0.5) * 1.3;
      if (grossura > 2 && Math.random() < 0.4) rasga(x, y, rumo + (Math.random() < 0.5 ? -1 : 1), 5, grossura * 0.5, cor);
    }
  };
  for (let i = 0; i < 11; i += 1) rasga((i / 11) * 512, 60 + Math.random() * 390, Math.random() * 6.28, 9, 3.4, cores[i % 3]);
  // a ampulheta
  g.fillStyle = '#2dff7e';
  g.shadowColor = '#2dff7e';
  g.shadowBlur = 26;
  g.beginPath();
  g.moveTo(222, 170);
  g.lineTo(290, 170);
  g.lineTo(262, 250);
  g.lineTo(290, 330);
  g.lineTo(222, 330);
  g.lineTo(250, 250);
  g.fill();
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/**
 * O cérebro, de lado: os lobos são bolas achatadas que se encaixam, com as dobras em relevo e os
 * sulcos acesos. Ondas de luz passam por ele como pensamentos.
 */
const LOBOS = [
  // x, y, z, largura, altura, fundura, de que é feito (0 dobra, 1 risco, 2 liso)
  [-0.5, 0.14, 0, 0.72, 0.6, 0.55, 0],
  [0.1, 0.32, 0, 0.86, 0.62, 0.62, 0],
  [0.68, 0.08, 0, 0.56, 0.52, 0.5, 0],
  [-0.08, -0.26, 0.14, 0.62, 0.28, 0.5, 0],
  [0.66, -0.46, 0, 0.38, 0.26, 0.38, 1],
  [0.3, -0.72, -0.05, 0.12, 0.4, 0.12, 2],
];
function criaCerebro(tempo, leve) {
  const grupo = new Group();
  const dobra = `
    float dobra(vec3 p) {
      if (jeito == 1) return sin(30. * p.y + 5. * p.x * p.x);
      if (jeito == 2) return 1.;
      vec3 q = p + .13 * sin(p.yzx * 6.3 + 1.7) + .07 * sin(p.zxy * 11. + .6);
      return sin(9.5 * q.x + 2. * sin(5.2 * q.y + 1.)) + sin(9. * q.y + 2. * sin(4.6 * q.x) + 4. * q.z);
    }`;
  const materiais = [0, 1, 2].map((jeito) => new ShaderMaterial({
    uniforms: { t: tempo },
    vertexShader: `
      const int jeito = ${jeito};
      varying vec3 vP;
      varying vec3 vN;
      varying vec3 vV;
      ${dobra}
      void main() {
        vP = position;
        float alto = smoothstep(0., .7, abs(dobra(position)));
        vec4 mv = modelViewMatrix * vec4(position + normal * alto * .05, 1.);
        vN = normalMatrix * normal;
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      const int jeito = ${jeito};
      uniform float t;
      varying vec3 vP;
      varying vec3 vN;
      varying vec3 vV;
      ${dobra}
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        float d = abs(dobra(vP));
        float sulco = 1. - smoothstep(.0, .3, d);
        float crista = smoothstep(.15, 1.1, d);
        vec3 ouro = vec3(1., .72, .26);
        vec3 azul = vec3(.16, .4, 1.);
        vec3 verde = vec3(.03, 1., .33);
        vec3 cor = mix(ouro, azul, smoothstep(-.85, -.25, vP.x + vP.y * .2));
        cor = mix(cor, verde, smoothstep(.35, .95, vP.x - vP.y * .55));
        float luz = .3 + .7 * max(dot(n, normalize(vec3(-.4, .7, .6))), 0.);
        float ideia = pow(max(sin(vP.x * 2.8 + vP.y * 1.7 - t * 2.1), 0.), 8.);
        vec3 c = cor * crista * luz * .34 + vec3(.006, .012, .05);
        c += mix(cor, vec3(1.), .35) * sulco * (.5 + ideia * 1.5);
        c += cor * pow(1. - max(dot(n, v), 0.), 2.6) * 1.1;
        c += vec3(1.) * pow(max(dot(reflect(-v, n), normalize(vec3(-.4, .8, .5))), 0.), 22.) * crista * .35;
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  }));
  LOBOS.forEach(([x, y, z, lx, ly, lz, jeito]) => {
    const g = new SphereGeometry(1, leve ? 56 : 96, leve ? 40 : 64);
    g.scale(lx, ly, lz);
    g.translate(x, y + 0.08, z);
    grupo.add(new Mesh(g, materiais[jeito]));
  });
  return grupo;
}

/** Pontos que piscam, cada um no seu tempo: o orvalho da teia. */
function criaOrvalho(lista, tempo, escala) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(lista.flatMap((p) => [p.x, p.y, p.z]), 3));
  g.setAttribute('cor', new Float32BufferAttribute(lista.flatMap((p) => p.cor.toArray()), 3));
  g.setAttribute('jeito', new Float32BufferAttribute(lista.flatMap((p) => [p.r, Math.random() * 6.28]), 2));
  return new Points(g, new ShaderMaterial({
    uniforms: { t: tempo, escala },
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute vec3 cor;
      attribute vec2 jeito;
      uniform float t;
      uniform float escala;
      varying vec3 vCor;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        vCor = cor * (.35 + .65 * pow(.5 + .5 * sin(t * 1.6 + jeito.y), 3.));
        gl_PointSize = jeito.x * escala / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vCor;
      void main() {
        float d = length(gl_PointCoord - .5) * 2.;
        float l = exp(-d * d * 14.) + .35 * max(0., 1. - d) * max(0., 1. - d);
        vec3 c = vCor * l;
        float a = max(max(c.r, c.g), max(c.b, .0001));
        gl_FragColor = vec4(c / a, min(a, 1.)); // a transparência segue a claridade: o fundo do site aparece atrás
        #include <colorspace_fragment>
      }`,
  }));
}

/** Um raio: fita de luz quebrada, branca no meio e colorida na borda, que se refaz várias vezes por segundo. */
const GOMOS = 16;
const FAIXA = [-1, -0.2, 0, 0.2, 1];
function criaRaio(cor, largura, atras = false) {
  const g = new BufferGeometry();
  const pos = new BufferAttribute(new Float32Array((GOMOS + 1) * 15), 3);
  const tinta = new Color(cor);
  const claro = tinta.clone().lerp(new Color(0xffffff), 0.75);
  const cores = [];
  const faces = [];
  for (let i = 0; i <= GOMOS; i += 1) {
    FAIXA.forEach((f, j) => {
      const c = j === 2 ? claro : tinta;
      const forca = Math.abs(f) === 1 ? 0 : j === 2 ? 1 : 0.5;
      cores.push(c.r, c.g, c.b, forca);
      if (i < GOMOS && j < 4) {
        const a = i * 5 + j;
        faces.push(a, a + 1, a + 5, a + 1, a + 6, a + 5);
      }
    });
  }
  g.setAttribute('position', pos);
  g.setAttribute('color', new Float32BufferAttribute(cores, 4));
  g.setIndex(faces);
  const malha = new Mesh(g, new MeshBasicMaterial({ vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false, depthTest: atras, side: DoubleSide, opacity: 0 }));
  malha.frustumCulled = false;
  const desvio = new Float32Array(GOMOS + 1);
  let troca = 0;
  return {
    malha,
    /** Vai de a até b; ate (0 a 1) é quanto do raio já saiu. */
    traca(a, b, ate, forca, dt, tremor = 0.15) {
      troca -= dt;
      if (troca <= 0) {
        troca = 0.045 + Math.random() * 0.04;
        for (let i = 1; i < GOMOS; i += 1) desvio[i] = (Math.random() - 0.5) * 2 * Math.sin((Math.PI * i) / GOMOS) ** 0.5;
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l;
      const ny = dx / l;
      for (let i = 0; i <= GOMOS; i += 1) {
        const f = (i / GOMOS) * ate;
        const d = desvio[i] * tremor * Math.min(1, l);
        FAIXA.forEach((q, j) => {
          const lado = d + q * largura;
          pos.setXYZ(i * 5 + j, a.x + dx * f + nx * lado, a.y + dy * f + ny * lado, a.z + (b.z - a.z) * f + 0.05);
        });
      }
      pos.needsUpdate = true;
      malha.material.opacity = forca * (0.75 + Math.random() * 0.25);
    },
    apaga() {
      malha.material.opacity = 0;
    },
  };
}

export function criaTeia({ caixa, tela, placas, balao, logo, aoChegar, reduceMotion = false, leve = false }) {
  const render = new WebGLRenderer({ canvas: tela, alpha: true, antialias: !leve });
  render.setPixelRatio(Math.min(window.devicePixelRatio || 1, leve ? 1.5 : 2));
  const cena = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 60);
  const mundo = new Group();
  cena.add(mundo);
  cena.add(new AmbientLight(0xaec4ff, 1.5));
  const sol = new DirectionalLight(0xffffff, 2.6);
  sol.position.set(-3, 5, 7);
  const contraluz = new DirectionalLight(0x4f86ff, 2.2);
  contraluz.position.set(5, -4, 3);
  cena.add(sol, contraluz);
  const luz = brilho();
  const soma = { blending: AdditiveBlending, transparent: true, depthWrite: false };

  /* ---------- o cérebro e os neurônios soltos ---------- */
  const tempo = { value: 0 };
  const escala = { value: 1 };
  const cerebro = criaCerebro(tempo, leve);
  const halo = new Sprite(new SpriteMaterial({ map: luz, color: 0x3f7dff, opacity: 0.6, ...soma }));
  halo.scale.setScalar(4.6);
  halo.position.z = -1.4;
  cerebro.position.z = -0.7;
  mundo.add(cerebro, halo);
  const longe = [];
  for (let i = 0; i < (leve ? 120 : 260); i += 1) longe.push((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, -1.5 - Math.random() * 5);
  const poeira = new BufferGeometry();
  poeira.setAttribute('position', new Float32BufferAttribute(longe, 3));
  mundo.add(new Points(poeira, new PointsMaterial({ map: luz, size: 0.1, color: 0x9cc0ff, opacity: 0.6, ...soma })));

  /* ---------- a teia, refeita quando a tela muda de formato ---------- */
  let rx = 4;
  let ry = 2.7;
  let teia = null;
  const onde = { value: new Vector3(0, 0, 0) }; // x, y da aranha e o quanto ela está andando
  let rastros = [];
  const noFio = (ang, r) => {
    const x = Math.cos(ang) * rx * r;
    const y = Math.sin(ang) * ry * r;
    return new Vector3(x, y, alturaDoFio(x, y));
  };
  // u conta os serviços: 0 a 6, dando a volta; 1.5 é o meio do caminho entre o segundo e o terceiro
  const caminho = (u) => {
    const v = ((u % 6) + 6) % 6;
    const k = Math.floor(v);
    const f = v - k;
    const a = noFio(ANGULOS[k], PARADA);
    const b = noFio(ANGULOS[(k + 1) % 6], PARADA);
    const barriga = 1 + 0.22 * f * (1 - f); // o fio passa por fora do cérebro
    const x = (a.x + (b.x - a.x) * f) * barriga;
    const y = (a.y + (b.y - a.y) * f) * barriga;
    return new Vector3(x, y, alturaDoFio(x, y));
  };
  function tece() {
    if (teia) {
      mundo.remove(teia);
      teia.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
    }
    teia = new Group();
    const pos = [];
    const cor = [];
    const raio = [];
    const c = new Color();
    const orvalho = [];
    // cada fio é uma fita fina, para ter grossura de verdade
    const liga = (a, b, larg, tinta, fa, fb, ra, rb, z = 0) => {
      const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const nx = (-(b.y - a.y) / l) * larg;
      const ny = ((b.x - a.x) / l) * larg;
      [[a, 1, fa, ra], [a, -1, fa, ra], [b, 1, fb, rb], [b, 1, fb, rb], [a, -1, fa, ra], [b, -1, fb, rb]].forEach(([q, lado, f, r]) => {
        pos.push(q.x + nx * lado, q.y + ny * lado, q.z + z);
        cor.push(tinta.r * f, tinta.g * f, tinta.b * f);
        raio.push(r);
      });
    };
    const forca = (r) => Math.max(0, 1 - Math.max(0, r - 1) * 1.15);
    const seda = new Color(0x9db9ff);
    // a cor do serviço mais perto tinge o fio
    const tinge = (ang) => {
      let perto = 0;
      let k = 0;
      ANGULOS.forEach((a, i) => {
        const p = Math.max(0, Math.cos(a - ang)) ** 6;
        if (p > perto) {
          perto = p;
          k = i;
        }
      });
      return c.copy(seda).lerp(new Color(CORES[k]), perto * 0.6).clone();
    };
    const tecido = (giro, abre, claro, z, voltas) => {
      const raios = Array.from({ length: 18 }, (_, i) => Math.PI + giro - (i * Math.PI) / 9 + (i % 3 ? (Math.random() - 0.5) * 0.12 : 0));
      const torto = raios.map(() => Array.from({ length: voltas + 2 }, () => (Math.random() - 0.5) * 0.03));
      const tons = raios.map(tinge);
      raios.forEach((ang, i) => {
        for (let r = 0.36; r < 1.8; r += 0.09) {
          liga(noFio(ang, r * abre), noFio(ang, (r + 0.09) * abre), i % 3 ? 0.0065 : 0.011, tons[i], claro * forca(r), claro * forca(r + 0.09), r, r + 0.09, z);
        }
      });
      // a espiral: uma volta só, que vai abrindo do meio para fora, como a aranha tece
      const alcance = (n, i) => 0.4 + ((n + i / 18) / voltas) ** 1.12 * 1.35 + torto[i][n];
      for (let n = 0; n < voltas; n += 1) {
        raios.forEach((ang, i) => {
          const j = (i + 1) % 18;
          const r0 = alcance(n, i);
          const r1 = j ? alcance(n, j) : alcance(n + 1, 0);
          const a1 = j ? raios[j] : raios[0] - Math.PI * 2;
          if (forca(r0) <= 0) return;
          for (let q = 0; q < 5; q += 1) {
            const ponto = (f) => noFio(ang + (a1 - ang) * f, (r0 + (r1 - r0) * f) * (1 - 0.2 * f * (1 - f)) * abre);
            liga(ponto(q / 5), ponto((q + 1) / 5), 0.0048, tons[i], claro * 0.8 * forca(r0), claro * 0.8 * forca(r0), r0, r0, z);
          }
          if (z === 0 && Math.random() < 0.5) {
            const g = noFio(ang, r0 * abre);
            orvalho.push({ x: g.x, y: g.y, z: g.z + 0.02, r: 0.1 + Math.random() * 0.16, cor: tons[i].clone().lerp(new Color(0xffffff), 0.3).multiplyScalar(forca(r0)) });
          }
        });
      }
    };
    tecido(0.14, 1.75, 0.22, -2.8, 9); // outra teia lá no fundo
    tecido(0, 1, 0.8, 0, 13);
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('cor', new Float32BufferAttribute(cor, 3));
    g.setAttribute('raio', new Float32BufferAttribute(raio, 1));
    teia.add(new Mesh(g, new ShaderMaterial({
      uniforms: { t: tempo, aranha: onde },
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      vertexShader: `
        attribute vec3 cor;
        attribute float raio;
        uniform float t;
        uniform vec3 aranha;
        varying vec3 vCor;
        varying float vR;
        varying float vD;
        void main() {
          vCor = cor;
          vR = raio;
          vec3 p = position;
          vD = distance(p.xy, aranha.xy);
          // o fio treme onde a aranha pisa
          p.z += sin(vD * 8. - t * 10.) * .07 * exp(-vD * .9) * aranha.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        }`,
      fragmentShader: `
        uniform float t;
        varying vec3 vCor;
        varying float vR;
        varying float vD;
        void main() {
          float onda = pow(.5 + .5 * sin(vR * 4.2 - t * 1.5), 10.);
          vec3 c = vCor * (.42 + onda * 1.1 + exp(-vD * 1.5) * .5);
          float a = max(max(c.r, c.g), max(c.b, .0001));
          gl_FragColor = vec4(c / a, min(a, 1.));
          #include <colorspace_fragment>
        }`,
    })));
    teia.add(criaOrvalho(orvalho, tempo, escala));

    // do cérebro a cada serviço, um nervo mais grosso; entre os serviços, a ligação que a aranha deixa acesa
    ANGULOS.forEach((ang, k) => {
      const nervo = new CatmullRomCurve3([0.36, 0.55, 0.78, 1].map((r) => noFio(ang, r)));
      teia.add(new Mesh(new TubeGeometry(nervo, 16, 0.016, 5), new MeshBasicMaterial({ color: CORES[k], opacity: 0.55, ...soma })));
      const bola = new Sprite(new SpriteMaterial({ map: luz, color: CORES[k], opacity: 0.75, ...soma }));
      bola.position.copy(noFio(ang, 1));
      bola.scale.setScalar(2);
      bola.name = `luz${k}`;
      teia.add(bola);
    });
    rastros = ANGULOS.map((_, k) => {
      const a = noFio(ANGULOS[k], 1);
      const b = noFio(ANGULOS[(k + 1) % 6], 1);
      const curva = new CatmullRomCurve3(Array.from({ length: 13 }, (__, i) => a.clone().lerp(b, i / 12).multiplyScalar(1 + 0.14 * Math.sin((Math.PI * i) / 12))));
      const m = new Mesh(new TubeGeometry(curva, 48, 0.026, 6), new MeshBasicMaterial({ color: CORES[(k + 1) % 6], opacity: 0, ...soma }));
      teia.add(m);
      return m;
    });
    mundo.add(teia);
  }

  /* ---------- sinais que correm do cérebro para os serviços ---------- */
  const sinais = Array.from({ length: leve ? 18 : 36 }, (_, i) => ({ k: i % 6, r: Math.random(), v: 0.25 + Math.random() * 0.3 }));
  const gSinais = new BufferGeometry();
  gSinais.setAttribute('position', new Float32BufferAttribute(new Float32Array(sinais.length * 3), 3));
  const pSinais = new Points(gSinais, new PointsMaterial({ map: luz, size: 0.24, color: 0xfff2cf, ...soma }));
  pSinais.frustumCulled = false;
  mundo.add(pSinais);

  /* ---------- a aranha: casca preta com a borda acesa, abdome rachado de luz, oito olhos e presas ---------- */
  const casca = (cor, borda) => {
    const m = new MeshStandardMaterial({ color: cor, metalness: 0.5, roughness: 0.3 });
    m.onBeforeCompile = (s) => {
      s.uniforms.borda = { value: new Color(borda) };
      s.fragmentShader = `uniform vec3 borda;\n${s.fragmentShader.replace('#include <opaque_fragment>', `
        outgoingLight += borda * pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 2.1) * 1.8;
        #include <opaque_fragment>`)}`;
    };
    return m;
  };
  const preto = casca(0x0a0f22, 0x4f8dff);
  const pretoVerde = casca(0x0a0f22, 0x1aa856);
  const osso = casca(0x2a1d07, 0xffd877);
  const aceso = new MeshBasicMaterial({ color: VERDE });
  const esfera = new SphereGeometry(1, 28, 20);
  const aranha = new Group();
  const peca = (mat, [x, y, z], [sx, sy, sz], geo = esfera, pai = aranha) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    pai.add(m);
    return m;
  };
  // pelos finos em volta de uma peça de altura 1
  const pelos = (quantos, r0, r1, altura = 0.48) => {
    const p = [];
    for (let i = 0; i < quantos; i += 1) {
      const a = Math.random() * 6.28;
      const y = (Math.random() * 2 - 1) * altura;
      p.push(Math.cos(a) * r0, y, Math.sin(a) * r0, Math.cos(a) * r1, y - 0.07, Math.sin(a) * r1);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(p, 3));
    return g;
  };
  const fioPelo = new LineBasicMaterial({ color: 0x86a9ff, transparent: true, opacity: 0.55 });

  // o abdome: comprido, com ponta, e as rachaduras por onde a luz escapa
  const abdome = new Group();
  abdome.position.set(0, -0.2, 0.05);
  aranha.add(abdome);
  const perfil = [[0, 0], [0.07, -0.02], [0.15, -0.1], [0.23, -0.24], [0.27, -0.4], [0.265, -0.56], [0.21, -0.74], [0.13, -0.89], [0.055, -0.99], [0, -1.03]];
  const gAbdome = new LatheGeometry(perfil.map(([r, y]) => new Vector2(r, y)).reverse(), 40);
  gAbdome.rotateY(Math.PI);
  const brasa = casca(0x020309, 0x123f7a);
  brasa.emissive = new Color(0xffffff);
  brasa.emissiveMap = rachaduras();
  abdome.add(new Mesh(gAbdome, brasa));
  const gPelos = pelos(leve ? 60 : 130, 0.2, 0.34, 0.42);
  const pelugem = new LineSegments(gPelos, fioPelo);
  pelugem.position.y = -0.48;
  abdome.add(pelugem);
  const ponta = new ConeGeometry(1, 1, 10);
  [-1, 1].forEach((l) => {
    const f = peca(preto, [l * 0.04, -1.06, 0], [0.022, 0.13, 0.022], ponta, abdome);
    f.rotation.z = Math.PI + l * 0.25;
  });

  peca(preto, [0, -0.18, 0.02], [0.05, 0.09, 0.05]); // a cintura
  peca(preto, [0, 0.04, 0], [0.17, 0.25, 0.12]);
  peca(preto, [0, 0.26, 0.03], [0.115, 0.13, 0.1]);
  // espinhos nas costas
  [[0, 0.12], [0.07, 0.02], [-0.07, 0.02], [0, -0.08]].forEach(([x, y]) => {
    peca(osso, [x, y, 0.13], [0.016, 0.1, 0.016], ponta).rotation.x = Math.PI / 2 - 0.5;
  });
  // oito olhos, os dois da frente maiores
  [[0.045, 0.36, 0.085, 0.034], [0.095, 0.325, 0.075, 0.022], [0.035, 0.305, 0.118, 0.018], [0.08, 0.27, 0.1, 0.015]].forEach(([x, y, z, r]) => {
    [-1, 1].forEach((l) => peca(aceso, [x * l, y, z], [r, r, r]));
  });
  const olhar = new Sprite(new SpriteMaterial({ map: luz, color: VERDE, opacity: 0.8, ...soma }));
  olhar.position.set(0, 0.36, 0.14);
  olhar.scale.setScalar(0.42);
  aranha.add(olhar);
  // as presas, curvas para dentro, e os palpos que tateiam
  const presas = [-1, 1].map((l) => {
    const g = new Group();
    g.position.set(l * 0.055, 0.36, 0.01);
    peca(preto, [0, 0.05, 0], [0.04, 0.075, 0.04], esfera, g);
    peca(osso, [-l * 0.012, 0.15, -0.01], [0.02, 0.14, 0.02], ponta, g).rotation.z = l * 0.28;
    aranha.add(g);
    return g;
  });
  const palpos = [-1, 1].map((l) => {
    const g = new Group();
    g.position.set(l * 0.11, 0.3, 0);
    const a = peca(preto, [l * 0.05, 0.09, 0.02], [0.016, 0.2, 0.016], new CylinderGeometry(0.8, 1, 1, 8), g);
    a.rotation.z = -l * 0.5;
    const b = peca(pretoVerde, [l * 0.075, 0.24, 0], [0.013, 0.17, 0.013], new CylinderGeometry(0.5, 1, 1, 8), g);
    b.rotation.z = l * 0.28;
    aranha.add(g);
    return g;
  });

  // a luz que vem de dentro: dois clarões em estrela girando por trás do corpo
  const lanterna = new PointLight(VERDE, 0.5, 4);
  lanterna.position.set(0, -0.6, 0.7);
  aranha.add(lanterna);
  const raiada = estrela();
  const claroes = [[VERDE, 2.7], [AZUL, 3.5], [OURO, 2.1]].map(([cor, tam]) => {
    const e = new Sprite(new SpriteMaterial({ map: raiada, color: cor, opacity: 0.5, ...soma }));
    e.position.set(0, -0.62, -0.12);
    e.userData.tam = tam;
    aranha.add(e);
    return e;
  });
  const sombra = new Sprite(new SpriteMaterial({ map: luz, color: 0x2a6bff, opacity: 0.28, ...soma }));
  sombra.scale.setScalar(2.6);
  mundo.add(aranha, sombra);

  const COXA = 0.82;
  const CANELA = 0.86;
  const gCoxa = new CylinderGeometry(0.03, 0.05, 1, 8);
  const gCanela = new CylinderGeometry(0.018, 0.031, 1, 8);
  const gPata = new CylinderGeometry(0.004, 0.019, 1, 6);
  const gPeloCoxa = pelos(leve ? 10 : 22, 0.028, 0.085);
  const gPeloCanela = pelos(leve ? 12 : 26, 0.015, 0.07);
  const pernas = [];
  [-1, 1].forEach((lado) => [24, 62, 112, 153].forEach((g, i) => {
    const a = (g * Math.PI) / 180;
    const alcance = [1.62, 1.28, 1.24, 1.66][i];
    const mat = i % 2 ? pretoVerde : preto;
    const coxa = new Mesh(gCoxa, mat);
    const canela = new Mesh(gCanela, mat);
    const pata = new Mesh(gPata, osso);
    const joelho = new Mesh(esfera, osso);
    coxa.add(new LineSegments(gPeloCoxa, fioPelo));
    canela.add(new LineSegments(gPeloCanela, fioPelo));
    mundo.add(coxa, canela, pata, joelho);
    pernas.push({
      coxa, canela, pata, joelho,
      quadril: new Vector3(lado * 0.13, 0.2 - i * 0.12, 0),
      pouso: [lado * Math.sin(a) * alcance, Math.cos(a) * alcance],
      dobra: i < 2 ? 1 : -1, // as da frente arqueiam para a frente; as de trás, para trás
      turma: (i + (lado > 0 ? 1 : 0)) % 2,
      pe: new Vector3(), de: new Vector3(), para: new Vector3(), passo: 1,
    });
  }));
  // a energia que desce do corpo pelas pernas
  const gPulso = new BufferGeometry();
  gPulso.setAttribute('position', new Float32BufferAttribute(new Float32Array(48), 3));
  gPulso.setAttribute('color', new Float32BufferAttribute(Array.from({ length: 16 }, (_, i) => new Color([VERDE, AZUL, OURO][i % 3]).toArray()).flat(), 3));
  const pulsos = new Points(gPulso, new PointsMaterial({ map: luz, size: 0.2, vertexColors: true, ...soma, depthTest: false }));
  pulsos.frustumCulled = false;
  mundo.add(pulsos);

  /* ---------- os raios que ela solta ---------- */
  const raiosPorCor = [AZUL, OURO, VERDE].map((c) => [criaRaio(c, 0.2), criaRaio(c, 0.17), criaRaio(c, 0.09)]);
  raiosPorCor.flat().forEach((r) => mundo.add(r.malha));
  // os que escapam de dentro do abdome, curtos e para todo lado
  const escapes = Array.from({ length: leve ? 5 : 9 }, (_, i) => ({ r: criaRaio([VERDE, AZUL, OURO][i % 3], 0.06, true), t: 0, vida: 1, fim: new Vector3() }));
  escapes.forEach((e) => mundo.add(e.r.malha));
  const qualCor = (k) => [AZUL, OURO, VERDE].indexOf(CORES[k]);
  let saiu = 0; // de que serviço ela está saindo
  let disparo = 1;
  let faisca = { k: 0, t: 0, cor: 0 };
  function soltaRaios(dt) {
    raiosPorCor.flat().forEach((r) => r.apaga());
    escapes.forEach((e) => e.r.apaga());
    if (reduceMotion) return;
    const dentro = v1.set(0, -0.62, -0.1).applyMatrix4(aranha.matrix).clone();
    escapes.forEach((e) => {
      e.t -= dt;
      if (e.t <= 0) {
        const a = Math.random() * 6.28;
        const longe = (0.75 + Math.random() * 0.85) * tamanho;
        e.vida = 0.12 + Math.random() * 0.22;
        e.t = e.vida;
        e.fim.set(Math.cos(a) * longe, Math.sin(a) * longe, 0);
      }
      e.r.traca(dentro, v2.copy(dentro).add(e.fim), Math.min(1, (1 - e.t / e.vida) * 3), 0.8 * Math.min(1, (e.t / e.vida) * 2), dt, 0.2);
    });
    const boca = v1.copy(aranha.position).add(v2.set(Math.cos(rumo) * 0.5 * tamanho, Math.sin(rumo) * 0.5 * tamanho, 0)).clone();
    const cauda = v1.copy(aranha.position).add(v2.set(-Math.cos(rumo) * 1.2 * tamanho, -Math.sin(rumo) * 1.2 * tamanho, 0)).clone();
    const ate = ((Math.round(alvo) % 6) + 6) % 6;
    if (!chegou) {
      // lança o raio até o próximo serviço e continua presa ao anterior: os dois ficam ligados por ela
      disparo = Math.min(1, disparo + dt / 0.28);
      raiosPorCor[qualCor(ate)][0].traca(boca, noFio(ANGULOS[ate], 1), disparo, 1, dt, 0.2);
      raiosPorCor[qualCor(saiu)][1].traca(cauda, noFio(ANGULOS[saiu], 1), 1, 0.85, dt, 0.16);
    } else {
      raiosPorCor[qualCor(ate)][0].traca(boca, noFio(ANGULOS[ate], 1), 1, 0.9, dt, 0.12);
    }
    // faíscas curtas para os serviços vizinhos e para o cérebro, nas três cores
    faisca.t -= dt;
    if (faisca.t < -0.12) faisca = { k: [(ate + 1) % 6, (ate + 5) % 6, 6][Math.floor(Math.random() * 3)], t: 0.16 + Math.random() * 0.2, cor: Math.floor(Math.random() * 3) };
    if (faisca.t > 0) {
      const fim = faisca.k === 6 ? v2.set(0, 0, 0.5).clone() : noFio(ANGULOS[faisca.k], 0.55 + Math.random() * 0.02);
      raiosPorCor[faisca.cor][2].traca(aranha.position, fim, 1, 0.7, dt, 0.28);
    }
  }

  let tamanho = 1;
  let u = 0;
  let alvo = 0;
  let vel = 0;
  let rumo = 0;
  let chegou = true;
  let passagem = [];
  let t = 0;
  const EIXO = new Vector3(0, 1, 0);
  const CIMA = new Vector3(0, 0, 1);
  const v1 = new Vector3();
  const v2 = new Vector3();
  const v3 = new Vector3();
  const v4 = new Vector3();
  const estica = (malha, a, b) => {
    v3.subVectors(b, a);
    const l = v3.length();
    malha.position.addVectors(a, b).multiplyScalar(0.5);
    malha.quaternion.setFromUnitVectors(EIXO, v3.divideScalar(l || 1));
    malha.scale.set(tamanho, l, tamanho);
  };
  const pouso = (p, centro, frente, saida) => {
    const [px, py] = p.pouso;
    const c = Math.cos(frente - Math.PI / 2);
    const s = Math.sin(frente - Math.PI / 2);
    saida.set(centro.x + (px * c - py * s) * tamanho, centro.y + (px * s + py * c) * tamanho, 0);
    saida.z = alturaDoFio(saida.x, saida.y);
    return saida;
  };

  function andaAranha(dt) {
    const falta = alvo - u;
    const quer = Math.sign(falta) * Math.min(Math.abs(falta) * 2.6 + 0.04, 0.5 + Math.abs(falta) * 0.2);
    vel += (quer - vel) * Math.min(1, dt * 6);
    const andou = Math.abs(falta) < 0.004 ? falta : vel * dt;
    if (Math.abs(falta) <= 0.004 && !chegou) {
      chegou = true;
      aoChegar?.();
    }
    u += andou;
    passagem = passagem.filter((p) => {
      if (vel > 0 ? u < p.em : u > p.em) return true;
      rastros[((p.k % 6) + 6) % 6].material.opacity = 1;
      return false;
    });
    rastros.forEach((m) => {
      // a ligação recém-feita brilha e depois fica acesa, mais calma
      if (m.material.opacity > 0.5) m.material.opacity = Math.max(0.5, m.material.opacity - dt * 0.3);
    });

    const centro = caminho(u);
    const adiante = caminho(u + Math.sign(vel || 1) * 0.02);
    const parada = Math.abs(falta) < 0.1;
    // andando, olha para a frente; parada, vira para o serviço
    const vira = parada ? Math.atan2(centro.y, centro.x) : Math.atan2(adiante.y - centro.y, adiante.x - centro.x);
    const dif = Math.atan2(Math.sin(vira - rumo), Math.cos(vira - rumo));
    rumo += dif * Math.min(1, dt * 5);

    const alto = (0.46 + Math.sin(t * (parada ? 2.2 : 11)) * (parada ? 0.025 : 0.035)) * tamanho;
    aranha.position.set(centro.x, centro.y, centro.z + alto);
    aranha.rotation.z = rumo - Math.PI / 2;
    aranha.scale.setScalar(tamanho);
    const respira = Math.sin(t * 2.6);
    abdome.rotation.z = Math.sin(t * 1.9) * 0.07;
    abdome.scale.setScalar(1 + respira * 0.035);
    brasa.emissiveIntensity = 1.7 + respira * 0.5 + Math.random() * 0.15;
    lanterna.color.set([VERDE, AZUL, OURO][Math.floor(t * 1.3) % 3]);
    claroes.forEach((e, i) => {
      e.material.rotation = t * (i % 2 ? -0.5 : 0.7) + i;
      e.material.opacity = 0.42 + 0.18 * Math.sin(t * 3.1 + i * 2.1);
      e.scale.setScalar(e.userData.tam * tamanho * (1 + 0.14 * Math.sin(t * 2.3 + i * 1.7)));
    });
    palpos.forEach((g, i) => {
      g.rotation.z = Math.sin(t * 4.6 + i * 2) * 0.22;
    });
    presas.forEach((g, i) => {
      g.rotation.z = (i ? 1 : -1) * (0.1 + 0.14 * Math.max(0, Math.sin(t * 1.7)));
    });
    onde.value.set(centro.x, centro.y, reduceMotion ? 0 : 0.35 + Math.min(1, Math.abs(vel)) * 0.65);
    sombra.position.set(centro.x, centro.y, centro.z);
    aranha.updateMatrixWorld(true);

    const ocupada = [0, 1].map((g) => pernas.some((p) => p.turma === g && p.passo < 1));
    gPulso.attributes.position.needsUpdate = true;
    pernas.forEach((p, i) => {
      pouso(p, centro, rumo, v1);
      if (p.passo >= 1) {
        const d = Math.hypot(v1.x - p.pe.x, v1.y - p.pe.y);
        if (d > 0.34 * tamanho && (!ocupada[1 - p.turma] || d > 0.75 * tamanho)) {
          p.de.copy(p.pe);
          // pisa um pouco à frente, para onde o corpo vai estar
          const frente = parada ? 0 : 0.5 * tamanho;
          p.para.set(v1.x + Math.cos(rumo) * frente, v1.y + Math.sin(rumo) * frente, 0);
          p.para.z = alturaDoFio(p.para.x, p.para.y);
          p.passo = 0;
          ocupada[p.turma] = true;
        }
      } else {
        p.passo = Math.min(1, p.passo + dt / 0.1);
        p.pe.lerpVectors(p.de, p.para, p.passo);
        p.pe.z += Math.sin(Math.PI * p.passo) * 0.32 * tamanho;
      }
      // o tornozelo fica acima do pé; entre ele e o quadril, dois ossos e o joelho
      const quadril = v1.copy(p.quadril).applyAxisAngle(CIMA, rumo - Math.PI / 2).multiplyScalar(tamanho).add(aranha.position);
      const tornozelo = v4.set(quadril.x - p.pe.x, quadril.y - p.pe.y, 0).normalize().multiplyScalar(0.16 * tamanho).add(p.pe);
      tornozelo.z += 0.3 * tamanho;
      const a = COXA * tamanho;
      const b = CANELA * tamanho;
      const reta = v2.subVectors(tornozelo, quadril);
      const d = Math.min(reta.length(), (a + b) * 0.995);
      reta.normalize();
      const x = (a * a - b * b + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, a * a - x * x));
      const sobe = v3.set(Math.cos(rumo) * p.dobra * 0.8, Math.sin(rumo) * p.dobra * 0.8, 0.75);
      sobe.addScaledVector(reta, -sobe.dot(reta)).normalize();
      const joelho = p.joelho.position.copy(quadril).addScaledVector(reta, x).addScaledVector(sobe, h).clone();
      p.joelho.scale.setScalar(0.046 * tamanho);
      estica(p.coxa, quadril, joelho);
      estica(p.canela, joelho, tornozelo);
      estica(p.pata, tornozelo, p.pe);
      // dois pulsos de luz por perna, do corpo até o pé
      [0, 0.5].forEach((meio, j) => {
        const f = (t * 0.9 + i * 0.37 + meio) % 1;
        if (f < 0.5) v3.lerpVectors(quadril, joelho, f * 2);
        else v3.lerpVectors(joelho, p.pe, f * 2 - 1);
        gPulso.attributes.position.setXYZ(i * 2 + j, v3.x, v3.y, v3.z);
      });
    });
  }

  /* ---------- as plaquinhas e o balão, em HTML, presos aos pontos 3D ---------- */
  let W = 1;
  let H = 1;
  const naTela = (ponto) => {
    v1.copy(ponto).applyMatrix4(mundo.matrixWorld).project(camera);
    return [(v1.x * 0.5 + 0.5) * W, (-v1.y * 0.5 + 0.5) * H];
  };
  function prende() {
    placas.forEach((el, k) => {
      const [x, y] = naTela(noFio(ANGULOS[k], 1));
      el.style.transform = `translate(-50%, -32px) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    // o balão fica num vão livre: ao lado do serviço no computador, embaixo do cérebro no celular
    const k = ((Math.round(alvo) % 6) + 6) % 6;
    const meio = balao.offsetWidth / 2 + 10;
    let [x, y] = naTela(noFio(ANGULOS[k], 1));
    const alto = balao.offsetHeight / 2;
    if (W < 620) {
      x = W / 2;
      y = H * 0.67;
    } else if (k % 3 === 1) {
      x += meio + 46;
    } else {
      y = H / 2 + (y < H / 2 ? -1 : 1) * H * 0.06;
    }
    x = Math.min(W - meio, Math.max(meio, x));
    balao.style.transform = `translate(-50%, 0) translate(${x.toFixed(1)}px, ${(y - alto).toFixed(1)}px)`;
  }

  const mouse = { x: 0, y: 0, rx: 0, ry: 0 };
  function desenha(dt) {
    t += dt;
    tempo.value = t;
    mouse.rx += (mouse.x - mouse.rx) * Math.min(1, dt * 3);
    mouse.ry += (mouse.y - mouse.ry) * Math.min(1, dt * 3);
    mundo.rotation.y = Math.sin(t * 0.35) * 0.14 + mouse.rx * 0.3;
    mundo.rotation.x = -0.36 + Math.sin(t * 0.27) * 0.05 + mouse.ry * 0.18;
    mundo.updateMatrixWorld(true);
    cerebro.rotation.y = Math.sin(t * 0.5) * 0.32;
    cerebro.rotation.x = 0.3; // de frente para quem olha, apesar da teia inclinada
    cerebro.scale.setScalar((W < H ? 0.72 : 0.84) * (1 + Math.sin(t * 2.2) * 0.025));
    halo.material.opacity = 0.5 + Math.sin(t * 2.2) * 0.1;
    andaAranha(dt);
    soltaRaios(dt);
    const perto = ((Math.round(u) % 6) + 6) % 6;
    ANGULOS.forEach((_, k) => {
      const bola = teia.getObjectByName(`luz${k}`);
      const quer = k === perto && chegou ? 3.6 : 1.9;
      bola.scale.setScalar(bola.scale.x + (quer - bola.scale.x) * Math.min(1, dt * 4));
    });
    const pos = gSinais.attributes.position;
    sinais.forEach((s, i) => {
      s.r = (s.r + dt * s.v) % 1;
      const q = noFio(ANGULOS[s.k], 0.32 + s.r * 0.68);
      pos.setXYZ(i, q.x, q.y, q.z + 0.03);
    });
    pos.needsUpdate = true;
    render.render(cena, camera);
    prende();
  }

  function mede() {
    W = caixa.clientWidth;
    H = caixa.clientHeight;
    if (!W || !H) return;
    render.setSize(W, H, false);
    const emPe = W < H * 0.95;
    rx = emPe ? 2.15 : 4.1;
    ry = emPe ? 3 : 2.75;
    tamanho = emPe ? 0.6 : 0.72;
    camera.aspect = W / H;
    // afasta a câmera até caberem os seis serviços com as plaquinhas
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.z = Math.max((ry + 0.85) / meia, (rx + (emPe ? 0.62 : 0.9)) / (meia * camera.aspect)) + 0.4;
    camera.updateProjectionMatrix();
    escala.value = (H * render.getPixelRatio()) / (2 * meia);
    tece();
    const centro = caminho(u);
    rumo = Math.atan2(centro.y, centro.x);
    pernas.forEach((p) => {
      pouso(p, centro, rumo, p.pe);
      p.passo = 1;
    });
    desenha(0);
  }
  mede();
  new ResizeObserver(() => {
    if (caixa.clientWidth !== W || caixa.clientHeight !== H) mede();
  }).observe(caixa);

  if (!reduceMotion) {
    caixa.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = caixa.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width - 0.5;
      mouse.y = (e.clientY - r.top) / r.height - 0.5;
    });
    caixa.addEventListener('pointerleave', () => {
      mouse.x = 0;
      mouse.y = 0;
    });
  }

  let visto = false;
  let antes = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const dt = Math.min(0.04, (agora - antes) / 1000);
    antes = agora;
    desenha(dt);
    requestAnimationFrame(quadro);
  };
  return {
    /** Manda a aranha até o serviço k, pelo lado mais curto. */
    vai(k) {
      let d = (((k - Math.round(alvo)) % 6) + 6) % 6;
      if (d > 3) d -= 6;
      if (d) {
        saiu = ((Math.round(u) % 6) + 6) % 6;
        disparo = 0;
        // as ligações do caminho acendem quando ela passa por elas
        const de = Math.round(alvo);
        passagem = Array.from({ length: Math.abs(d) }, (_, i) => (d > 0 ? { k: de + i, em: de + i + 0.85 } : { k: de - i - 1, em: de - i - 0.85 }));
      }
      alvo = Math.round(alvo) + d;
      chegou = d === 0;
      if (reduceMotion) {
        u = alvo;
        chegou = true;
        mede();
      }
      if (chegou) aoChegar?.();
    },
    liga(sim) {
      if (reduceMotion || sim === visto) return;
      visto = sim;
      antes = performance.now();
      if (sim) requestAnimationFrame(quadro);
    },
  };
}
