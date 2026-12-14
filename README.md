# Dalas Marketing — site oficial

Site da **Dalas Marketing** (Grupo Kairos): sites, funis, anúncios, automações e IA, do anúncio à venda.

Stack: [Vite](https://vite.dev) + JavaScript em módulos e [GSAP](https://gsap.com) (ScrollTrigger). Sem framework: estático, rápido e publica em qualquer hospedagem.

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
2. **Hero**: vídeo de abertura em tela cheia, até atrás do cabeçalho (`public/media/inicio/abertura.mp4`, `abertura-celular.mp4` e a capa `abertura.webp`), com o título em três linhas embaixo à esquerda e os botões embaixo à direita. Logo abaixo, acima da faixa de serviços, o selo do Grupo Kairos e a frase da empresa (`.base`). No celular o vídeo, que é deitado, aparece em cima e a luz dele preenche o resto da tela. O vídeo já traz mensagens escritas: `src/modules/abertura.js` troca a palavra do título junto com as cenas (tabela `CENAS`), esconde o título quando a frase do vídeo passa no mesmo canto, ajusta o enquadramento e deixa clicável o botão desenhado no fim. Se o vídeo mudar, refazer esses tempos. O original (`iniciosite.mp4`, 380 MB) fica fora do Git.
3. **Faixa** com os seis serviços.
4. **Onde ficamos** (`#onde-ficamos`): a igreja e a Central numa parte só, com o nome DALAS gigante em verde e dourado passando atrás (`src/modules/casa.js`) e o botão de visita.
5. **Como a Dalas trabalha** (`#metodo`): a asa da logo feita de pontos de luz (`src/modules/asa.js`) com os serviços em volta como mensagens, e a fila de cartões com um exemplo de cada serviço (`src/modules/method.js` e `src/modules/apps.js`). "Conhecer agora" abre `como-trabalhamos/` (só em português).
6. **Feito pela Dalas** (`#projetos-cta`): vitrine em 3D com seis sites que passam sozinhos, cada um no computador e no celular (`src/modules/obras.js`). As telas ficam em `public/images/vitrine/` (`nome.webp` e `nome-celular.webp`, capturas da página de cima a baixo).
7. **Quem já fechou** (`#depoimentos`): três cartões de vídeo em pé, a Sigemec maior no meio, com luzes no fundo (`src/modules/vitrine.js`). Coloque o caminho de cada vídeo em `data-video` no `index.html` (arquivos em `public/media/clientes/`, de preferência em pé).
8. **Um grupo em sincronia** (`#time`): João, Ryan Dalatea e Gustavo Licks em três cartões altos com fitas de LED passando (`src/styles/gente.css`). Falta a foto e o cargo do João (comentário no `index.html`).
9. **Grupo Kairos**: as duas empresas lado a lado, cada uma com o próprio site rolando em vídeo, e um botão para a página própria do grupo (`grupo/`) (`public/media/grupo/`), o logo, o fundador e o link. Para atualizar os vídeos, grave de novo a página da Kairos (kairosgrowthbr.com/sites) e a da Dalas.
10. **Chamada final** com fumaça sedosa em WebGL e mostradores girando, de ponta a ponta e com a altura da tela (guardada em `secoes-salvas/`).
11. **Dúvidas**: cinco perguntas, com link para o WhatsApp.
12. **Rodapé** com contato, selo "Uma empresa do Grupo Kairos" e links da Kairos.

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

Scroll nativo. O vídeo da abertura, a asa, a vitrine e a fumaça final param fora da tela; no celular a asa usa menos pontos e a fumaça, menos resolução. `prefers-reduced-motion` respeitado.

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
