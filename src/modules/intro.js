/**
 * Tela de carregamento: um começo monta a asa da Dalas e o final abre o site.
 *
 * Começo (três para escolher, ?abertura=1, 2 ou 3 no endereço):
 *   1. as cinco penas chegam voando e batem no lugar, uma por serviço;
 *   2. um traço de luz desenha a asa, soltando faíscas, e o metal preenche;
 *   3. os serviços acendem enormes, letra por letra, e um estouro de luz vira a asa.
 * Final (o mesmo nos três): a asa vira metal, aparece DALAS, ela bate uma vez, o vídeo do
 * início surge dentro dela e a câmera atravessa a pena até ele tomar a tela.
 *
 * Um toque, clique ou tecla adianta tudo. Aparece na primeira página da visita e quando a
 * pessoa recarrega; quem pediu menos movimento no aparelho entra direto no site.
 */

const PADRAO = 1;
const DURA = [0, 1.75, 1.85, 2.35]; // segundos de cada começo
const LIMITE = 3.4; // se a internet estiver lenta, a asa não espera mais do que isto
const NOME = 0.55; // DALAS na tela antes da batida
const BATE = 0.62;
const VOO = 1.05; // a travessia
const CHEGA = [0, 0.29, 0.56, 0.83, 1.1]; // começo 1: quando cada pena sai voando
const VOA = 0.44; // e quanto dura o voo dela

/* vãos entre as penas, medidos na logo (1032 x 1280), de cima para baixo e levados até a raiz */
const VAOS = [
  [0, 250, 60, 330, 170, 450, 330, 550, 520, 615, 700, 690, 830, 790, 920, 900, 970, 1000, 1010, 1100],
  [100, 630, 170, 655, 300, 730, 400, 765, 520, 790, 640, 820, 750, 867, 850, 960, 930, 1080, 985, 1250],
  [250, 880, 340, 900, 430, 930, 560, 945, 640, 948, 730, 968, 830, 1030, 920, 1120, 975, 1250],
  [440, 1030, 500, 1040, 600, 1038, 690, 1034, 800, 1060, 900, 1120, 965, 1250],
];
const alturaDoVao = (v, x) => {
  if (x <= v[0]) return v[1];
  for (let i = 2; i < v.length; i += 2) {
    if (x <= v[i]) return v[i - 1] + ((v[i + 1] - v[i - 1]) * (x - v[i - 2])) / (v[i] - v[i - 2]);
  }
  return v[v.length - 1];
};
const RAIZ = [0.37, -0.47]; // onde as penas se encontram; a unidade é a altura da asa
/** Pena de cada ponto (0 é a de cima) e o quanto ele está longe da raiz (0 a 1). */
const penaDe = (x, y) => VAOS.filter((v) => y > alturaDoVao(v, x)).length;
const longeDe = (x, y) => Math.min(1, Math.hypot((x - 516) / 1280 - RAIZ[0], (640 - y) / 1280 - RAIZ[1]) / 1.25);

const COMUM = `
precision highp float;
uniform vec2 uTela, uCentro, uFoco;
uniform float uAltura, uBate, uZoom, uVai;
const vec2 RAIZ = vec2(${RAIZ});
/* a asa dobra a partir da raiz: a ponta vai mais longe que o meio */
vec3 dobra(vec2 q) {
  vec2 u = normalize(vec2(-0.8, 0.62)), v = vec2(u.y, -u.x), r = q - RAIZ;
  float a = dot(r, u), b = dot(r, v), g = uBate * (0.35 + 0.75 * max(a, 0.0));
  return vec3(RAIZ + u * a * cos(g) + v * b, a * sin(g));
}
vec4 projeta(vec3 p) {
  vec2 foco = uCentro + uFoco * uAltura;
  vec2 c = mix(foco, vec2(0.0), uVai) + (p.xy - uFoco) * uAltura * uZoom;
  float w = 1.0 - p.z * 0.42;
  return vec4((c - uCentro * (1.0 - uVai)) * 2.0 / uTela + uCentro * (1.0 - uVai) * 2.0 / uTela * w, 0.0, w);
}`;

const FUNDO_V = `attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }`;
const FUNDO_F = `
precision highp float;
uniform vec2 uTela, uCentro; uniform float uDpr, uAltura, uLuz, uT, uFachos, uClarao; uniform vec3 uOnda;
void main() {
  vec2 p = gl_FragCoord.xy / uDpr - uTela * 0.5;
  vec2 q = (p - uCentro) / uAltura;
  float d = length(q);
  vec3 c = mix(vec3(0.040, 0.078, 0.205), vec3(0.016, 0.034, 0.098), smoothstep(0.0, 1.8, d));
  c += vec3(0.08, 0.17, 0.46) * exp(-d * d * 1.9) * (0.10 + 0.30 * uLuz);
  c += vec3(0.84, 0.62, 0.28) * exp(-d * d * 3.6) * 0.17 * uLuz;
  /* fachos de luz girando atrás */
  float g = atan(q.y, q.x);
  float fa = pow(max(0.0, sin(g * 3.0 + uT * 1.3)), 14.0), fo = pow(max(0.0, sin(g * 4.0 - uT * 1.7 + 2.0)), 18.0);
  c += (vec3(0.20, 0.42, 1.0) * fa + vec3(0.95, 0.70, 0.30) * fo) * 0.22 * uFachos * smoothstep(0.1, 0.6, d) * exp(-d * 0.7);
  /* onda de choque quando uma pena bate */
  float r = length(q - uOnda.xy) - uOnda.z * 3.2;
  c += vec3(1.0, 0.80, 0.42) * exp(-r * r * 900.0) * exp(-uOnda.z * 7.0) * step(0.0, uOnda.z) * 0.85;
  c += vec3(1.0, 0.88, 0.62) * uClarao * exp(-d * d * 1.2);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  gl_FragColor = vec4(c, 1.0);
}`;

/* cada pena pode ser desenhada sozinha, girada e fora do lugar (uPena >= 0) */
const ASA_V = `${COMUM}
attribute vec2 a; varying vec2 vUv; varying float vD;
uniform vec4 uVoo; uniform vec2 uPivo; uniform float uPerto;
void main() {
  vUv = vec2(a.x, 1.0 - a.y);
  vec2 q = vec2((a.x - 0.5) * 0.80625, a.y - 0.5);
  vD = length(q - RAIZ);
  vec2 r = (q - uPivo) * uVoo.w;
  float c = cos(uVoo.z), s = sin(uVoo.z);
  vec3 p = dobra(uPivo + mat2(c, s, -s, c) * r + uVoo.xy);
  p.z += uPerto;
  gl_Position = projeta(p);
}`;
/* uModo: 0 abre o buraco por onde se vê o site, 1 o metal da asa, 2 o contorno aceso, 3 o traço de luz */
const ASA_F = `
precision highp float;
uniform sampler2D uImg, uOrdem;
uniform float uModo, uEnche, uJanela, uBrilho, uContorno, uPena, uAlfa, uRisco, uTraco;
uniform vec2 uPasso;
varying vec2 vUv; varying float vD;
void main() {
  vec4 mapa = texture2D(uOrdem, vUv);
  float pena = floor(mapa.g * 5.0 + 0.5);
  if (uPena > -0.5 && abs(pena - uPena) > 0.5) discard;
  vec4 t = texture2D(uImg, vUv);
  float longe = mapa.b;
  float aberto = smoothstep(0.0, 0.35, uJanela * 1.6 - vD);
  if (uModo < 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.4, 0.6, mapa.a) * aberto); return; }
  vec3 ouro = vec3(1.0, 0.80, 0.42);
  float f = uEnche * 1.2 - longe;
  float feito = smoothstep(0.0, 0.1, f);
  if (uModo < 1.5) {
    float k = feito * (1.0 - aberto) * uAlfa;
    vec3 c = t.rgb * 1.08;
    float faixa = (vUv.x + vUv.y) * 0.5;
    c += t.a * ouro * exp(-pow((faixa - uBrilho) * 9.0, 2.0)) * 0.85;
    c += t.a * ouro * exp(-pow((f - 0.08) * 12.0, 2.0)) * 1.1 * step(uEnche, 0.999);
    gl_FragColor = vec4(c, t.a) * k;
    return;
  }
  if (uModo < 2.5) {
    float borda = 4.0 * mapa.a * (1.0 - mapa.a);
    float frente = exp(-pow((uJanela * 1.6 - vD - 0.16) * 6.0, 2.0)) * t.a * step(0.001, uJanela);
    gl_FragColor = vec4(ouro * (borda * uContorno * feito * uAlfa + frente * 0.8 * uContorno), 0.0);
    return;
  }
  /* o contorno de cada pena, aceso da raiz até a ponta */
  float linha = 0.0, halo = 0.0;
  for (int i = 0; i < 2; i++) {
    vec2 p = uPasso * (i == 0 ? 1.0 : 3.6);
    float dif = abs(texture2D(uOrdem, vUv + vec2(p.x, 0.0)).a - texture2D(uOrdem, vUv - vec2(p.x, 0.0)).a)
              + abs(texture2D(uOrdem, vUv + vec2(0.0, p.y)).a - texture2D(uOrdem, vUv - vec2(0.0, p.y)).a);
    if (i == 0) linha = min(1.0, dif); else halo = min(1.0, dif);
  }
  float frente = uRisco * 1.3 - pena * 0.05 - longe;
  float aceso = smoothstep(-0.01, 0.02, frente);
  float ponta = exp(-pow(frente * 16.0, 2.0));
  vec3 cor = mix(vec3(0.50, 0.70, 1.0), ouro, smoothstep(0.0, 0.22, frente));
  vec3 luz = cor * (linha * 1.3 + halo * 0.32) * aceso + vec3(1.0, 0.95, 0.82) * (linha * 2.2 + halo * 0.9) * ponta;
  gl_FragColor = vec4(luz * uTraco, 0.0);
}`;

/* os pontos: faíscas da batida (1), do traço (2), o estouro (3) e o sopro da asa no final */
const PONTO_V = `${COMUM}
attribute vec3 aAlvo; attribute vec4 aSorte; attribute vec3 aCor; attribute float aPena;
uniform float uT, uDpr, uEstilo, uVento, uAbre, uRisco, uEstouro; uniform float uBate1[5]; uniform vec3 uMouse;
varying vec4 vCor;
void main() {
  vec3 q = dobra(aAlvo.xy);
  float a = 0.0, grosso = 1.3 + 1.5 * aSorte.z;
  vec3 ouro = mix(vec3(1.0, 0.78, 0.38), vec3(0.45, 0.66, 1.0), step(0.8, aSorte.y));
  float giro = aSorte.y * 6.2832;
  vec2 sai = vec2(cos(giro), sin(giro));
  if (uEstilo < 1.5) {
    float idade = uAbre - uBate1[int(aPena + 0.5)];
    if (idade > 0.0 && idade < 0.55) {
      float vai = 1.0 - exp(-idade * 7.0);
      q.xy += sai * vai * (0.08 + 0.55 * aSorte.x * aSorte.x) - vec2(0.0, idade * idade * 0.7);
      a = (1.0 - idade / 0.55) * step(0.45, aSorte.w);
      grosso *= 1.5;
    }
  } else if (uEstilo < 2.5) {
    float idade = uRisco * 1.3 - aAlvo.z;
    if (idade > 0.0 && idade < 0.34) {
      q.xy += sai * idade * (0.35 + 0.9 * aSorte.x) - vec2(0.0, idade * idade * 2.4);
      a = (1.0 - idade / 0.34) * step(0.35, aSorte.w);
      grosso *= 1.4;
    }
  } else if (uEstouro > 0.0 && uEstouro < 1.0) {
    float fora = clamp(uEstouro / 0.34, 0.0, 1.0), volta = clamp((uEstouro - 0.3 - aSorte.x * 0.16) / 0.52, 0.0, 1.0);
    vec3 longe = vec3(sai * (0.2 + 1.5 * aSorte.x) * (1.0 - pow(1.0 - fora, 3.0)), (aSorte.z - 0.5) * 1.4);
    float v = volta * volta * (3.0 - 2.0 * volta);
    q = mix(longe, q, v);
    q.xy += vec2(-sai.y, sai.x) * v * (1.0 - v) * 0.6;
    a = 1.0 - smoothstep(0.88, 1.0, uEstouro);
    ouro = mix(ouro, aCor, v);
    grosso *= 1.4 + 1.6 * aSorte.w * (1.0 - v);
  }
  /* a batida da asa sopra pontos para cima de quem olha */
  float sopra = uVento * step(0.45, aSorte.w);
  if (sopra > 0.0) {
    vec2 fora = normalize(aAlvo.xy - RAIZ + (aSorte.xy - 0.5) * 1.1);
    q = dobra(aAlvo.xy) + vec3(fora * (0.3 + 1.5 * aSorte.x), 0.5 + 1.5 * aSorte.z) * sopra * (0.35 + sopra * 0.65);
    a = smoothstep(0.0, 0.1, sopra) * (1.0 - smoothstep(0.55, 1.0, uVento));
    grosso *= 1.0 + sopra * 1.6;
  }
  q.z = min(q.z, 2.1);
  vec4 pos = projeta(q);
  vec2 px = pos.xy / pos.w * uTela * 0.5, m = px - uMouse.xy;
  px += normalize(m + 0.001) * exp(-dot(m, m) / 5200.0) * uMouse.z * 46.0;
  pos.xy = px / (uTela * 0.5) * pos.w;
  gl_Position = pos;
  gl_PointSize = clamp(uDpr * grosso / pos.w, 1.0, 26.0 * uDpr);
  vCor = vec4(ouro, a * (0.75 + 0.25 * sin(uT * 7.0 + aSorte.y * 40.0)));
}`;
const PONTO_F = `
precision mediump float; varying vec4 vCor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = vCor.a * (smoothstep(1.0, 0.0, d) * 0.55 + smoothstep(0.5, 0.1, d) * 0.6);
  gl_FragColor = vec4(vCor.rgb * a, 0.0);
}`;

const prende = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => x * x * (3 - 2 * x);

function programa(gl, v, f) {
  const p = gl.createProgram();
  for (const [tipo, fonte] of [
    [gl.VERTEX_SHADER, v],
    [gl.FRAGMENT_SHADER, f],
  ]) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  const u = {};
  for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) {
    const { name } = gl.getActiveUniform(p, i);
    u[name] = gl.getUniformLocation(p, name);
  }
  return { p, u };
}

function malha(gl, dados, prog, campos, passo) {
  const b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dados), gl.STATIC_DRAW);
  return {
    total: dados.length / passo,
    usa() {
      gl.useProgram(prog.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      let pula = 0;
      for (const [nome, n] of campos) {
        const a = gl.getAttribLocation(prog.p, nome);
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, n, gl.FLOAT, false, passo * 4, pula * 4);
        pula += n;
      }
    },
  };
}

function monta(gl, img, quantos, estilo) {
  // a logo em tamanho pequeno: dela saem a cor e o lugar de cada ponto
  const W = 258;
  const H = 320;
  const t = document.createElement('canvas');
  t.width = W;
  t.height = H;
  const x2 = t.getContext('2d', { willReadFrequently: true });
  x2.drawImage(img, 0, 0, W, H);
  const px = x2.getImageData(0, 0, W, H).data;
  const alfa = (x, y) => px[(Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))) * 4 + 3];
  const mapa = new Uint8Array(W * H * 4); // pena, distância da raiz e o recorte alisado
  const dentro = [];
  const beira = [];
  const meio = Array.from({ length: 5 }, () => [0, 0, 0]);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const pena = penaDe((x + 0.5) * 4, (y + 0.5) * 4);
      let soma = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) soma += alfa(x + dx, y + dy);
      mapa.set([0, pena * 51, longeDe((x + 0.5) * 4, (y + 0.5) * 4) * 255, soma / 9], i * 4);
      if (alfa(x, y) <= 200) continue;
      dentro.push(i);
      meio[pena][0] += (x - W / 2) / H;
      meio[pena][1] += (H / 2 - y) / H;
      meio[pena][2]++;
      if (alfa(x - 1, y) < 100 || alfa(x + 1, y) < 100 || alfa(x, y - 1) < 100 || alfa(x, y + 1) < 100) beira.push(i);
    }
  }
  const pivos = meio.map(([x, y, n]) => [x / (n || 1), y / (n || 1)]);
  const lista = estilo === 2 ? beira : dentro;
  const pontos = [];
  for (let n = 0; n < quantos; n++) {
    const i = lista[(Math.random() * lista.length) | 0];
    const x = (i % W) + Math.random();
    const y = ((i / W) | 0) + Math.random();
    const cor = [0, 1, 2].map((c) => Math.min(1, (px[i * 4 + c] / 255) * 1.35 + [0.3, 0.24, 0.1][c]));
    const pena = mapa[i * 4 + 1] / 51;
    pontos.push((x - W / 2) / H, (H / 2 - y) / H, mapa[i * 4 + 2] / 255 + pena * 0.05);
    pontos.push(Math.random(), Math.random(), Math.random(), Math.random(), ...cor, pena);
  }
  const grade = [];
  const L = 26;
  for (let y = 0; y < L; y++) {
    for (let x = 0; x < L; x++) {
      const [a, b, c, d] = [x / L, y / L, (x + 1) / L, (y + 1) / L];
      grade.push(a, b, c, b, a, d, a, d, c, b, c, d);
    }
  }
  const textura = (unidade, envia) => {
    gl.activeTexture(gl.TEXTURE0 + unidade);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    envia();
  };
  textura(1, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, mapa));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  textura(0, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img));

  const fundo = programa(gl, FUNDO_V, FUNDO_F);
  const asa = programa(gl, ASA_V, ASA_F);
  const ponto = programa(gl, PONTO_V, PONTO_F);
  const mFundo = malha(gl, [-1, -1, 3, -1, -1, 3], fundo, [['a', 2]], 2);
  const mAsa = malha(gl, grade, asa, [['a', 2]], 2);
  const mPonto = malha(gl, pontos, ponto, [['aAlvo', 3], ['aSorte', 4], ['aCor', 3], ['aPena', 1]], 11);

  const parado = { uVoo: [0, 0, 0, 1], uPivo: [0, 0], uPerto: 0, uPena: -1, uAlfa: 1 };
  const desenha = (v) => {
    const manda = ({ u }, extra) => {
      for (const k in u) {
        const valor = extra && k in extra ? extra[k] : v[k];
        if (k === 'uImg') gl.uniform1i(u[k], 0);
        else if (k === 'uOrdem') gl.uniform1i(u[k], 1);
        else if (k === 'uBate1[0]') gl.uniform1fv(u[k], v.uBate1);
        else if (Array.isArray(valor)) gl[`uniform${valor.length}f`](u[k], ...valor);
        else if (valor !== undefined) gl.uniform1f(u[k], valor);
      }
    };
    const pinta = (modo, mistura, peca) => {
      manda(asa, { ...parado, ...peca, uModo: modo });
      gl.blendFunc(...mistura);
      gl.drawArrays(gl.TRIANGLES, 0, mAsa.total);
    };
    const normal = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA];
    const soma = [gl.ONE, gl.ONE];
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    mFundo.usa();
    manda(fundo);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);

    mAsa.usa();
    if (v.uJanela > 0) pinta(0, [gl.ZERO, gl.ONE_MINUS_SRC_ALPHA]);
    if (v.pecas) {
      // começo 1: uma pena de cada vez, com o rastro atrás dela
      for (const peca of v.pecas) {
        pinta(1, normal, peca);
        pinta(2, soma, peca);
      }
    } else {
      pinta(1, normal);
      pinta(2, soma);
    }
    if (v.uTraco > 0) pinta(3, soma);

    mPonto.usa();
    manda(ponto);
    gl.blendFunc(...soma);
    gl.drawArrays(gl.POINTS, 0, mPonto.total);
  };
  desenha.pivos = pivos;
  return desenha;
}

/** Termina (resolve) quando a asa abre: é a hora de o vídeo do início começar do zero. */
export function runIntro({ reduceMotion, lowPower }) {
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  const pronto = () => {
    root.classList.add('is-ready');
    try {
      sessionStorage.setItem('dalas-intro', '1');
    } catch (error) {
      /* sem storage: a abertura volta na próxima visita */
    }
  };
  if (!intro || root.classList.contains('no-intro') || reduceMotion) {
    intro?.remove();
    pronto();
    return Promise.resolve();
  }

  const tela = intro.querySelector('canvas');
  const img = intro.querySelector('img');
  const texto = intro.querySelector('.intro__texto');
  const ramos = [...intro.querySelectorAll('.intro__ramos span')];
  const pedido = Number(new URLSearchParams(location.search).get('abertura'));
  const estilo = [1, 2, 3].includes(pedido) ? pedido : PADRAO;
  const dura = DURA[estilo];
  intro.classList.add('is-vivo', `intro--${estilo}`);
  if (estilo === 3) {
    // uma letra de cada vez, como letreiro
    ramos.forEach((r) => {
      r.replaceChildren(
        ...[...r.textContent].map((letra, i) => {
          const el = document.createElement('i');
          el.textContent = letra;
          el.style.setProperty('--i', i);
          return el;
        }),
      );
    });
  }
  document.body.style.overflow = 'hidden';

  return new Promise((resolve) => {
    let acabou = false;
    let gl = null;
    const ouvintes = new AbortController();
    const fim = () => {
      if (acabou) return;
      acabou = true;
      ouvintes.abort();
      intro.remove();
      document.body.style.overflow = '';
      pronto();
      resolve();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    };
    /* aparelho sem placa de vídeo: a logo parada e uma passagem curta */
    const simples = () => {
      intro.classList.add('is-simples');
      setTimeout(() => {
        pronto();
        resolve();
        intro.animate({ opacity: [1, 0] }, { duration: 600, fill: 'forwards' }).onfinish = fim;
      }, 1300);
    };

    const comeca = () => {
      let desenha;
      try {
        gl = tela.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
        desenha = monta(gl, img, lowPower ? 4500 : 9000, estilo);
      } catch (error) {
        return simples();
      }

      const v = { uMouse: [0, 0, 0], uFoco: [0.261, -0.039], uBate1: [9, 9, 9, 9, 9], uRisco: 0, uEstouro: 0, uOnda: [0, 0, -1], uClarao: 0 };
      let zoomFinal = 30;
      const mede = () => {
        const w = innerWidth;
        const h = innerHeight;
        v.uDpr = Math.min(devicePixelRatio || 1, lowPower ? 1.5 : 2);
        tela.width = Math.round(w * v.uDpr);
        tela.height = Math.round(h * v.uDpr);
        v.uTela = [w, h];
        v.uAltura = Math.min(h * 0.5, w * 0.92);
        v.uCentro = [0, h * 0.09];
        v.uPasso = [1.4 / (v.uAltura * 0.806), 1.4 / v.uAltura];
        zoomFinal = (Math.hypot(w, h) * 1.3) / (v.uAltura * 0.14);
        texto.style.top = `${h * 0.41 + v.uAltura * 0.5 + h * 0.035}px`;
      };
      mede();
      addEventListener('resize', mede, { signal: ouvintes.signal });

      // o que falta chegar: as letras e o começo do vídeo
      let faltam = 2;
      const chegou = () => faltam--;
      document.fonts.ready.then(chegou);
      const video = document.getElementById('hero-video');
      if (!video || video.readyState > 2) chegou();
      else video.addEventListener('canplay', chegou, { once: true, signal: ouvintes.signal });

      let pressa = false;
      const adianta = (e) => {
        if (e.key !== 'Tab') pressa = true;
      };
      addEventListener('pointerdown', adianta, { signal: ouvintes.signal });
      addEventListener('keydown', adianta, { signal: ouvintes.signal });
      let forca = 0;
      addEventListener(
        'pointermove',
        (e) => {
          v.uMouse[0] = e.clientX - innerWidth / 2;
          v.uMouse[1] = innerHeight / 2 - e.clientY;
          forca = 1;
        },
        { signal: ouvintes.signal },
      );

      let t = 0; // tempo total
      let abre = 0; // tempo do começo
      let cena = 0; // tempo desde que a asa ficou completa
      let ramo = -1;
      let ultimo = performance.now();
      let abriu = false;
      let leu = false;
      const centro = () => innerHeight * 0.09;

      const mostraRamo = (qual) => {
        if (qual === ramo) return;
        ramos[ramo]?.classList.remove('is-on');
        ramos[ramo]?.classList.add('is-out');
        ramos[qual]?.classList.add('is-on');
        ramo = qual;
      };

      /* o que cada começo desenha no instante `abre` */
      const comecos = {
        // as penas chegam voando e batem no lugar
        1() {
          const largo = innerWidth / v.uAltura;
          const alto = innerHeight / v.uAltura;
          const de = [
            [largo * 0.5, alto * 0.34, 1.7],
            [-largo * 0.5, -alto * 0.34, -1.5],
            [-largo * 0.45, alto * 0.42, 2.1],
            [largo * 0.48, -alto * 0.3, -1.9],
            [-largo * 0.15, -alto * 0.55, 2.4],
          ];
          const agora = abre + cena; // continua contando depois que a asa fecha
          const bate = []; // quando cada pena (0 é a de cima) bate no lugar
          const pecas = [];
          let onda = [0, 0, -1];
          let tremor = 9;
          let qual = -1;
          CHEGA.forEach((sai, ordem) => {
            const pena = ordem;
            const [dx, dy, giro] = de[pena];
            const pivo = desenha.pivos[pena];
            const chegou = sai + VOA;
            bate[pena] = chegou;
            if (abre < sai) return;
            const passo = (atraso) => {
              const p = prende((abre - sai - atraso) / VOA);
              const falta = 1 - p ** 1.7;
              return { uPena: pena, uPivo: pivo, uVoo: [dx * falta, dy * falta, giro * falta, 1 + 1.9 * falta], uPerto: 0.7 * falta };
            };
            if (abre < chegou + 0.08) {
              pecas.push({ ...passo(0.09), uAlfa: 0.16 }, { ...passo(0.045), uAlfa: 0.34 });
            }
            pecas.push({ ...passo(0), uAlfa: 1 });
            const idade = agora - chegou;
            if (idade >= 0) {
              onda = [pivo[0], pivo[1], idade];
              tremor = idade;
              qual = ordem;
            }
          });
          mostraRamo(qual);
          const t2 = 11 * Math.exp(-tremor * 13);
          v.uCentro = [Math.sin(tremor * 62) * t2, centro() + Math.cos(tremor * 47) * t2];
          return { pecas, uBate1: bate, uOnda: onda, uClarao: 0.34 * Math.exp(-tremor * 11), uEnche: 2, uLuz: (qual + 1) / 5 };
        },
        // o traço de luz desenha e depois o metal preenche
        2() {
          const risco = prende(0.06 + abre / 1.36);
          const enche = prende((abre - 1.15) / 0.55);
          return {
            uRisco: risco,
            uZoom: 1 + 0.75 * (1 - suave(prende(abre / 1.55))),
            uEnche: enche,
            uTraco: 1 - prende((abre - 1.55) / 0.45),
            uFachos: 0.35 + 0.65 * risco,
            uClarao: 0.22 * Math.max(0, 1 - Math.abs(abre - 1.45) * 4),
            uLuz: 0.2 + 0.8 * enche,
          };
        },
        // os serviços enormes e o estouro que vira a asa
        3() {
          mostraRamo(abre < 1.5 ? Math.floor(abre / 0.3) : 5);
          const estouro = prende((abre - 1.46) / 0.9);
          const batida = abre < 1.5 ? abre % 0.3 : abre - 1.5;
          return {
            uEstouro: estouro,
            uEnche: prende((abre - 1.94) / 0.38),
            uFachos: 1,
            uClarao: (abre < 1.46 ? 0.1 : 0.55) * Math.exp(-batida * 10),
            uLuz: estouro,
          };
        },
      };

      const quadro = (agora) => {
        if (acabou) return;
        // se o aparelho engasgar, a cena espera em vez de pular
        const dt = Math.min(0.05, (agora - ultimo) / 1000);
        ultimo = agora;
        t += dt;
        // o fim do começo espera o vídeo e as letras do site
        const pode = faltam <= 0 || t > LIMITE || pressa ? dura : dura - 0.15;
        if (cena === 0) abre = Math.min(pode, abre + dt * (pressa ? 3.5 : 1));
        if (abre >= dura) cena += dt * (pressa && cena < NOME ? 3 : 1);
        const formada = cena > 0;
        if (formada && !texto.classList.contains('is-nome')) texto.classList.add('is-nome');

        const b = (cena - NOME) / BATE; // 0 a 1 na batida
        const voo = prende((cena - NOME - BATE * 0.62) / VOO);
        // recolhe, bate com força e volta
        let bate = 0;
        if (b > 0 && b < 0.36) bate = 0.75 * suave(b / 0.36);
        else if (b >= 0.36 && b < 0.62) bate = 0.75 - 1.5 * suave((b - 0.36) / 0.26);
        else if (b >= 0.62) bate = -0.75 * (1 - suave(prende((b - 0.62) / 0.5)));
        const e = voo ** 1.7;

        v.uCentro = [0, centro()];
        const passo = comecos[estilo]();
        const janela = prende((b - 0.42) / 0.5);
        const quadroAgora = {
          ...v,
          ...passo,
          pecas: formada ? null : passo.pecas,
          uT: t,
          uAbre: formada ? abre + cena : abre,
          uEstilo: estilo,
          uBate: bate + (formada ? Math.sin(cena * 2.4) * 0.04 * (1 - voo) : 0),
          uBrilho: -0.3 + 1.7 * prende(cena / 0.75),
          uJanela: janela,
          uContorno: (0.12 + 0.88 * Math.min(1, janela * 2)) * (1 - 0.9 * suave(voo)),
          uVento: prende((b - 0.38) / 1.7),
          uVai: suave(voo),
          uZoom: (formada ? 1 : passo.uZoom || 1) * Math.exp(e * Math.log(zoomFinal)),
          uFachos: (passo.uFachos || 0) * (1 - prende(cena / 0.5)),
          uTraco: formada ? 0 : passo.uTraco || 0,
          uLuz: formada ? 0.75 + 0.5 * Math.max(0, 1 - Math.abs(b - 0.5) * 3) : passo.uLuz * 0.75,
        };
        v.uMouse[2] = forca *= 0.985;
        desenha(quadroAgora);

        if (janela > 0 && !abriu) {
          abriu = true;
          texto.classList.add('is-fora');
          // o vídeo começa já dentro da asa e assenta enquanto a câmera passa
          document.getElementById('hero-tela')?.animate({ scale: [1.22, 1] }, { duration: 1500, easing: 'cubic-bezier(.2,.7,.2,1)' });
          resolve();
        }
        if (voo > 0.62 && !leu) {
          leu = true;
          pronto();
        }
        if (voo >= 1) fim();
        else requestAnimationFrame(quadro);
      };
      desenha({ ...v, uT: 0, uAbre: 0, uEstilo: estilo, uBate: 0, uZoom: 1, uVai: 0, uLuz: 0, uJanela: 0, uBrilho: -1, uContorno: 0, uVento: 0, uEnche: 0, uTraco: 0, uRisco: 0, uEstouro: 0, uFachos: 0, uClarao: 0, uOnda: [0, 0, -1], uBate1: [9, 9, 9, 9, 9], uMouse: [0, 0, 0], pecas: estilo === 1 ? [] : null });
      intro.classList.add('is-gl'); // daqui em diante o fundo é o do desenho
      requestAnimationFrame((agora) => {
        ultimo = agora;
        quadro(agora);
      });
    };
    img.decode().then(comeca, simples);
  });
}
