# Dalas Marketing — site oficial

Site da **Dalas Marketing** (Grupo Kairos): sites, funis, CRM, automações e IA, do anúncio à venda. Escuro, prata e névoa, com o ouro e o verde da marca nos detalhes.

Stack: [Vite](https://vite.dev) + JavaScript em módulos e [GSAP](https://gsap.com) (ScrollTrigger). Sem framework: estático, rápido e publica em qualquer hospedagem.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # testa a build
```

## Seções

Cores: verde-escuro profundo no lugar do preto (tokens `--ink-*` no começo de `src/styles/main.css`), com o dourado e o verde da asa e o roxo da Kairos no cartão do grupo; a chamada final continua preta. Fontes: Sora nos títulos e Manrope no texto. Os termos de serviço ficam em `public/termos/index.html` (link no rodapé, com o crédito "Desenvolvida por Grupo Kairos").

1. **Abertura**: a asa da marca, DALAS letra por letra e um risco de luz (uma vez por visita).
2. **Hero**: vídeo de abertura em tela cheia, até atrás do cabeçalho (`public/media/inicio/abertura.mp4`, `abertura-celular.mp4` e a capa `abertura.webp`), com o título em três linhas embaixo à esquerda e os botões embaixo à direita. Logo abaixo, acima da faixa de serviços, o selo do Grupo Kairos e a frase da empresa (`.base`). No celular o vídeo, que é deitado, aparece em cima e a luz dele preenche o resto da tela. O vídeo já traz mensagens escritas: `src/modules/abertura.js` troca a palavra do título junto com as cenas (tabela `CENAS`), esconde o título quando a frase do vídeo passa no mesmo canto, ajusta o enquadramento e deixa clicável o botão desenhado no fim. Se o vídeo mudar, refazer esses tempos. O original (`iniciosite.mp4`, 380 MB) fica fora do Git.
3. **Faixa** com as mesmas seis palavras do mapa.
4. **Nossa Casa** (`#onde-ficamos`): um cartão com a fachada (`public/images/casa/nossa-casa-celular.webp`, é só substituir), o endereço, o horário e o botão de visita.
5. **Como a Dalas trabalha** (`#metodo`): a roda dos serviços, o botão "Conhecer agora" e um cartão para cada serviço com um exemplo desenhado (`src/styles/pecas.css`). A página do botão é `como-trabalhamos/` (texto, `pagina.css` e `pagina.js` nessa pasta; só em português).
6. **Faixa "Feito pela Dalas"**: leva à página de projetos (`projetos/`), que tem a vitrine em grade, cada site numa moldura de navegador com nome e tipo (no celular, um carrossel). Os vídeos só tocam na tela.
7. **Vídeos de clientes** (`#depoimentos`): destaque da Sigemec com celular flutuante (vídeo em pé preenche melhor) e janela "o que criamos", vitrine de vídeos em 16:9 e a chamada do Grupo Kairos com medalhão 3D. Tudo em "Em breve": coloque o caminho de cada vídeo em `data-video` no `index.html` (arquivos em `public/media/clientes/`), e troque nome, empresa e foto. Código em `src/modules/vitrine.js`.
8. **Serra Gaúcha** (`#serra`): cartão de até 1180px com a Catedral de Pedra (`public/images/canela/catedral.webp`), sem letreiro, e o botão animado do diagnóstico. Projetos, empresas e depoimentos ficam em `.claro` (branco com ondas azuis, em CSS); o Grupo Kairos usa as fitas em movimento de `src/modules/seda.js`. O cabeçalho não tem fundo: `src/modules/nav.js` troca o nome para azul sobre as partes brancas.
9. **Quem cuida da sua conta**: Ryan Dalatea (CEO da Dalas Marketing) e Gustavo Licks (fundador da Kairos Growth), cada um num cartão com foto, mostradores girando, função e contato.
10. **Grupo Kairos**: as duas empresas lado a lado, cada uma com o próprio site rolando em vídeo, e um botão para a página própria do grupo (`grupo/`) (`public/media/grupo/`), o logo, o fundador e o link. Para atualizar os vídeos, grave de novo a página da Kairos (kairosgrowthbr.com/sites) e a da Dalas.
11. **Chamada final** com fumaça sedosa em WebGL e mostradores girando, de ponta a ponta e com a altura da tela (guardada em `secoes-salvas/`).
12. **Dúvidas**: cinco perguntas, com link para o WhatsApp.
13. **Rodapé** com contato, selo "Uma empresa do Grupo Kairos" e links da Kairos.

## Idiomas

Português na raiz, inglês em `/en/` e espanhol em `/es/`, com o seletor (globo · PT · EN · ES) no cabeçalho, também no celular. As páginas em inglês e espanhol são geradas na build por `scripts/i18n-pages.mjs` a partir de `src/i18n/en.json` e `src/i18n/es.json`; o diagnóstico, a conversa do CRM e a mensagem do WhatsApp usam os mesmos dicionários via `src/i18n.js`. Para mudar um texto: altere no `index.html` e a mesma chave nos dois dicionários (sem tradução, aparece o português).

## Onde editar

| O quê | Onde |
| --- | --- |
| WhatsApp, e-mail, Instagram | `src/config.js` |
| Textos de todas as seções | `index.html` |
| Traduções (inglês e espanhol) | `src/i18n/en.json` e `src/i18n/es.json` (a chave é o texto em português) |
| Perguntas do diagnóstico | `src/modules/diag.js` (`STEPS`) |
| Conversa e pipeline da seção ao vivo | `src/modules/crm-live.js` (`SCENES`) e `index.html` (`#pipe`) |
| Cores, tipografia, espaçamentos | `src/styles/main.css` (bloco `:root`) |
| Logo (asa) e monograma da Kairos | `public/images/brand/` |
| Fotos da equipe | `public/images/team/ryan.jpg` e `gustavo.jpg` (quadradas; sem a foto, aparecem as iniciais) |
| Telas dos projetos (capas do mural) | `public/images/work/` |
| Sites de demonstração, CRM e a cópia do site da Cento&Cinco | `public/demos/<nome>/index.html` |
| Favicon e imagem de compartilhamento | `public/favicon.png`, `public/og.jpg` |

## Performance

Scroll nativo. No celular não há grão de filme, desfoque atrás do menu nem paralaxe no mural. O vídeo da abertura e as faíscas da roda param fora da tela. Ilustrações dos serviços e a conversa ao vivo pausam fora da tela, a fumaça final roda em resolução baixa a 30 quadros por segundo. `prefers-reduced-motion` respeitado.

## Versões guardadas

- `versao-filme-lobo`: a versão anterior a esta, com a tira de filme do lobo, as telas do CRM em 3D e o audiovisual nos serviços.
- `v2-crm-sites`: a versão com os sites de exemplo e o Dalas CRM integrados ao site do lobo.
- `versao-kairos`: a primeira versão no estilo Kairos (site comum x site Dalas, relógio de bolso, cliente que esfriou, tempestade).
- `versao-lobo`: o site anterior, com o lobo na abertura, CRM e sites de exemplo.
- `versao-anterior`: a versão antes dessa.

A logo animada em vídeo (quadrado e vertical) está em `secoes-salvas/logo-animada/`.

Para voltar a uma delas: `git checkout versao-lobo`, ou peça que ela seja restaurada na `main`.

## Páginas próprias

- **Projetos** (`public/projetos/index.html`): a vitrine em grade, com os vídeos. O botão "Ver projetos" do topo e o item do menu levam para ela. É uma página solta, sem build, pt-BR.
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
