import {
  AdditiveBlending, AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DoubleSide,
  Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera,
  PlaneGeometry, PointLight, Points, PointsMaterial, Scene, SphereGeometry, Sprite, SpriteMaterial, TextureLoader, TorusGeometry,
  TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

/**
 * O mapa mental da Dalas em 3D: uma teia com seis serviços, um cérebro de pontos de luz no meio e
 * uma aranha pequena que anda de um serviço ao outro soltando raios azuis, dourados e verde neon:
 * o raio liga o serviço de onde ela saiu ao próximo, e a ligação fica acesa.
 * As pernas não são gravadas: cada pé fica preso no fio e só dá o passo quando o corpo se afasta.
 * Quem manda na ordem é src/modules/method.js, por vai(k).
 */
const OURO = 0xf1d48c;
const AZUL = 0x7caaff;
const VERDE = 0x2dff7e; // neon
const CORES = [OURO, AZUL, OURO, VERDE, AZUL, VERDE];
const ANGULOS = [150, 90, 30, -30, -90, -150].map((g) => (g * Math.PI) / 180);
const PARADA = 0.64; // onde a aranha para: entre o cérebro e o serviço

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

/**
 * Um cérebro de lado feito de pontos: os lobos são bolas achatadas somadas, com as dobras desenhadas
 * por linhas de luz, o cerebelo riscado atrás e o tronco embaixo.
 */
const LOBOS = [
  // x, y, z, largura, altura, fundura, peso, de que é feito
  [-0.5, 0.12, 0, 0.72, 0.6, 0.55, 5, 'dobra'],
  [0.12, 0.3, 0, 0.85, 0.62, 0.6, 6, 'dobra'],
  [0.68, 0.05, 0, 0.56, 0.5, 0.5, 3, 'dobra'],
  [-0.1, -0.3, 0.12, 0.62, 0.27, 0.5, 3, 'dobra'],
  [0.66, -0.5, 0, 0.36, 0.25, 0.36, 2, 'risco'],
  [0.3, -0.72, 0, 0.12, 0.36, 0.12, 0.8, 'liso'],
];
function pontosDoCerebro(quantos) {
  const pos = [];
  const cor = [];
  const c = new Color();
  const total = LOBOS.reduce((n, l) => n + l[6], 0);
  while (pos.length < quantos * 3) {
    let sorte = Math.random() * total;
    const k = LOBOS.findIndex((l) => (sorte -= l[6]) < 0);
    const [cx, cy, cz, lx, ly, lz, , jeito] = LOBOS[k];
    const a = Math.random() * Math.PI * 2;
    const h = Math.random() * 2 - 1;
    const r = Math.sqrt(1 - h * h);
    const x = cx + Math.cos(a) * r * lx;
    const y = cy + Math.sin(a) * r * ly;
    const z = cz + h * lz;
    // só o lado de cá e só a casca de fora da soma
    if (z < -0.12 || LOBOS.some((l, m) => m !== k && ((x - l[0]) / l[3]) ** 2 + ((y - l[1]) / l[4]) ** 2 + ((z - l[2]) / l[5]) ** 2 < 0.96)) continue;
    let luz = 1;
    if (jeito === 'dobra') {
      const onda = Math.sin(8.5 * x + 2.1 * Math.sin(5.5 * y + 1) + 1.3 * Math.sin(9 * y)) + Math.sin(7.5 * y + 2.1 * Math.sin(5 * x) + 1.2 * z);
      luz = Math.abs(onda) < 0.26 ? 1 : 0.2;
      if (luz < 1 && Math.random() < 0.72) continue;
    } else if (jeito === 'risco') {
      if (Math.sin(34 * y + 5 * x * x) < 0.2) continue;
    }
    pos.push(x, y + 0.08, z);
    c.set(x < -0.42 ? OURO : y < -0.36 || x > 0.72 ? VERDE : AZUL);
    luz *= 0.55 + 0.45 * Math.max(0, h);
    cor.push(c.r * luz, c.g * luz, c.b * luz);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(cor, 3));
  return g;
}

/** Um raio: fita de luz quebrada, branca no meio e colorida na borda, que se refaz várias vezes por segundo. */
const GOMOS = 16;
const FAIXA = [-1, -0.2, 0, 0.2, 1];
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
      const forca = Math.abs(f) === 1 ? 0 : j === 2 ? 1 : 0.5;
      cores.push(c.r * forca, c.g * forca, c.b * forca);
      if (i < GOMOS && j < 4) {
        const a = i * 5 + j;
        faces.push(a, a + 1, a + 5, a + 1, a + 6, a + 5);
      }
    });
  }
  g.setAttribute('position', pos);
  g.setAttribute('color', new Float32BufferAttribute(cores, 3));
  g.setIndex(faces);
  const malha = new Mesh(g, new MeshBasicMaterial({ vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, opacity: 0 }));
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
  const cerebro = new Group();
  const massa = new Points(pontosDoCerebro(leve ? 3600 : 5400), new PointsMaterial({ map: luz, size: 0.085, vertexColors: true, ...soma }));
  const halo = new Sprite(new SpriteMaterial({ map: luz, color: 0x3f7dff, opacity: 0.6, ...soma }));
  halo.scale.setScalar(5.2);
  cerebro.add(massa);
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
    const c = new Color();
    const liga = (a, b, tinta, fa, fb) => {
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      c.set(tinta);
      cor.push(c.r * fa, c.g * fa, c.b * fa, c.r * fb, c.g * fb, c.b * fb);
    };
    const raios = Array.from({ length: 12 }, (_, i) => Math.PI - (i * Math.PI) / 6);
    const forca = (r) => Math.max(0, 1 - Math.max(0, r - 1) * 1.25);
    raios.forEach((ang) => {
      for (let r = 0.42; r < 1.75; r += 0.08) liga(noFio(ang, r), noFio(ang, r + 0.08), 0x86abff, 0.75 * forca(r), 0.75 * forca(r + 0.08));
    });
    [0.5, 0.62, 0.75, 0.88, 1.02, 1.18, 1.36].forEach((r) => {
      raios.forEach((ang) => {
        // cada pedaço do anel cai um pouco para o centro, como fio de teia
        for (let i = 0; i < 6; i += 1) {
          const ponto = (f) => noFio(ang - (f * Math.PI) / 6, r * (1 - 0.3 * f * (1 - f)));
          liga(ponto(i / 6), ponto((i + 1) / 6), 0x6f97f5, 0.6 * forca(r), 0.6 * forca(r));
        }
      });
    });
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new Float32BufferAttribute(cor, 3));
    teia.add(new LineSegments(g, new LineBasicMaterial({ vertexColors: true, ...soma })));

    // do cérebro a cada serviço, um nervo mais grosso; entre os serviços, a ligação que a aranha deixa acesa
    ANGULOS.forEach((ang, k) => {
      const nervo = new CatmullRomCurve3([0.34, 0.55, 0.78, 1].map((r) => noFio(ang, r)));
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

  /* ---------- a aranha ---------- */
  const marinho = new MeshStandardMaterial({ color: 0x1b3a9c, metalness: 0.35, roughness: 0.3 });
  const dourado = new MeshStandardMaterial({ color: 0xeec668, metalness: 0.4, roughness: 0.28, emissive: 0x5a3c08 });
  const aceso = new MeshBasicMaterial({ color: VERDE });
  const esfera = new SphereGeometry(1, 28, 20);
  const aranha = new Group();
  const peca = (mat, [x, y, z], [sx, sy, sz], geo = esfera) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    aranha.add(m);
    return m;
  };
  const abdome = peca(marinho, [0, -0.5, 0.06], [0.36, 0.47, 0.3]);
  peca(marinho, [0, 0.06, 0], [0.23, 0.28, 0.18]);
  peca(dourado, [0, 0.36, 0.02], [0.16, 0.15, 0.13]);
  [[-0.07, 0.45, 0.1, 0.042], [0.07, 0.45, 0.1, 0.042], [-0.13, 0.4, 0.08, 0.026], [0.13, 0.4, 0.08, 0.026]].forEach(([x, y, z, r]) => peca(aceso, [x, y, z], [r, r, r]));
  const anel = new TorusGeometry(1, 0.045, 8, 48);
  peca(dourado, [0, -0.13, 0.02], [0.17, 0.15, 0.4], anel).rotation.x = Math.PI / 2;
  // a asa da marca nas costas
  const marca = new Mesh(new PlaneGeometry(0.4, 0.5), new MeshBasicMaterial({ map: new TextureLoader().load(logo), transparent: true, depthWrite: false }));
  marca.position.set(0, -0.5, 0.385);
  aranha.add(marca);
  const lanterna = new PointLight(0xffe0a0, 5, 4);
  lanterna.position.set(0, 0.5, 0.9);
  aranha.add(lanterna);
  const sombra = new Sprite(new SpriteMaterial({ map: luz, color: VERDE, opacity: 0.3, ...soma }));
  sombra.scale.setScalar(2.4);
  mundo.add(aranha, sombra);

  const COXA = 0.62;
  const CANELA = 0.92;
  const gCoxa = new CylinderGeometry(0.036, 0.05, 1, 8);
  const gCanela = new CylinderGeometry(0.01, 0.034, 1, 8);
  const pernas = [];
  [-1, 1].forEach((lado) => [28, 66, 112, 152].forEach((g, i) => {
    const a = (g * Math.PI) / 180;
    const alcance = [1.22, 1.06, 1.06, 1.3][i];
    const coxa = new Mesh(gCoxa, marinho);
    const canela = new Mesh(gCanela, dourado);
    const joelho = new Mesh(esfera, dourado);
    joelho.scale.setScalar(0.058);
    mundo.add(coxa, canela, joelho);
    pernas.push({
      coxa, canela, joelho,
      quadril: new Vector3(lado * 0.16, 0.24 - i * 0.13, 0),
      pouso: [lado * Math.sin(a) * alcance, Math.cos(a) * alcance],
      turma: (i + (lado > 0 ? 1 : 0)) % 2,
      pe: new Vector3(), de: new Vector3(), para: new Vector3(), passo: 1,
    });
  }));

  /* ---------- os raios que ela solta ---------- */
  const raiosPorCor = [AZUL, OURO, VERDE].map((c) => [criaRaio(c, 0.2), criaRaio(c, 0.17), criaRaio(c, 0.09)]);
  raiosPorCor.flat().forEach((r) => mundo.add(r.malha));
  const qualCor = (k) => [AZUL, OURO, VERDE].indexOf(CORES[k]);
  let saiu = 0; // de que serviço ela está saindo
  let disparo = 1;
  let faisca = { k: 0, t: 0, cor: 0 };
  function soltaRaios(dt) {
    raiosPorCor.flat().forEach((r) => r.apaga());
    if (reduceMotion) return;
    const boca = v1.copy(aranha.position).add(v2.set(Math.cos(rumo) * 0.5 * tamanho, Math.sin(rumo) * 0.5 * tamanho, 0)).clone();
    const cauda = v1.copy(aranha.position).add(v2.set(-Math.cos(rumo) * 0.8 * tamanho, -Math.sin(rumo) * 0.8 * tamanho, 0)).clone();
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
    if (faisca.t < -0.12) faisca = { k: Math.floor(Math.random() * 7), t: 0.16 + Math.random() * 0.2, cor: Math.floor(Math.random() * 3) };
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

    const alto = (0.42 + Math.sin(t * (parada ? 2.2 : 11)) * (parada ? 0.025 : 0.035)) * tamanho;
    aranha.position.set(centro.x, centro.y, centro.z + alto);
    aranha.rotation.z = rumo - Math.PI / 2;
    aranha.scale.setScalar(tamanho);
    abdome.rotation.z = Math.sin(t * 3) * 0.04;
    sombra.position.set(centro.x, centro.y, centro.z);
    aranha.updateMatrixWorld(true);

    const ocupada = [0, 1].map((g) => pernas.some((p) => p.turma === g && p.passo < 1));
    pernas.forEach((p) => {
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
      // dois ossos: acha o joelho entre o quadril e o pé
      const quadril = v1.copy(p.quadril).applyAxisAngle(CIMA, rumo - Math.PI / 2).multiplyScalar(tamanho).add(aranha.position);
      const a = COXA * tamanho;
      const b = CANELA * tamanho;
      const reta = v2.subVectors(p.pe, quadril);
      const d = Math.min(reta.length(), (a + b) * 0.995);
      reta.normalize();
      const x = (a * a - b * b + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, a * a - x * x));
      const sobe = v3.copy(CIMA).addScaledVector(reta, -reta.z).normalize();
      const joelho = p.joelho.position.copy(quadril).addScaledVector(reta, x).addScaledVector(sobe, h).clone();
      p.joelho.scale.setScalar(0.058 * tamanho);
      estica(p.coxa, quadril, joelho);
      estica(p.canela, joelho, p.pe);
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
    // o balão fica num vão livre: ao lado do serviço no computador, em cima do cérebro no celular
    const k = ((Math.round(alvo) % 6) + 6) % 6;
    const meio = balao.offsetWidth / 2 + 10;
    let [x, y] = naTela(noFio(ANGULOS[k], 1));
    const alto = balao.offsetHeight / 2;
    if (W < 620) {
      x = W / 2;
      y = H / 2;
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
    mouse.rx += (mouse.x - mouse.rx) * Math.min(1, dt * 3);
    mouse.ry += (mouse.y - mouse.ry) * Math.min(1, dt * 3);
    mundo.rotation.y = Math.sin(t * 0.35) * 0.14 + mouse.rx * 0.3;
    mundo.rotation.x = -0.36 + Math.sin(t * 0.27) * 0.05 + mouse.ry * 0.18;
    mundo.updateMatrixWorld(true);
    cerebro.rotation.y = Math.sin(t * 0.5) * 0.32;
    cerebro.rotation.x = 0.3; // de frente para quem olha, apesar da teia inclinada
    cerebro.scale.setScalar((W < H ? 0.82 : 1.05) * (1 + Math.sin(t * 2.2) * 0.025));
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
    tamanho = emPe ? 0.5 : 0.56;
    camera.aspect = W / H;
    // afasta a câmera até caberem os seis serviços com as plaquinhas
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.z = Math.max((ry + 0.85) / meia, (rx + (emPe ? 0.62 : 0.9)) / (meia * camera.aspect)) + 0.4;
    camera.updateProjectionMatrix();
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
