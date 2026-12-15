# Dalas Marketing — site oficial

Site da **Dalas Marketing** (Grupo Kairos): sites, funis, anúncios e IA, do anúncio à venda.

Stack: [Vite](https://vite.dev) + JavaScript em módulos e [GSAP](https://gsap.com) (ScrollTrigger). Sem framework: estático, rápido e publica em qualquer hospedagem.

A rolagem com mouse e touchpad é suave (Lenis, `src/modules/rolagem.js`); no celular vale a do aparelho.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # testa a build
```

## Seções

O site é branco, com azul nos destaques e dourado e verde nos detalhes (`src/styles/claro.css`, que entra depois de `main.css`). As partes escuras levam `data-escuro` no HTML; é por ele que `src/modules/nav.js` sabe a cor do nome no cabeçalho. Títulos em Montserrat, texto em Manrope. Os termos de serviço ficam em `public/termos/index.html`.

1. **Abertura**: a asa da marca, DALAS letra por letra e um risco de luz (uma vez por visita).
2. **Hero**: "Conheça a Dalas", no cabeçalho e no menu, abre o vídeo inteiro. Vídeo de abertura em tela cheia, até atrás do cabeçalho (`public/media/inicio/abertura.mp4`, `abertura-celular.mp4` e a capa `abertura.webp`), com o título em três linhas embaixo à esquerda e os botões embaixo à direita. Logo abaixo, acima da faixa de serviços, o selo do Grupo Kairos e a frase da empresa (`.base`). No celular o vídeo, que é deitado, aparece em cima e a luz dele preenche o resto da tela. O vídeo já traz mensagens escritas: `src/modules/abertura.js` troca a palavra do título junto com as cenas (tabela `CENAS`), esconde o título quando a frase do vídeo passa no mesmo canto, ajusta o enquadramento e deixa clicável o botão desenhado no fim. Se o vídeo mudar, refazer esses tempos. O original (`iniciosite.mp4`, 380 MB) fica fora do Git.
3. **Faixa** com os seis serviços.
4. **Como a Dalas trabalha** (`#metodo`): em cima, "Qual é o seu objetivo?", com uma coluna por serviço, e a aranha peluda em 3D que corre embaixo delas, segue o mouse e a rolagem soltando raios azuis, dourados e verdes de uma coluna à outra (`src/modules/aranha.js`, baixado só quando a pessoa chega perto). Embaixo, de ponta a ponta, o palco com um celular por serviço (`src/modules/method.js` e `src/modules/apps.js`). "Ver" desce até o serviço; "Ver por completo" abre `como-trabalhamos/` (só em português) nele.
5. **Feito pela Dalas** (`#projetos-cta`): vitrine em 3D com os sites que passam sozinhos (`src/modules/obras.js`): Cento&Cinco e Kairos (capturas `nome.webp` / `nome-celular.webp` em `public/images/vitrine/`, que rolam sozinhas) e Real Drip, Black Dragon e Sigemec, que tocam a gravação de tela (`public/media/vitrine/nome.mp4`, com capa `nome.webp`; `data-tempo` no `<li>` diz quanto ele fica na frente). Para somar um site: `scripts/vitrine-video.sh gravacao.mov nome inicio duracao velocidade` e copiar um `<li class="site">` do `index.html`, uma `.obra` do `projetos/index.html` e um cartão `.mini` do palco de Sites.
6. **Quem já fechou** (`#depoimentos`): fundo branco com fitas douradas sempre em movimento, que o mouse puxa (`src/modules/ouro.js`) e três cartões de vídeo do mesmo tamanho, a Sigemec no meio (`src/modules/vitrine.js`). Coloque o caminho de cada vídeo em `data-video` no `index.html` (arquivos em `public/media/clientes/`, de preferência em pé).
7. **Nossa casa** (`#onde-ficamos`): o endereço, o horário e o botão à esquerda, a foto da Central à direita.
8. **Quem cuida da sua conta** (`#time`): João Colombo, Ryan Dalatea (no meio) e Gustavo Licks, em retratos redondos com anéis girando (`src/styles/gente.css`), com seda e mostradores de leve em volta (`src/modules/halo.js`) e, abaixo, a frase do Grupo Kairos.
9. **Chamada final** com fumaça sedosa em WebGL e mostradores girando, de ponta a ponta e com a altura da tela (guardada em `secoes-salvas/`).
10. **Dúvidas**: cinco perguntas, com link para o WhatsApp.
11. **Rodapé** com contato, selo "Uma empresa do Grupo Kairos" e links da Kairos.

## Idiomas

Português na raiz, inglês em `/en/` e espanhol em `/es/`, com o seletor (globo · PT · EN · ES) no cabeçalho, também no celular. As páginas em inglês e espanhol são geradas na build por `scripts/i18n-pages.mjs` a partir de `src/i18n/en.json` e `src/i18n/es.json`; o diagnóstico e a mensagem do WhatsApp usam os mesmos dicionários via `src/i18n.js`. Para mudar um texto: altere no `index.html` e a mesma chave nos dois dicionários (sem tradução, aparece o português).

## Onde editar

| O quê | Onde |
| --- | --- |
| WhatsApp, e-mail, Instagram | `src/config.js` |
| Textos de todas as seções | `index.html` |
| Traduções (inglês e espanhol) | `src/i18n/en.json` e `src/i18n/es.json` (a chave é o texto em português) |
| Perguntas do diagnóstico | `src/modules/diag.js` (`STEPS`) |
| Cores, tipografia, espaçamentos | `src/styles/main.css` (bloco `:root`) |
| Logo (asa) e monograma da Kairos | `public/images/brand/` |
| Fotos da equipe | `public/images/team/ryan.jpg` e `gustavo.jpg` (quadradas; sem a foto, aparecem as iniciais) |
| Telas dos projetos (capas do mural) | `public/images/work/` |
| Sites de demonstração e a cópia do site da Cento&Cinco | `public/demos/<nome>/index.html` |
| Favicon e imagem de compartilhamento | `public/favicon.png`, `public/og.jpg` |

## Performance

Scroll nativo. O vídeo da abertura, a aranha, a vitrine, os pontos e a fumaça final param fora da tela; no celular a aranha usa menos camadas de pelo e a fumaça, menos resolução. `prefers-reduced-motion` respeitado.

## Versões guardadas

- `versao-filme-lobo`: a versão anterior a esta, com a tira de filme do lobo, as telas do CRM em 3D e o audiovisual nos serviços.
- `v2-crm-sites`: a versão com os sites de exemplo e o Dalas CRM integrados ao site do lobo.
- `versao-kairos`: a primeira versão no estilo Kairos (site comum x site Dalas, relógio de bolso, cliente que esfriou, tempestade).
- `versao-lobo`: o site anterior, com o lobo na abertura, CRM e sites de exemplo.
- `versao-anterior`: a versão antes dessa.

A logo animada em vídeo (quadrado e vertical) está em `secoes-salvas/logo-animada/`.

Para voltar a uma delas: `git checkout versao-lobo`, ou peça que ela seja restaurada na `main`.

## Páginas próprias

- **Como a gente trabalha** (`como-trabalhamos/`) e **Projetos** (`projetos/`): feitas na mesma build, com `src/styles/paginas.css` e `src/modules/paginas.js`. Ícones, letras e a vitrine vêm do `index.html` sozinhos (`scripts/pedacos.mjs`). Só em pt-BR.
- **Telas que parecem o aplicativo** (Instagram, site, compra, WhatsApp, direct, assistente, lembretes): `src/modules/apps.js`, com as conversas no alto do arquivo; imagens em `public/images/apps/`.
- **Grupo Kairos** (`grupo/`): página renovada do grupo, com a esfera 3D que vira a marca, as duas empresas com os sites em vídeo, as frentes, os CEOs e o contato. Tem build própria (`npm run build` gera as duas e ela sai em `dist/grupo/`; `npm run dev:grupo` roda só ela).
- Os vídeos dos sites ficam em `public/media/grupo/` e são gravações: grave de novo quando os sites mudarem.

## Rodar no computador (Windows ou Mac)

A pasta `local/` tem os atalhos que abrem o site gerado (`dist/`) num servidorzinho em http://localhost:8082 (ou a próxima porta livre), sem instalar nada:

- **Windows**: `Abrir-site-Windows.bat` chama `servidor-windows.ps1`, que usa o PowerShell do próprio Windows.
- **Mac**: `Abrir-site-Mac.command` chama `servidor-mac.pl`, que usa o Perl que já vem em todo Mac e responde por partes (Range), como o Safari exige para tocar os vídeos. Sem Perl, tenta Python, Ruby ou Node.

Para montar o pacote: rode `npm run build`, copie `dist/` para uma pasta `site/` ao lado dos arquivos de `local/` e compacte. Quem tem Node pode simplesmente rodar `npm run dev` (http://localhost:5173) ou `npm run preview` depois da build.

## Publicação

- **GitHub Pages**: o workflow em `.github/workflows/deploy.yml` publica a cada push na `main`.
- **Vercel / Netlify**: build `npm run build`, saída `dist/`.
- **Hostinger (ou qualquer hospedagem com Apache)**: `npm run build` e envie o conteúdo de `dist/` (não a pasta em si) para `public_html`. O `.htaccess` (em `public/`) já vai junto, com compressão, cache e os tipos de vídeo. Com domínio próprio, troque o endereço `kairosgrowthbr-dev.github.io/Dallas/` pelo domínio no `index.html` (canonical, og:url, og:image, hreflang) e em `scripts/i18n-pages.mjs` (`SITE`).

Caminhos relativos (`base: './'`): a mesma build funciona em subpasta ou domínio próprio. Com domínio, atualize `og:image` e `canonical` no `index.html`.
