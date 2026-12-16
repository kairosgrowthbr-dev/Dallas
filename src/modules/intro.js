/**
 * Tela de carregamento: uma vinheta curta. A asa da Dalas já aparece pronta, o nome desce,
 * ela bate uma vez, o vídeo do início surge dentro dela e a câmera atravessa a pena até o
 * site tomar a tela.
 *
 * A asa e o nome são HTML e CSS (aparecem antes de este código chegar); daqui em diante quem
 * desenha é a placa de vídeo, só com o necessário: um fundo, a asa e o sopro da batida.
 * Um toque, clique ou tecla adianta tudo. Aparece na primeira página da visita e quando a
 * pessoa recarrega; quem pediu menos movimento no aparelho entra direto no site.
 */

const NOME = 1.05; // segundos da asa com o nome, contando de quando ela aparece
const LIMITE = 2; // com internet lenta, a batida não espera o vídeo mais do que isto
const BATE = 0.62;
const VOO = 0.95; // a travessia

const RAIZ = [0.37, -0.47]; // onde as penas se encontram; a unidade é a altura da asa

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
uniform vec2 uTela, uCentro; uniform float uDpr, uAltura, uLuz;
void main() {
  vec2 p = gl_FragCoord.xy / uDpr - uTela * 0.5;
  vec2 q = (p - uCentro) / uAltura;
  float d = length(q);
  vec3 c = mix(vec3(0.040, 0.078, 0.205), vec3(0.016, 0.034, 0.098), smoothstep(0.0, 1.8, d));
  c += vec3(0.08, 0.17, 0.46) * exp(-d * d * 1.9) * (0.10 + 0.30 * uLuz);
  c += vec3(0.84, 0.62, 0.28) * exp(-d * d * 3.6) * 0.17 * uLuz;
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  gl_FragColor = vec4(c, 1.0);
}`;

const ASA_V = `${COMUM}
attribute vec2 a; varying vec2 vUv; varying float vD;
void main() {
  vUv = vec2(a.x, 1.0 - a.y);
  vec2 q = vec2((a.x - 0.5) * 0.80625, a.y - 0.5);
  vD = length(q - RAIZ);
  gl_Position = projeta(dobra(q));
}`;
/* uModo: 0 abre o buraco por onde se vê o site, 1 o metal da asa, 2 o contorno aceso */
const ASA_F = `
precision highp float;
uniform sampler2D uImg, uRecorte;
uniform float uModo, uJanela, uBrilho, uContorno;
varying vec2 vUv; varying float vD;
void main() {
  vec4 t = texture2D(uImg, vUv);
  float r = texture2D(uRecorte, vUv).a; // a beira alisada, para não serrilhar de perto
  float aberto = smoothstep(0.0, 0.35, uJanela * 1.6 - vD);
  if (uModo < 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.4, 0.6, r) * aberto); return; }
  vec3 ouro = vec3(1.0, 0.80, 0.42);
  if (uModo < 1.5) {
    float faixa = (vUv.x + vUv.y) * 0.5;
    vec3 c = t.rgb + t.a * ouro * exp(-pow((faixa - uBrilho) * 9.0, 2.0)) * 0.85;
    gl_FragColor = vec4(c, t.a) * (1.0 - aberto);
    return;
  }
  float borda = 4.0 * r * (1.0 - r);
  float frente = exp(-pow((uJanela * 1.6 - vD - 0.16) * 6.0, 2.0)) * t.a * step(0.001, uJanela);
  gl_FragColor = vec4(ouro * (borda + frente * 0.8) * uContorno, 0.0);
}`;

/* os pontos que a batida da asa sopra para cima de quem olha */
const PONTO_V = `${COMUM}
attribute vec2 aAlvo; attribute vec4 aSorte;
uniform float uT, uDpr, uVento;
varying vec4 vCor;
void main() {
  vec3 q = dobra(aAlvo);
  float a = 0.0, grosso = 1.3 + 1.5 * aSorte.z;
  vec3 ouro = mix(vec3(1.0, 0.78, 0.38), vec3(0.45, 0.66, 1.0), step(0.8, aSorte.y));
  float sopra = uVento * step(0.45, aSorte.w);
  if (sopra > 0.0) {
    vec2 fora = normalize(aAlvo - RAIZ + (aSorte.xy - 0.5) * 1.1);
    q = dobra(aAlvo) + vec3(fora * (0.3 + 1.5 * aSorte.x), 0.5 + 1.5 * aSorte.z) * sopra * (0.35 + sopra * 0.65);
    a = smoothstep(0.0, 0.1, sopra) * (1.0 - smoothstep(0.55, 1.0, uVento));
    grosso *= 1.0 + sopra * 1.6;
  }
  q.z = min(q.z, 2.1);
  vec4 pos = projeta(q);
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

function monta(gl, img, quantos) {
  // a logo em tamanho pequeno: dela saem o recorte alisado e, da beira, os pontos do sopro
  const W = 258;
  const H = 320;
  const t = document.createElement('canvas');
  t.width = W;
  t.height = H;
  const x2 = t.getContext('2d', { willReadFrequently: true });
  x2.drawImage(img, 0, 0, W, H);
  const px = x2.getImageData(0, 0, W, H).data;
  const alfa = (x, y) => px[(Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))) * 4 + 3];
  const recorte = new Uint8Array(W * H);
  const beira = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let soma = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) soma += alfa(x + dx, y + dy);
      recorte[y * W + x] = soma / 9;
      if (alfa(x, y) > 200 && (alfa(x - 1, y) < 100 || alfa(x + 1, y) < 100 || alfa(x, y - 1) < 100 || alfa(x, y + 1) < 100)) beira.push([x, y]);
    }
  }
  const pontos = [];
  for (let n = 0; n < quantos; n++) {
    const [x, y] = beira[(Math.random() * beira.length) | 0];
    pontos.push((x + Math.random() - W / 2) / H, (H / 2 - y - Math.random()) / H, Math.random(), Math.random(), Math.random(), Math.random());
  }
  const grade = [];
  const L = 26;
  for (let y = 0; y < L; y++) {
    for (let x = 0; x < L; x++) {
      const [a, b, c, d] = [x / L, y / L, (x + 1) / L, (y + 1) / L];
      grade.push(a, b, c, b, a, d, a, d, c, b, c, d);
    }
  }
  const textura = (unidade) => {
    gl.activeTexture(gl.TEXTURE0 + unidade);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
  };
  textura(1);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, W, H, 0, gl.ALPHA, gl.UNSIGNED_BYTE, recorte);
  textura(0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

  const fundo = programa(gl, FUNDO_V, FUNDO_F);
  const asa = programa(gl, ASA_V, ASA_F);
  const ponto = programa(gl, PONTO_V, PONTO_F);
  const mFundo = malha(gl, [-1, -1, 3, -1, -1, 3], fundo, [['a', 2]], 2);
  const mAsa = malha(gl, grade, asa, [['a', 2]], 2);
  const mPonto = malha(gl, pontos, ponto, [['aAlvo', 2], ['aSorte', 4]], 6);

  return (v) => {
    const manda = ({ u }) => {
      for (const k in u) {
        const valor = v[k];
        if (k === 'uImg') gl.uniform1i(u[k], 0);
        else if (k === 'uRecorte') gl.uniform1i(u[k], 1);
        else if (Array.isArray(valor)) gl[`uniform${valor.length}f`](u[k], ...valor);
        else if (valor !== undefined) gl.uniform1f(u[k], valor);
      }
    };
    const pinta = (modo, origem, destino) => {
      gl.uniform1f(asa.u.uModo, modo);
      gl.blendFunc(origem, destino);
      gl.drawArrays(gl.TRIANGLES, 0, mAsa.total);
    };
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    mFundo.usa();
    manda(fundo);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);

    mAsa.usa();
    manda(asa);
    if (v.uJanela > 0) pinta(0, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    pinta(1, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    pinta(2, gl.ONE, gl.ONE);

    if (v.uVento <= 0 || v.uVento >= 1) return;
    mPonto.usa();
    manda(ponto);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArrays(gl.POINTS, 0, mPonto.total);
  };
}

/**
 * Devolve duas promessas: `abriu`, quando o site surge dentro da asa (é a hora de o vídeo do início
 * começar do zero), e `acabou`, quando a tela de carregamento já saiu.
 */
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
    return { abriu: Promise.resolve(), acabou: Promise.resolve() };
  }

  const tela = intro.querySelector('canvas');
  const img = intro.querySelector('img');
  const texto = intro.querySelector('.intro__texto');
  const video = document.getElementById('hero-video');
  intro.classList.add('is-vivo');
  document.body.style.overflow = 'hidden';
  if (video) video.preload = 'auto'; // o essencial da página já chegou: agora pode baixar o vídeo

  let abre;
  const abriu = new Promise((resolve) => {
    abre = resolve;
  });
  const acabou = new Promise((resolve) => {
    let saiu = false;
    let gl = null;
    const ouvintes = new AbortController();
    const { signal } = ouvintes;
    const fim = () => {
      if (saiu) return;
      saiu = true;
      ouvintes.abort();
      intro.remove();
      document.body.style.overflow = '';
      pronto();
      abre();
      resolve();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    };
    let pressa = false;
    const adianta = (e) => {
      if (e.key !== 'Tab') pressa = true;
    };
    addEventListener('pointerdown', adianta, { signal });
    addEventListener('keydown', adianta, { signal });

    /* há quanto tempo a asa está na tela: conta desde antes de este código chegar */
    const chegou = performance.getEntriesByName(img.currentSrc)[0]?.responseEnd || performance.now();
    const pintou = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || performance.now();
    const apareceu = Math.max(chegou, pintou);
    const naTela = () => (performance.now() - apareceu) / 1000;

    /* aparelho sem placa de vídeo: a asa parada e uma passagem curta */
    const simples = () => {
      setTimeout(() => {
        pronto();
        abre();
        intro.animate({ opacity: [1, 0] }, { duration: 450, fill: 'forwards' }).onfinish = fim;
      }, Math.max(0, NOME - naTela()) * 1000);
    };

    const comeca = async () => {
      let desenha;
      try {
        gl = tela.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
        desenha = monta(gl, img, lowPower ? 1400 : 4000);
      } catch (error) {
        simples();
        return;
      }
      gl.canvas.addEventListener('webglcontextlost', fim, { signal });

      const v = { uFoco: [0.261, -0.039] };
      let nitidez = Math.min(devicePixelRatio || 1, lowPower ? 1.5 : 2);
      let zoomFinal = 30;
      const mede = () => {
        const w = innerWidth;
        const h = innerHeight;
        v.uDpr = nitidez;
        tela.width = Math.round(w * nitidez);
        tela.height = Math.round(h * nitidez);
        v.uTela = [w, h];
        // as mesmas medidas de .intro__mark: o desenho entra no lugar da imagem sem ninguém notar
        v.uAltura = Math.min(h * 0.5, w * 0.92);
        v.uCentro = [0, h * 0.09];
        zoomFinal = (Math.hypot(w, h) * 1.3) / (v.uAltura * 0.14);
      };
      // a asa termina de surgir antes de trocar de mãos
      await Promise.all(img.getAnimations().map((a) => a.finished)).catch(() => {});
      if (saiu) return;
      mede();
      addEventListener('resize', mede, { signal });

      let t = 0; // desde a troca
      let b = 0; // a batida, de 0 a 1 (e segue contando)
      let ultimo = performance.now();
      let abriuJa = false;
      let mostrou = false;
      let lentos = 0;

      const quadro = (agora) => {
        if (saiu) return;
        // se o aparelho engasgar, a cena espera em vez de pular
        const passou = (agora - ultimo) / 1000;
        const dt = Math.min(0.04, Math.max(0, passou));
        ultimo = agora;
        t += dt;
        if (passou > 0.026 && passou < 0.2 && t > 0.1) lentos += 1;
        if (lentos === 6 && nitidez > 1) {
          // aparelho que não acompanha: menos pontos na tela, mesmo movimento
          nitidez = 1;
          mede();
        }
        const tempo = naTela();
        const videoPronto = !video || video.readyState > 2 || tempo > LIMITE;
        if (b > 0 || pressa || (tempo > NOME && videoPronto)) b += dt / BATE;

        const voo = prende(((b - 0.62) * BATE) / VOO);
        // recolhe, bate com força e volta
        let bate = 0;
        if (b > 0 && b < 0.36) bate = 0.75 * suave(b / 0.36);
        else if (b >= 0.36 && b < 0.62) bate = 0.75 - 1.5 * suave((b - 0.36) / 0.26);
        else if (b >= 0.62) bate = -0.75 * (1 - suave(prende((b - 0.62) / 0.5)));
        const janela = prende((b - 0.42) / 0.5);
        desenha({
          ...v,
          uT: t,
          uBate: bate + Math.sin(t * 2.4) * 0.04 * (1 - voo),
          uBrilho: -0.3 + 1.7 * prende(t / 0.75),
          uJanela: janela,
          uContorno: Math.min(1, janela * 2) * (1 - 0.9 * suave(voo)),
          uVento: prende((b - 0.38) / 1.7),
          uVai: suave(voo),
          uZoom: Math.exp(voo ** 1.7 * Math.log(zoomFinal)),
          uLuz: prende(t / 0.5) * (0.75 + 0.5 * Math.max(0, 1 - Math.abs(b - 0.5) * 3)),
        });
        intro.classList.add('is-gl'); // daqui em diante a asa e o fundo são os do desenho

        if (janela > 0 && !abriuJa) {
          abriuJa = true;
          texto.classList.add('is-fora');
          // o vídeo começa já dentro da asa e assenta enquanto a câmera passa
          if (!lowPower) document.getElementById('hero-tela')?.animate({ scale: [1.22, 1] }, { duration: 1500, easing: 'cubic-bezier(.2,.7,.2,1)' });
          abre();
        }
        if (voo > 0.62 && !mostrou) {
          mostrou = true;
          pronto();
        }
        if (voo >= 1) fim();
        else requestAnimationFrame(quadro);
      };
      requestAnimationFrame((agora) => {
        ultimo = agora;
        quadro(agora);
      });
    };
    const prazo = new Promise((_, falha) => setTimeout(falha, LIMITE * 1000));
    Promise.race([img.decode(), prazo]).then(comeca, simples);
  });
  return { abriu, acabou };
}
