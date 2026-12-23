import { lang, t } from '../i18n.js';

/**
 * Os exemplos que parecem o aplicativo de verdade, com tudo acontecendo sozinho: Instagram,
 * site, compra, WhatsApp, direct, assistente, painel. Cada [data-app="nome"] vira uma tela
 * e só anda enquanto está visível. Usado na página inicial e em como-trabalhamos/.
 * Para mudar uma conversa, é só mexer em CONVERSAS (e na tradução, em src/i18n/).
 */
const RAIZ = document.documentElement.dataset.raiz || (lang === 'pt' ? './' : '../');
const img = (caminho) => `${RAIZ}images/${caminho}`;

const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I = {
  coracao: svg('<path d="M12 20.5S3.5 15.6 3.5 9.3A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.300C20.5 15.6 12 20.5 12 20.500Z"/>'),
  balao: svg('<path d="M20.5 12a8.5 8.5 0 1 0-3.6 6.900l3.1.9-.9-3A8.4 8.4 0 0 0 20.5 12Z"/>'),
  aviao: svg('<path d="m21 3.5-9.5 9.500M21 3.500l-6 17-3.5-7.500L4 9.500Z"/>'),
  salvar: svg('<path d="M6 3.500h12v17l-6-5-6 5Z"/>'),
  pontos: svg('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'),
  volta: svg('<path d="m15 5-7 7 7 7"/>'),
  vai: svg('<path d="m9 5 7 7-7 7"/>'),
  video: svg('<rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="m15.5 11 6-3.500v9l-6-3.5"/>'),
  fone: svg('<path d="M5 3.500h3.500l1.8 4.6-2.3 1.700a12 12 0 0 0 6.2 6.200l1.7-2.3 4.6 1.800V19a1.8 1.8 0 0 1-2 1.800A16.5 16.5 0 0 1 3.2 5.5 1.8 1.8 0 0 1 5 3.500Z"/>'),
  mais: svg('<path d="M12 5v14M5 12h14"/>'),
  camera: svg('<path d="M4 8h3.500L9 5.500h6L16.5 8H20v11H4Z"/><circle cx="12" cy="13" r="3.4"/>'),
  micro: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.500a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
  cadeado: svg('<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>'),
  certo: svg('<path d="m5 12.5 4.5 4.500L19 7.5" stroke-width="2.6"/>'),
  lidos: '<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m1 6 3.2 3.500L11 1.500M7.5 8.500l1 1L16 1.5"/></svg>',
  sinal: '<svg viewBox="0 0 52 12" fill="currentColor"><rect y="7" width="3" height="5" rx="1"/><rect x="4.5" y="5" width="3" height="7" rx="1"/><rect x="9" y="2.5" width="3" height="9.5" rx="1"/><rect x="13.5" width="3" height="12" rx="1"/><rect x="26" y="1" width="21" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="28" y="3" width="15" height="6" rx="1.5"/><rect x="48.5" y="4" width="2" height="4" rx="1"/></svg>',
};

const status = (hora) => `<div class="app__status"><b>${hora}</b>${I.sinal}</div>`;
const navegador = (endereco) => `<div class="app__endereco">${I.cadeado}<span>${endereco}</span></div>`;
const perfil = img('apps/perfil.webp');

/* [quem, texto, hora]; "eu" é quem segura o celular: o cliente */
const CONVERSAS = {
  zap: {
    topo: ['Dalas Marketing', 'online'],
    foto: perfil,
    falas: [
      ['eu', 'Olá! Vi o anúncio de vocês e quero um site para a minha loja.', '14:02'],
      ['ele', 'Oi! Que bom falar com você. O que a sua loja vende?', '14:02'],
      ['eu', 'Móveis sob medida, aqui em Gramado.', '14:03'],
      ['ele', 'Boa! Separei dois sites parecidos para você ver. Posso te mostrar numa conversa de 15 minutos?', '14:03'],
      ['eu', 'Pode! Amanhã às 10h?', '14:04'],
      ['ele', 'Fechado, amanhã às 10h. Já te mando o convite.', '14:04'],
    ],
  },
  direct: {
    topo: ['dalasmarketing', 'Dalas Assessoria de Marketing'],
    foto: perfil,
    falas: [
      ['post', 'Você respondeu a este anúncio', ''],
      ['eu', 'Bora! Quero fazer a minha marca voar.', ''],
      ['ele', 'Adoramos! Qual é o seu negócio?', ''],
      ['eu', 'Uma cafeteria em Canela.', ''],
      ['ele', 'Perfeito. Me passa o seu WhatsApp? Te mando uma ideia hoje mesmo.', ''],
      ['eu', 'Claro, já te envio!', ''],
    ],
  },
  ia: {
    topo: ['Assistente da sua empresa', '22h40, fora do horário'],
    foto: '',
    falas: [
      ['eu', 'Boa noite! Tem quarto para dois no sábado?', '22:40'],
      ['ele', 'Boa noite! Tenho sim. O quarto com lareira está livre, com café da manhã incluso.', '22:40'],
      ['eu', 'Qual é o valor?', '22:41'],
      ['ele', 'R$ 420 a diária, e a entrada é a partir das 14h. Quer que eu reserve para você?', '22:41'],
      ['eu', 'Quero sim! Meu nome é Paula.', '22:42'],
      ['ele', 'Pronto, Paula! Deixei separado. A equipe confirma com você às 8h da manhã.', '22:42'],
    ],
  },
};

const chat = (nome) => {
  const c = CONVERSAS[nome];
  const ig = nome === 'direct';
  const foto = c.foto ? `<img src="${c.foto}" alt="" width="160" height="160" />` : '<i class="chat__robo"></i>';
  return `${status(c.falas.at(-1)[2] || '14:06')}
    <div class="chat__topo">${I.volta}${foto}<div><b>${t(c.topo[0])}</b><small>${t(c.topo[1])}</small></div>${ig ? I.fone : ''}${I.video}${ig ? '' : I.fone}</div>
    <div class="chat__falas"></div>
    <div class="chat__campo">${ig ? `<i>${I.camera}</i>` : I.mais}<span data-dica="${ig ? t('Mensagem...') : t('Mensagem')}"></span><i class="chat__envia">${ig ? I.aviao : I.micro}</i></div>`;
};

const post = (nome, artes, botao, legenda) => `${status('13:58')}
    <div class="ig__topo"><b class="ig__marca">Instagram</b>${I.coracao}${I.aviao}</div>
    <div class="ig__quem"><span><img src="${nome === 'dalasmarketing' ? perfil : img('vitrine/nordica-a.webp')}" alt="" /></span><div><b>${nome}</b><small>${t('Patrocinado')}</small></div>${I.pontos}</div>
    <div class="ig__arte"><div>${artes.map((a) => `<img src="${img(a)}" alt="" />`).join('')}</div><i class="ig__amei">${I.coracao}</i></div>
    <div class="ig__botao">${t(botao)}${I.vai}</div>
    <div class="ig__acoes">${I.coracao}${I.balao}${I.aviao}<i></i>${I.salvar}</div>
    <p class="ig__legenda"><b>${nome}</b> ${t(legenda)}</p>`;

const balao = (quem, texto, hora) => `<p class="${quem}">${texto}${hora ? `<time>${hora}${quem === 'eu' ? I.lidos : ''}</time>` : ''}</p>`;

const AVISOS = [
  ['zap', 'WhatsApp', 'Lembrete enviado', 'Oi, Marina! Conseguiu ver o orçamento que te mandei?'],
  ['zap', 'Marina', 'Respondeu agora', 'Vi sim! Podemos fechar hoje?'],
  ['agenda', 'Agenda', 'Ligar para a Marina', 'Hoje, às 10h'],
  ['dalas', 'Dalas', 'Retorno em dia', 'Ninguém ficou sem resposta esta semana.'],
];

const TELAS = {
  insta: () => post('dalasmarketing', ['apps/anuncio-canela.webp', 'apps/anuncio-voar.webp'], 'Enviar mensagem', 'Seu negócio na Serra Gaúcha está prestes a ganhar asas.'),
  site: () => `${status('13:59')}${navegador('dalasmarketing.com.br')}<div class="app__rola"><img src="${img('apps/dalas-celular.webp')}" alt="" loading="lazy" /></div>`,
  zap: () => chat('zap'),
  direct: () => chat('direct'),
  ia: () => chat('ia'),
  funil: () => `
    <div class="etapa etapa--ig">${post('nordicacafe', ['vitrine/nordica-a.webp'], 'Comprar agora', 'Torrado na terça, na sua xícara na sexta.')}</div>
    <div class="etapa">${status('13:59')}${navegador('nordicacafe.com.br')}<div class="app__rola"><img src="${img('vitrine/nordica-celular.webp')}" alt="" loading="lazy" /></div></div>
    <div class="etapa etapa--zap">${status('14:01')}<div class="chat__topo">${I.volta}<img src="${img('vitrine/nordica-a.webp')}" alt="" /><div><b>Nórdica Café</b><small>online</small></div>${I.video}${I.fone}</div>
      <div class="chat__falas">${balao('eu', t('Quero o Mantiqueira de Minas, 250 g.'), '14:01')}${balao('ele', t('Ótima escolha! Segue o link para pagar.'), '14:01')}${balao('eu', t('Paguei!'), '14:02')}</div></div>
    <div class="etapa etapa--pago">${status('14:02')}<i>${I.certo}</i><b>${t('Compra aprovada')}</b><p>Mantiqueira de Minas, 250 g</p><strong>R$ 52,00</strong><small>${t('Chega na sua casa na sexta.')}</small></div>
    <i class="toque"></i>`,
  painel: () => `${status('14:05')}
    <div class="painel__topo"><div><small>${t('Painel')}</small><b>${t('Sua empresa hoje')}</b></div><i>D</i></div>
    <div class="painel__cards">
      <div class="painel__card painel__card--grande"><small>${t('Vendas hoje')}</small><b data-conta="4870" data-real>R$ 0</b><em>+18%</em></div>
      <div class="painel__card"><small>${t('Pedidos')}</small><b data-conta="37">0</b></div>
      <div class="painel__card"><small>${t('Clientes novos')}</small><b data-conta="12">0</b></div>
      <div class="painel__card"><small>${t('Na agenda')}</small><b data-conta="8">0</b></div>
    </div>
    <div class="painel__grafico"><small>${t('Vendas da semana')}</small><div class="painel__barras">${[0.46, 0.62, 0.5, 0.74, 0.68, 0.9, 1].map((h, k) => `<i style="--h: ${h}; --k: ${k}"></i>`).join('')}</div></div>
    <div class="painel__lista"><small>${t('Últimos pedidos')}</small><ul>
      <li class="painel__novo"><span>#1043</span><b>R$ 189,90</b><em>${t('Pago')}</em></li>
      <li><span>#1042</span><b>R$ 74,00</b><em>${t('Enviado')}</em></li>
      <li><span>#1041</span><b>R$ 312,50</b><em>${t('Entregue')}</em></li>
      <li><span>#1040</span><b>R$ 58,00</b><em>${t('Entregue')}</em></li>
    </ul></div>
    <div class="painel__aviso"><i>${I.certo}</i><div><b>${t('Novo pedido')}</b><small>#1043 · R$ 189,90</small></div><time>${t('agora')}</time></div>`,
};

/* ---------- o que acontece em cada tela ---------- */
async function conversa(el, nome, espera) {
  const falas = el.querySelector('.chat__falas');
  const campo = el.querySelector('.chat__campo span');
  falas.textContent = '';
  campo.textContent = '';
  await espera(500);
  for (const [quem, texto, hora] of CONVERSAS[nome].falas) {
    const msg = t(texto);
    if (quem === 'post') {
      falas.insertAdjacentHTML('beforeend', `<div class="chat__post"><small>${msg}</small><img src="${img('apps/anuncio-voar.webp')}" alt="" /></div>`);
      await espera(1100);
      continue;
    }
    if (quem === 'eu') {
      // o cliente digita no campo e envia
      for (let i = 1; i <= msg.length; i += 1) {
        campo.textContent = msg.slice(0, i);
        await espera(26 + Math.random() * 26);
      }
      await espera(300);
      campo.textContent = '';
    } else {
      falas.insertAdjacentHTML('beforeend', '<p class="ele digita"><i></i><i></i><i></i></p>');
      await espera(700 + msg.length * 14);
      falas.lastElementChild.remove();
    }
    falas.insertAdjacentHTML('beforeend', balao(quem, msg, hora));
    await espera(quem === 'eu' ? 700 : 1100 + msg.length * 12);
  }
  await espera(3600);
}

const CENAS = {
  zap: (el, espera) => conversa(el, 'zap', espera),
  direct: (el, espera) => conversa(el, 'direct', espera),
  ia: (el, espera) => conversa(el, 'ia', espera),
  async insta(el, espera) {
    el.dataset.passo = '0';
    await espera(2300);
    el.dataset.passo = '1'; // passa para a segunda arte
    await espera(1900);
    el.dataset.passo = '2'; // curte
    await espera(1500);
    el.dataset.passo = '3'; // toca em enviar mensagem
    await espera(2000);
  },
  async painel(el, espera) {
    el.dataset.passo = '0';
    const numeros = [...el.querySelectorAll('[data-conta]')];
    const escreve = (f) => numeros.forEach((n) => {
      const v = Math.round(Number(n.dataset.conta) * f);
      n.textContent = 'real' in n.dataset ? `R$ ${v.toLocaleString('pt-BR')}` : String(v);
    });
    escreve(0);
    await espera(500);
    el.dataset.passo = '1'; // as barras sobem e os números contam
    for (let i = 1; i <= 30; i += 1) {
      escreve(1 - (1 - i / 30) ** 3);
      await espera(45);
    }
    await espera(2200);
    el.dataset.passo = '2'; // chega um pedido novo
    await espera(3600);
    el.dataset.passo = '3'; // o aviso sai e fica a lista atualizada
    await espera(2400);
  },
  async funil(el, espera) {
    for (let k = 0; k < 4; k += 1) {
      el.dataset.passo = String(k);
      el.dispatchEvent(new CustomEvent('passo', { detail: k, bubbles: true }));
      await espera([2200, 3000, 3600, 3400][k]);
      if (k < 2) {
        el.classList.add('tocou');
        await espera(650);
        el.classList.remove('tocou');
      }
    }
  },
};

/** Sem movimento: a tela já aparece pronta, com tudo escrito. */
function parada(el, nome) {
  if (CONVERSAS[nome]) {
    el.querySelector('.chat__falas').innerHTML = CONVERSAS[nome].falas.filter(([q]) => q !== 'post').map(([q, x, h]) => balao(q, t(x), h)).join('');
  }
  if (nome === 'insta') el.dataset.passo = '1';
  if (nome === 'funil') el.dataset.passo = '0';
  if (nome === 'painel') {
    el.dataset.passo = '3';
    el.querySelectorAll('[data-conta]').forEach((n) => {
      n.textContent = 'real' in n.dataset ? `R$ ${Number(n.dataset.conta).toLocaleString('pt-BR')}` : n.dataset.conta;
    });
  }
  el.querySelectorAll('.aviso').forEach((a) => a.classList.add('is-on'));
}

export function initApps({ reduceMotion = false } = {}) {
  const vivos = new Map();
  const olho = new IntersectionObserver((vistos) => {
    vistos.forEach((v) => {
      const app = vivos.get(v.target);
      app.visto = v.isIntersecting;
      v.target.classList.toggle('is-viva', v.isIntersecting);
      if (v.isIntersecting && !app.rodando) anda(v.target, app);
    });
  }, { threshold: 0.35 });

  async function anda(el, app) {
    app.rodando = true;
    const { volta } = app;
    const espera = (ms) => new Promise((segue, para) => {
      setTimeout(() => (app.visto && app.volta === volta ? segue() : para(new Error('fora da tela'))), ms);
    });
    try {
      while (app.visto) await app.cena(el, espera);
    } catch (e) {
      if (e.message !== 'fora da tela') throw e;
    } finally {
      app.rodando = false;
      if (app.visto) anda(el, app);
    }
  }

  document.querySelectorAll('[data-app]').forEach((el) => {
    const nome = el.dataset.app;
    el.classList.add('app', `app--${nome}`);
    el.innerHTML = TELAS[nome]();
    if (reduceMotion) {
      parada(el, nome);
      return;
    }
    vivos.set(el, { cena: CENAS[nome] || ((_, espera) => espera(60000)), visto: false, rodando: false, volta: 0 });
    // quem mostra a tela pode pedir para a cena recomeçar (src/modules/method.js)
    el.addEventListener('recomeca', () => {
      vivos.get(el).volta += 1;
    });
    olho.observe(el);
  });
}
