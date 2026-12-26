import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Group,
  InstancedBufferAttribute, InstancedBufferGeometry, LatheGeometry, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Points,
  PointsMaterial, Scene, ShaderMaterial, ShadowMaterial, SphereGeometry, Sprite, SpriteMaterial, Vector2, Vector3, PCFShadowMap, WebGLRenderer,
} from 'three';

/**
 * A aranha da Dalas: uma saltadora peluda, de olhos grandes, que corre embaixo das colunas dos
 * serviços e solta raios azuis, dourados e verde neon ligando uma coluna na outra.
 * Ela segue o mouse; sem mouse, acompanha a rolagem; parada a página, patrulha de ponta a ponta.
 * O pelo é feito em camadas: cada parte do corpo é desenhada várias vezes, um pouco maior a cada vez,
 * e só sobram os pontinhos que formam os fios. As pernas não são gravadas: cada pé fica preso no chão
 * e só dá o passo quando o corpo se afasta.
 * aoPassar(k) avisa src/modules/method.js de qual coluna ela está passando.
 */
const OURO = 0xf1d48c;
const AZUL = 0x7caaff;
const VERDE = 0x2dff7e; // neon
// uma cor por coluna, na ordem do site; se entrar coluna nova sem cor, ela repete as do começo
const CORES = [OURO, AZUL, OURO, VERDE, AZUL, OURO];
const corDa = (k) => CORES[k % CORES.length];
const INCLINA = 0.6; // o quanto a câmera olha de cima, em radianos

function textura(tam, pinta) {
  const c = document.createElement('canvas');
  c.width = tam;
  c.height = tam;
  pinta(c.getContext('2d'), tam / 2);
  return new CanvasTexture(c);
}
const brilho = () => textura(64, (g, m) => {
  const luz = g.createRadialGradient(m, m, 0, m, m, m);
  luz.addColorStop(0, 'rgba(255,255,255,1)');
  luz.addColorStop(0.25, 'rgba(255,255,255,.5)');
  luz.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = luz;
  g.fillRect(0, 0, m * 2, m * 2);
});
const gota = () => textura(64, (g, m) => {
  g.strokeStyle = '#fff';
  g.lineWidth = 4;
  g.fillStyle = 'rgba(255,255,255,.22)';
  g.beginPath();
  g.arc(m, m, m - 5, 0, 7);
  g.fill();
  g.stroke();
  g.fillStyle = '#fff';
  g.beginPath();
  g.arc(m - 9, m - 9, 5, 0, 7);
  g.fill();
});

/* ---------- o pelo ---------- */
const RUIDO = `
  float sorte(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float ruido(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(sorte(i), sorte(i + vec3(1,0,0)), f.x), mix(sorte(i + vec3(0,1,0)), sorte(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(sorte(i + vec3(0,0,1)), sorte(i + vec3(1,0,1)), f.x), mix(sorte(i + vec3(0,1,1)), sorte(i + vec3(1,1,1)), f.x), f.y), f.z);
  }`;
/* as cores de cada parte, pintadas a partir da posição */
const PINTURA = {
  cabeca: `
    vec3 pinta(vec3 p) {
      float n = ruido(p * 22.);
      vec3 creme = mix(vec3(.80, .74, .62), vec3(.52, .44, .34), n * .7);
      vec3 ouro = mix(vec3(1., .50, .05), vec3(1., .72, .20), n);
      vec3 verde = mix(vec3(.00, .26, .15), vec3(.04, .62, .36), n);
      vec3 c = creme;
      c = mix(c, ouro, smoothstep(-.11, -.05, p.y) * smoothstep(.0, .12, p.z));
      float topo = smoothstep(.115, .15, p.y + (n - .5) * .05);
      c = mix(c, verde, topo);
      float risca = 1. - smoothstep(.035, .06, abs(p.x) + (n - .5) * .03 - max(0., -p.z) * .05);
      c = mix(c, vec3(.95, .93, .88), risca * smoothstep(.10, .14, p.y));
      c = mix(c, vec3(.02, .05, .16), smoothstep(.0, .05, .035 - abs(p.y - .125 - (n - .5) * .02)) * .75 * step(.05, abs(p.x)));
      return c;
    }`,
  abdome: `
    vec3 pinta(vec3 p) {
      float n = ruido(p * 16.);
      vec3 azul = mix(vec3(.02, .10, .55), vec3(.06, .34, 1.), n);
      vec3 ouro = mix(vec3(1., .48, .04), vec3(1., .74, .22), n);
      vec3 creme = vec3(.94, .90, .80);
      float x = abs(p.x);
      vec3 c = azul;
      float arco = abs(length(vec2(x - .20, (p.z + .02) * .72)) - .145);
      c = mix(c, ouro, 1. - smoothstep(.10, .13, length(vec2(x - .20, (p.z + .02) * .72))));
      c = mix(c, creme, 1. - smoothstep(.018, .032, arco));
      c = mix(c, creme, 1. - smoothstep(.028, .045, x + (n - .5) * .02));
      c = mix(c, vec3(.01, .02, .07), smoothstep(.045, .055, x) * (1. - smoothstep(.07, .085, x)));
      c = mix(c, vec3(.05, 1., .42), (1. - smoothstep(.025, .04, length(vec2(x - .15, p.z + .32)))) * .9);
      c = mix(c, creme * .85, smoothstep(.02, -.14, p.y));
      return c;
    }`,
  presa: `
    vec3 pinta(vec3 p) {
      float n = ruido(p * 30.);
      vec3 c = mix(vec3(.00, .40, .95), vec3(.02, .90, .62), smoothstep(-.12, .1, p.y + (n - .5) * .1));
      return mix(c, vec3(.75, 1., .92), smoothstep(.6, .9, n) * .5);
    }`,
  perna: `
    vec3 pinta(vec3 p) {
      float n = ruido(p * vec3(26., 18., 26.) + semente);
      vec3 creme = mix(vec3(.96, .86, .66), vec3(.78, .60, .38), n);
      float faixa = smoothstep(.15, .55, sin(p.y * 24. + semente * 5. + n * 1.6));
      vec3 c = mix(creme, mix(vec3(.05, .07, .20), vec3(.20, .12, .07), n), faixa * .9);
      c = mix(c, vec3(1., .55, .08), smoothstep(.75, .95, ruido(p * 9. + semente)) * .6);
      return mix(c, vec3(.02, .03, .09), ponta * smoothstep(.02, .20, p.y));
    }`,
  palpo: `
    vec3 pinta(vec3 p) {
      float n = ruido(p * 30. + semente);
      vec3 c = mix(vec3(.98, .92, .78), vec3(.82, .66, .44), n);
      return mix(c, vec3(1., .58, .10), ponta * smoothstep(.0, .12, p.y));
    }`,
};
function criaPelo(parte, { comprimento, densidade = 62, penteia = [0, -0.4, 0], semente = 0, ponta = 0 }) {
  return new ShaderMaterial({
    uniforms: {
      comprimento: { value: comprimento },
      densidade: { value: densidade },
      penteia: { value: new Vector3(...penteia) },
      estica: { value: 1 }, // as pernas mudam de tamanho: o desenho não pode esticar junto
      semente: { value: semente },
      ponta: { value: ponta },
    },
    vertexShader: `
      attribute float camada;
      uniform float comprimento;
      uniform float estica;
      uniform vec3 penteia;
      varying vec3 vP;
      varying vec3 vN;
      varying vec3 vV;
      varying float vH;
      void main() {
        vH = camada;
        vP = vec3(position.x, position.y * estica, position.z);
        vec3 fora = normal * camada + penteia * camada * camada;
        fora.y /= estica;
        vec4 mv = modelViewMatrix * vec4(position + fora * comprimento, 1.);
        vN = normalMatrix * normal;
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float densidade;
      uniform float semente;
      uniform float ponta;
      varying vec3 vP;
      varying vec3 vN;
      varying vec3 vV;
      varying float vH;
      ${RUIDO}
      ${PINTURA[parte]}
      void main() {
        vec3 q = vP * densidade;
        vec3 casa = floor(q);
        float s = sorte(casa);
        vec3 f = fract(q) - .5 + (vec3(s, sorte(casa + 7.), sorte(casa + 13.)) - .5) * .55;
        float alto = .35 + .65 * s;
        if (vH > 0. && length(f) > .62 * (1. - vH / alto)) discard;
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        float luz = .34 + .78 * max(dot(n, normalize(vec3(-.45, .75, .55))) * .75 + .25, 0.);
        vec3 c = pinta(vP) * luz * (.42 + .75 * vH + .16 * s);
        float borda = pow(1. - max(dot(n, v), 0.), 2.5);
        c += borda * vec3(.16, .34, 1.) * .55 * (.4 + vH);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
}
/** A mesma forma repetida em camadas, da pele até a ponta do pelo. */
function emCamadas(base, quantas) {
  const g = new InstancedBufferGeometry();
  g.index = base.index;
  g.setAttribute('position', base.attributes.position);
  g.setAttribute('normal', base.attributes.normal);
  g.setAttribute('camada', new InstancedBufferAttribute(Float32Array.from({ length: quantas }, (_, i) => i / (quantas - 1)), 1));
  g.instanceCount = quantas;
  return g;
}
function bola(lx, ly, lz, quadrado = 1, molda) {
  const g = new SphereGeometry(1, 40, 28);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)].map((c) => Math.sign(c) * Math.abs(c) ** quadrado);
    const q = [v[0] * lx, v[1] * ly, v[2] * lz];
    molda?.(q);
    p.setXYZ(i, ...q);
  }
  g.computeVertexNormals();
  return g;
}
/** Um gomo de perna, de altura 1, mais grosso no começo e arredondado nas pontas. */
function gomo(r0, r1) {
  const perfil = [];
  for (let i = 0; i <= 12; i += 1) {
    const f = i / 12;
    const redondo = Math.min(1, Math.sqrt(Math.min(f, 1 - f) * 12));
    perfil.push(new Vector2((r0 + (r1 - r0) * f + Math.sin(f * Math.PI) * r0 * 0.14) * redondo, f - 0.5));
  }
  return new LatheGeometry(perfil, 14);
}

/* ---------- os raios ---------- */
const GOMOS = 16;
const FAIXA = [-1, -0.2, 0, 0.2, 1];
/** Um raio: fita de luz quebrada, branca no meio e colorida na borda, que se refaz várias vezes por segundo. */
function criaRaio(cor, largura) {
  const g = new BufferGeometry();
  const pos = new BufferAttribute(new Float32Array((GOMOS + 1) * 15), 3);
  const tinta = new Color(cor);
  const claro = tinta.clone().lerp(new Color(0xffffff), 0.75);
  const cores = [];
  const faces = [];
  for (let i = 0; i <= GOMOS; i += 1) {
    FAIXA.forEach((f, j) => {
      const c = j === 2 ? claro : tinta;
      cores.push(c.r, c.g, c.b, Math.abs(f) === 1 ? 0 : j === 2 ? 1 : 0.5);
      if (i < GOMOS && j < 4) {
        const a = i * 5 + j;
        faces.push(a, a + 1, a + 5, a + 1, a + 6, a + 5);
      }
    });
  }
  g.setAttribute('position', pos);
  g.setAttribute('color', new Float32BufferAttribute(cores, 4));
  g.setIndex(faces);
  const malha = new Mesh(g, new MeshBasicMaterial({ vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false, side: DoubleSide, opacity: 0 }));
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
      for (let i = 0; i <= GOMOS; i += 1) {
        const f = (i / GOMOS) * ate;
        FAIXA.forEach((q, j) => {
          const lado = desvio[i] * tremor * Math.min(1, l) + q * largura;
          pos.setXYZ(i * 5 + j, a.x + dx * f - (dy / l) * lado, a.y + dy * f + (dx / l) * lado, a.z + (b.z - a.z) * f);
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

/** Devolve a vez ao navegador: montada em pedaços, a aranha não segura a rolagem. */
const folga = () => new Promise((segue) => requestAnimationFrame(() => setTimeout(segue)));

export async function criaAranha({ caixa, tela, colunas, chao, aoPassar, reduceMotion = false, leve = false }) {
  const render = new WebGLRenderer({ canvas: tela, alpha: true, antialias: true });
  // o pelo é fino: desenha um pouco acima da tela comum para não serrilhar, sem pesar na placa de vídeo
  const dpr = window.devicePixelRatio || 1;
  let nitidez = Math.min(Math.max(dpr, 1), 1.25);
  render.setPixelRatio(nitidez);
  render.shadowMap.enabled = true;
  render.shadowMap.type = PCFShadowMap;
  const cena = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 80);
  const luz = brilho();
  const soma = { blending: AdditiveBlending, transparent: true, depthWrite: false };
  const tempo = { value: 0 };

  // só para a sombra: o pelo tem a própria luz
  const sol = new DirectionalLight(0xffffff, 1);
  sol.castShadow = true;
  sol.shadow.mapSize.setScalar(leve ? 512 : 1024);
  sol.shadow.radius = leve ? 4.5 : 9;
  sol.shadow.bias = -0.002;
  Object.assign(sol.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 0.5, far: 14 });
  cena.add(sol, sol.target);
  const piso = new Mesh(new PlaneGeometry(60, 30), new ShadowMaterial({ color: 0x01030f, opacity: 0.45 }));
  piso.rotation.x = -Math.PI / 2;
  piso.receiveShadow = true;
  cena.add(piso);
  const clarao = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: luz, color: CORES[0], opacity: 0.4, ...soma }));
  clarao.rotation.x = -Math.PI / 2;
  clarao.position.y = -0.01;
  clarao.scale.setScalar(6);
  cena.add(clarao);

  await folga();

  /* ---------- o corpo ---------- */
  // menos camadas pesa bem menos na placa de vídeo e o pelo continua cheio
  const CAMADAS = leve ? 8 : 12;
  const invisivel = new MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const parte = (base, camadas, material, pai) => {
    const m = new Mesh(camadas, material);
    m.frustumCulled = false;
    const s = new Mesh(base, invisivel);
    s.castShadow = true;
    m.add(s);
    pai.add(m);
    return m;
  };
  const bicho = new Group(); // posição e direção
  const corpo = new Group(); // balanço e inclinação
  const cabeca = new Group(); // vira para olhar
  bicho.add(corpo);
  corpo.add(cabeca);
  cena.add(bicho);
  const peca = (nome, forma, opcoes, [x, y, z], pai) => {
    const m = parte(forma, emCamadas(forma, CAMADAS), criaPelo(nome, opcoes), pai);
    m.position.set(x, y, z);
    return m;
  };
  const gCabeca = bola(0.315, 0.225, 0.35, 0.82, (q) => {
    if (q[2] > 0) q[1] *= 1 + q[2] * 0.5; // a testa é mais alta na frente
    else q[0] *= 1 + q[2] * 0.35;
  });
  peca('cabeca', gCabeca, { comprimento: 0.05, penteia: [0, -0.1, -0.8] }, [0, 0, 0], cabeca);
  await folga();
  const gAbdome = bola(0.33, 0.29, 0.46, 0.95, (q) => {
    q[0] *= 1 - Math.max(0, -q[2]) * 0.5;
  });
  const abdome = peca('abdome', gAbdome, { comprimento: 0.065, densidade: 56, penteia: [0, -0.3, -0.9] }, [0, 0.12, -0.72], corpo);
  await folga();
  const gPresa = bola(0.085, 0.15, 0.08);
  [-1, 1].forEach((l) => {
    peca('presa', gPresa, { comprimento: 0.035, densidade: 80, penteia: [0, -0.9, 0.1] }, [l * 0.092, -0.215, 0.3], cabeca).rotation.z = l * 0.06;
  });
  const palpos = [-1, 1].map((l) => {
    const g = new Group();
    g.position.set(l * 0.215, -0.13, 0.27);
    const a = peca('palpo', gomo(0.045, 0.042), { comprimento: 0.05, densidade: 74, penteia: [0, 0.7, 0], semente: l }, [0, 0.0, 0.08], g);
    a.scale.y = 0.2;
    a.material.uniforms.estica.value = 0.2;
    a.rotation.x = 1.25;
    const b = peca('palpo', gomo(0.044, 0.05), { comprimento: 0.055, densidade: 74, penteia: [0, 0.7, 0], semente: l + 3, ponta: 1 }, [-l * 0.02, -0.11, 0.18], g);
    b.scale.y = 0.24;
    b.material.uniforms.estica.value = 0.24;
    b.rotation.x = Math.PI - 0.25;
    cabeca.add(g);
    return g;
  });
  await folga();
  // os olhos: vidro preto com o céu e a janela refletidos
  const vidro = new ShaderMaterial({
    vertexShader: `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        vN = normalMatrix * normal;
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        vec3 r = reflect(-v, n);
        vec3 c = vec3(.003, .004, .012);
        c += vec3(.05, .16, .6) * smoothstep(.1, 1., r.y) * .5;
        c += vec3(.0, .5, .25) * smoothstep(-.2, -1., r.y) * .18;
        c += vec3(1.) * smoothstep(.90, .95, dot(r, normalize(vec3(-.42, .62, .66))));
        c += vec3(.7, .85, 1.) * smoothstep(.975, .99, dot(r, normalize(vec3(.5, .1, .85)))) * .7;
        c += vec3(.25, .5, 1.) * pow(1. - max(dot(n, v), 0.), 3.) * .8;
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const gOlho = new SphereGeometry(1, 28, 20);
  [[0.108, 0.035, 0.315, 0.1], [0.262, 0.065, 0.225, 0.056], [0.272, 0.15, 0.03, 0.036], [0.2, 0.2, -0.12, 0.03]].forEach(([x, y, z, r]) => [-1, 1].forEach((l) => {
    const o = new Mesh(gOlho, vidro);
    o.position.set(x * l, y, z);
    o.scale.setScalar(r);
    cabeca.add(o);
  }));

  await folga();

  /* ---------- as pernas ---------- */
  const COXA = 0.56;
  const CANELA = 0.58;
  const PATA = 0.36;
  const formas = [gomo(0.052, 0.044), gomo(0.042, 0.028), gomo(0.027, 0.015)];
  const formasPelo = formas.map((f) => emCamadas(f, Math.round(CAMADAS * 0.75)));
  const pernas = [];
  [-1, 1].forEach((lado) => [26, 66, 108, 146].forEach((g, i) => {
    const a = (g * Math.PI) / 180;
    const alcance = [1.12, 1.02, 0.98, 1.1][i];
    const gomos = formas.map((f, j) => parte(f, formasPelo[j], criaPelo('perna', {
      comprimento: [0.038, 0.032, 0.022][j], densidade: 70, penteia: [0, 0.9, 0], semente: i * 1.7 + j * 0.9 + (lado > 0 ? 0.3 : 0), ponta: j === 2 ? 1 : 0,
    }), cena));
    pernas.push({
      gomos,
      quadril: new Vector3(lado * 0.24, -0.1, 0.2 - i * 0.13),
      pouso: [lado * Math.sin(a) * alcance, Math.cos(a) * alcance],
      turma: (i + (lado > 0 ? 1 : 0)) % 2,
      pe: new Vector3(), de: new Vector3(), para: new Vector3(), passo: 1,
    });
  }));

  await folga();

  /* ---------- as luzes dela ---------- */
  const raiosPorCor = [AZUL, OURO, VERDE].map((c) => [criaRaio(c, 0.13), criaRaio(c, 0.11)]);
  const escapes = Array.from({ length: leve ? 4 : 7 }, (_, i) => ({ r: criaRaio([VERDE, AZUL, OURO][i % 3], 0.045), t: 0, vida: 1, fim: new Vector3() }));
  [...raiosPorCor.flat(), ...escapes.map((e) => e.r)].forEach((r) => cena.add(r.malha));
  const aura = new Sprite(new SpriteMaterial({ map: luz, color: AZUL, opacity: 0.5, ...soma }));
  aura.scale.setScalar(3.4);
  cena.add(aura);
  const qualCor = (k) => [AZUL, OURO, VERDE].indexOf(corDa(k));

  /* ---------- medidas: o mundo 3D é encaixado nas colunas da página ---------- */
  let W = 1;
  let H = 1;
  let pontas = []; // o pé de cada coluna, no mundo
  let lugares = []; // onde a aranha para, embaixo de cada coluna
  let fios = null;
  let acesos = [];
  const v1 = new Vector3();
  const v2 = new Vector3();
  const v3 = new Vector3();
  const v4 = new Vector3();
  /** Do ponto da tela para o plano em pé z, ou para o chão quando z é nulo. */
  const paraMundo = (px, py, z) => {
    const p = new Vector3((px / W) * 2 - 1, 1 - (py / H) * 2, 0.5).unproject(camera).sub(camera.position);
    return p.multiplyScalar(z === null ? -camera.position.y / p.y : (z - camera.position.z) / p.z).add(camera.position);
  };
  const naTela = (p) => {
    v1.copy(p).project(camera);
    return [(v1.x * 0.5 + 0.5) * W, (-v1.y * 0.5 + 0.5) * H];
  };

  const tintaFio = (cor, aceso, forca) => new ShaderMaterial({
    uniforms: { t: tempo, cor: { value: new Color(cor) }, aceso, forca: { value: forca } },
    ...soma,
    side: DoubleSide,
    vertexShader: `
      attribute float caminho;
      varying float vF;
      void main() { vF = caminho; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `
      uniform float t;
      uniform vec3 cor;
      uniform float aceso;
      uniform float forca;
      varying float vF;
      void main() {
        float corre = pow(.5 + .5 * sin(vF * 6.28 - t * 2.4), 14.);
        vec3 c = mix(vec3(.75, .84, 1.), cor, aceso);
        gl_FragColor = vec4(c, forca * (.5 + aceso * .5 + corre * .6));
        #include <colorspace_fragment>
      }`,
  });
  /** Uma fita que passa pelos pontos (em pixels da tela), no plano z. */
  function fita(lista, larg, z, material, soltos = false) {
    const pos = [];
    const caminho = [];
    const passo = soltos ? 2 : 1;
    for (let i = 0; i < lista.length - 1; i += passo) {
      const [a, b] = [lista[i], lista[i + 1]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = (-(b[1] - a[1]) / l) * larg * 0.5;
      const ny = ((b[0] - a[0]) / l) * larg * 0.5;
      [[a, 1], [a, -1], [b, 1], [b, 1], [a, -1], [b, -1]].forEach(([q, lado]) => {
        const p = paraMundo(q[0] + nx * lado, q[1] + ny * lado, z);
        pos.push(p.x, p.y, p.z);
        caminho.push(q[2] ?? (q === a ? i : i + 1) / (lista.length - 1));
      });
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('caminho', new Float32BufferAttribute(caminho, 1));
    const m = new Mesh(g, material);
    m.frustumCulled = false;
    return m;
  }
  const curva = (a, b, cai, n = 22) => Array.from({ length: n + 1 }, (_, i) => {
    const f = i / n;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + cai * 4 * f * (1 - f)];
  });

  function tece(pes) {
    fios?.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    if (fios) cena.remove(fios);
    fios = new Group();
    const gotas = [];
    const apagado = { value: 0 };
    // a teia lá atrás, aberta a partir do alto
    const cx = W / 2;
    const cy = H * 0.3;
    const raio = Math.hypot(W / 2, H) * 1.02;
    const teia = [];
    const angulos = Array.from({ length: 26 }, (_, i) => (i / 26) * Math.PI * 2 + (Math.random() - 0.5) * 0.1);
    const em = (ang, r) => [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, r / raio * 2];
    angulos.forEach((ang, i) => {
      teia.push(em(ang, 60), em(ang, raio));
      const outro = i === 25 ? angulos[0] + Math.PI * 2 : angulos[i + 1];
      for (let r = 110; r < raio; r *= 1.2) {
        let antes = em(ang, r);
        for (let q = 1; q <= 5; q += 1) {
          const f = q / 5;
          const p = em(ang + (outro - ang) * f, r * (1 - 0.22 * f * (1 - f)));
          teia.push(antes, p);
          antes = p;
        }
      }
    });
    fios.add(fita(teia, 1.1, -3, tintaFio(0x5f8cff, { value: 1 }, 0.17), true));

    // de coluna a coluna, dois fios que caem como varal; acendem quando a aranha passa
    acesos = pes.slice(1).map((b, k) => {
      const a = pes[k];
      const aceso = { value: 0 };
      const mesma = Math.abs(a[1] - b[1]) < 30;
      [[26, 2.2], [46, 1.3]].forEach(([cai, larg]) => {
        const c = curva(a, b, mesma ? cai : 10);
        fios.add(fita(c, larg, -0.9, tintaFio(corDa(k + 1), aceso, 0.85)));
        for (let i = 0; i < 3; i += 1) gotas.push(c[2 + Math.floor(Math.random() * 18)]);
      });
      return aceso;
    });
    // e as pontas soltas, que somem para os lados
    const ultimo = pes.at(-1);
    [[[-20, pes[0][1] - 60], pes[0]], [ultimo, [W + 20, ultimo[1] - 60]]].forEach(([a, b]) => {
      const c = curva(a, b, 40);
      fios.add(fita(c, 1.6, -0.9, tintaFio(AZUL, apagado, 0.7)));
      gotas.push(c[7], c[14]);
    });
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(gotas.flatMap((p) => paraMundo(p[0], p[1], -0.88).toArray()), 3));
    fios.add(new Points(g, new PointsMaterial({ map: gota(), size: leve ? 0.13 : 0.11, color: 0xdbe7ff, transparent: true, depthWrite: false })));
    cena.add(fios);
  }

  /* ---------- o andar ---------- */
  let k = 0;
  let saiu = 0;
  let disparo = 1;
  let x = 0;
  let z = 0;
  let vel = 0;
  let vira = 0;
  let olha = 0;
  let parada = false;
  let t = 0;
  let rumo = 1; // para que lado a patrulha está indo
  let presa = 0; // até quando fica na coluna que a pessoa escolheu
  let rolou = -9;
  let piso0 = 0;
  const mouse = { px: 0, py: 0, tem: false };
  const CIMA = new Vector3(0, 1, 0);
  const estica = (malha, a, b, comprimento) => {
    v4.subVectors(b, a);
    const l = v4.length();
    malha.position.addVectors(a, b).multiplyScalar(0.5);
    malha.quaternion.setFromUnitVectors(CIMA, v4.divideScalar(l || 1));
    malha.scale.set(1, l * 1.1, 1); // passa um pouco, para as juntas se encontrarem
    malha.material.uniforms.estica.value = comprimento;
  };
  const pouso = (p, saida) => {
    const c = Math.cos(vira);
    const s = Math.sin(vira);
    return saida.set(x + p.pouso[0] * c + p.pouso[1] * s, 0, z - p.pouso[0] * s + p.pouso[1] * c);
  };

  const limite = (v, a, b) => Math.max(a, Math.min(b, v));
  /* para onde ir agora: a coluna escolhida, o mouse, a rolagem ou a patrulha */
  function alvo() {
    const x0 = lugares[0].x;
    const x1 = lugares[lugares.length - 1].x;
    const funda = lugares[0].z;
    if (t < presa) return { x: lugares[k].x, z: funda, pressa: 6 };
    if (mouse.tem) {
      // no chão dela, o cursor também a puxa um pouco para cima e para baixo
      const no = paraMundo(mouse.px, limite(mouse.py, piso0 - 34, piso0 + 46), null);
      return { x: limite(no.x, x0, x1), z: mouse.py > piso0 - 90 ? no.z : funda, pressa: 7.5 };
    }
    if (t - rolou < 1.1) {
      // rolando a página, ela atravessa as colunas junto
      const c = chao.getBoundingClientRect();
      const parte = limite((window.innerHeight - c.top - c.height * 0.35) / (window.innerHeight * 0.55), 0, 1);
      return { x: x0 + (x1 - x0) * parte, z: funda, pressa: 7 };
    }
    if (x >= x1 - 0.15) rumo = -1;
    else if (x <= x0 + 0.15) rumo = 1;
    return { x: rumo > 0 ? x1 : x0, z: funda, pressa: limite((x1 - x0) / 3.4, 0.9, 2.8) };
  }

  function anda(dt) {
    const a = alvo();
    const falta = a.x - x;
    const quer = limite(falta * 7, -a.pressa, a.pressa);
    vel += (quer - vel) * Math.min(1, dt * 11);
    x += vel * dt;
    z += (a.z - z) * Math.min(1, dt * 6);
    parada = Math.abs(falta) < 0.06 && Math.abs(vel) < 0.3;

    const ultima = lugares.length - 1;
    const nova = limite(Math.round(((x - lugares[0].x) / (lugares[ultima].x - lugares[0].x)) * ultima), 0, ultima);
    if (t >= presa && nova !== k) {
      saiu = k;
      k = nova;
      disparo = 0;
      aoPassar?.(k);
    }

    // andando, vira para o lado em que vai; parada, encara quem está olhando
    const andando = Math.min(1, Math.abs(vel) / 1.6);
    const querVira = Math.sign(vel) * 0.8 * andando + (1 - andando) * Math.sin(t * 0.7) * 0.12;
    vira += (querVira - vira) * Math.min(1, dt * 8);
    const querOlha = mouse.tem ? limite((paraMundo(mouse.px, piso0, null).x - x) * 0.16, -0.6, 0.6) : Math.sin(t * 0.9) * 0.22;
    olha += (querOlha - olha) * Math.min(1, dt * 6);

    bicho.position.set(x, 0.43 + Math.sin(t * (parada ? 2.4 : 19)) * 0.014, z);
    bicho.rotation.y = vira;
    corpo.rotation.set(-0.2 + Math.sin(t * 2.4) * 0.012, 0, Math.sin(t * 9.5) * 0.02 * andando);
    cabeca.rotation.set(-0.1, olha, Math.sin(t * 0.8) * 0.06 * (1 - andando));
    const respira = 1 + Math.sin(t * 2.4) * 0.02;
    abdome.scale.set(respira, respira, 1);
    abdome.rotation.y = -vel * 0.035;
    palpos.forEach((g, i) => {
      g.rotation.x = Math.sin(t * 8 + i * 2.6) * 0.14;
    });
    bicho.updateMatrixWorld(true);

    const ocupada = [0, 1].map((g) => pernas.some((p) => p.turma === g && p.passo < 1));
    const passada = limite(0.11 - Math.abs(vel) * 0.01, 0.048, 0.11);
    pernas.forEach((p, i) => {
      pouso(p, v1);
      if (p.passo >= 1) {
        const d = Math.hypot(v1.x - p.pe.x, v1.z - p.pe.z);
        if (d > 0.2 && (!ocupada[1 - p.turma] || d > 0.6)) {
          p.de.copy(p.pe);
          p.para.copy(v1);
          p.para.x += vel * passada * 1.25; // pisa onde o corpo vai estar
          p.passo = 0;
          ocupada[p.turma] = true;
        }
      } else {
        p.passo = Math.min(1, p.passo + dt / passada);
        p.pe.lerpVectors(p.de, p.para, p.passo);
        p.pe.y = Math.sin(Math.PI * p.passo) * 0.22;
      }
      // a perninha da frente, de vez em quando, dá um tchau
      const pe = v3.copy(p.pe);
      if (parada && i === (k % 2 ? 4 : 0)) {
        const aceno = Math.max(0, Math.sin(t * 0.9)) ** 3;
        pe.y += aceno * (0.55 + Math.sin(t * 11) * 0.09);
      }
      // coxa e canela dobram no joelho; a pata desce do tornozelo até o chão
      const quadril = v1.copy(p.quadril).applyMatrix4(corpo.matrixWorld).clone();
      const tornozelo = v2.set(quadril.x - pe.x, 0, quadril.z - pe.z).normalize().multiplyScalar(0.12).add(pe);
      tornozelo.y += PATA * 0.92;
      const reta = v4.subVectors(tornozelo, quadril).clone();
      const d = Math.min(reta.length(), (COXA + CANELA) * 0.995);
      reta.normalize();
      const meio = (COXA * COXA - CANELA * CANELA + d * d) / (2 * d);
      const alto = Math.sqrt(Math.max(0, COXA * COXA - meio * meio));
      const sobe = new Vector3(0, 1, 0).addScaledVector(reta, -reta.y).normalize();
      const joelho = quadril.clone().addScaledVector(reta, meio).addScaledVector(sobe, alto);
      const fim = tornozelo.clone();
      const ponta = pe.clone();
      estica(p.gomos[0], quadril, joelho, COXA);
      estica(p.gomos[1], joelho, fim, CANELA);
      estica(p.gomos[2], fim, ponta, PATA);
    });

    sol.position.set(x - 2.2, 5, z + 1.2);
    sol.target.position.set(x, 0, z);
    clarao.position.set(x, -0.01, z);
    clarao.material.color.lerp(v5.set(corDa(k)), Math.min(1, dt * 6));
    clarao.material.opacity = 0.3 + 0.08 * Math.sin(t * 3);
    aura.position.set(x, 0.5, z - 0.9);
    aura.material.color.copy(clarao.material.color);
    aura.material.opacity = 0.26 + 0.08 * Math.sin(t * 3.4);
  }
  const v5 = new Color();

  function soltaRaios(dt) {
    raiosPorCor.flat().forEach((r) => r.apaga());
    escapes.forEach((e) => e.r.apaga());
    acesos.forEach((a, i) => {
      // o fio entre duas colunas acende quando a aranha está entre elas e fica aceso, mais calmo
      const entre = x > Math.min(lugares[i].x, lugares[i + 1].x) - 0.1 && x < Math.max(lugares[i].x, lugares[i + 1].x) + 0.1;
      a.value = Math.max(a.value - dt * 0.6, entre && !parada ? 1 : Math.min(a.value, 1));
    });
    if (reduceMotion) return;
    const fz = z - 0.5;
    const costas = new Vector3(x - Math.sin(vira) * 0.75, 0.72, fz);
    disparo = Math.min(1, disparo + dt / 0.14);
    raiosPorCor[qualCor(k)][0].traca(costas, pontas[k], disparo, parada ? 0.8 : 1, dt, 0.2);
    if (!parada && disparo < 1) raiosPorCor[qualCor(saiu)][1].traca(costas, pontas[saiu], 1, 0.7 * (1 - disparo), dt, 0.2);
    // faíscas curtas que escapam do corpo para todo lado
    escapes.forEach((e) => {
      e.t -= dt;
      if (e.t <= 0) {
        const a = Math.random() * 6.28;
        const l = 0.8 + Math.random() * 0.75;
        e.vida = 0.12 + Math.random() * 0.25;
        e.t = e.vida;
        e.fim.set(Math.cos(a) * l, Math.sin(a) * l * 0.8, -0.1);
      }
      v2.set(x, 0.55, fz);
      e.r.traca(v2, v3.copy(v2).add(e.fim), Math.min(1, (1 - e.t / e.vida) * 3), 0.7 * Math.min(1, (e.t / e.vida) * 2), dt, 0.22);
    });
  }

  function desenha(dt) {
    t += dt;
    tempo.value = t;
    anda(dt);
    soltaRaios(dt);
    render.render(cena, camera);
  }

  function mede() {
    W = caixa.clientWidth;
    H = caixa.clientHeight;
    if (!W || !H) return;
    render.setSize(W, H, false);
    const base = caixa.getBoundingClientRect();
    const c = chao.getBoundingClientRect();
    piso0 = c.top - base.top + c.height * 0.6;
    // quantos pixels vale uma unidade: é o tamanho da aranha na tela
    const unidade = W < 700 ? 82 : Math.min(118, 78 + W * 0.028);
    const longe = H / (2 * Math.tan((camera.fov * Math.PI) / 360) * unidade);
    camera.aspect = W / H;
    camera.position.set(0, Math.sin(INCLINA) * longe, Math.cos(INCLINA) * longe);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(W, H, 0, H / 2 - piso0, W, H);
    camera.updateMatrixWorld(true);
    const pes = colunas.map((el) => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2 - base.left, r.bottom - base.top];
    });
    pontas = pes.map(([px, py]) => paraMundo(px, py, -0.9));
    // paradas por igual, uma por coluna: embaixo de cada coluna ou, no celular, de um lado ao outro
    const de = W < 700 ? 92 : pes[0][0];
    const ate = W < 700 ? W - 92 : pes[pes.length - 1][0];
    lugares = pes.map((_, i) => paraMundo(de + ((ate - de) * i) / (pes.length - 1), piso0, null));
    tece(pes);
    x = lugares[k].x;
    z = lugares[k].z;
    vel = 0;
    pernas.forEach((p) => {
      pouso(p, p.pe);
      p.passo = 1;
    });
    desenha(0);
  }
  // a placa de vídeo prepara tudo em segundo plano; sem isso a página trava no primeiro desenho
  await folga();
  await render.compileAsync(cena, camera).catch(() => {});
  await folga();
  // e o primeiro desenho é feito peça por peça, uma por quadro
  const pecas = [];
  cena.traverse((o) => {
    if (o.isMesh || o.isSprite) pecas.push(o);
  });
  pecas.forEach((o) => o.layers.disable(0));
  mede();
  for (let i = 0; i < pecas.length; i += 6) {
    await folga();
    pecas.slice(i, i + 6).forEach((o) => o.layers.enable(0));
    render.render(cena, camera);
  }
  new ResizeObserver(() => {
    if (caixa.clientWidth !== W || caixa.clientHeight !== H) mede();
  }).observe(caixa);

  if (!reduceMotion) {
    caixa.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = caixa.getBoundingClientRect();
      Object.assign(mouse, { px: e.clientX - r.left, py: e.clientY - r.top, tem: true });
      presa = 0;
    });
    caixa.addEventListener('pointerleave', () => {
      mouse.tem = false;
    });
    window.addEventListener('scroll', () => {
      if (!visto) return;
      rolou = t;
      mouse.tem = false; // quem está rolando manda; mexeu o mouse, ele volta a mandar
    }, { passive: true });
  }

  let visto = false;
  let antes = 0;
  let somaQuadros = 0;
  let quantos = 0;
  const quadro = (agora) => {
    if (!visto) return;
    const passou = agora - antes;
    // tela de 120 Hz ou mais: desenha no máximo 60 vezes por segundo, o movimento é o mesmo e pesa a metade
    if (passou < 11) {
      requestAnimationFrame(quadro);
      return;
    }
    antes = agora;
    desenha(Math.min(0.04, passou / 1000));
    // aparelho que engasga: basta alguns quadros atrasados para desenhar com menos pontos, até ficar liso
    if (passou < 200) {
      if (passou > 22) somaQuadros += 1;
      quantos += 1;
    }
    if (quantos === 40) {
      if (somaQuadros >= 4 && nitidez > 0.7) {
        nitidez = Math.max(0.7, nitidez - 0.15);
        render.setPixelRatio(nitidez);
      }
      somaQuadros = 0;
      quantos = 0;
    }
    requestAnimationFrame(quadro);
  };
  return {
    /** A pessoa escolheu a coluna n: corre para lá e espera um pouco. */
    vai(n) {
      if (n !== k) {
        saiu = k;
        k = n;
        disparo = 0;
      }
      presa = t + 3;
      mouse.tem = false;
      if (reduceMotion) mede();
      aoPassar?.(k);
    },
    liga(sim) {
      if (reduceMotion || sim === visto) return;
      visto = sim;
      antes = performance.now();
      if (sim) requestAnimationFrame(quadro);
    },
  };
}
