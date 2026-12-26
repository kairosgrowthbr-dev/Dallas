# Vídeos do Kai

O motor que desenha e grava os vídeos dos canais, quadro a quadro (1080x1920, 30 por segundo).

- `roteiros.json`: as falas de cada vídeo (v1 a v4). O v4 (debate) tem roteiro, mas ainda não tem cenas.
- `som.py vN`: grava a voz, mede o tempo de cada palavra e monta o som (voz, música e efeitos de `sfx.json`).
- `motor.js`: os personagens (Kai e Léo), a legenda, os cartões e os ícones.
- `v1.js`, `v2.js`, `v3.js`: as cenas de cada vídeo.
- `pagina.html` e `grava.mjs vN`: abre as cenas no navegador, tira um quadro por vez e junta com o som.
- `foto.mjs vN saida t1 t2 ...`: tira quadros soltos para conferir.

Para rodar em outra máquina: `npm install` nesta pasta (fontes), ajuste os caminhos no alto de `som.py` (modelos de voz) e sirva a pasta em `http://127.0.0.1:4777`.

Regras: o Kai é o mesmo em todos os vídeos. Mascote de outra marca não é copiado. Nada é postado sem o sim do dono.

## Mudanças de 25/12 (segunda versão)

- Voz: cada fala é gerada por `gera-voz.py` (Chatterbox Multilingual, em ambiente Python 3.11 próprio) e guardada em `cb/`; `som.py` só apara, mede as palavras e confere o que se ouve. O campo `fala` do roteiro guarda como a frase é dita quando difere da legenda.
- Legenda: uma palavra por vez, minúscula, em etiqueta de papel colorido; título em tira de papel claro. Fonte Nunito 900.
- Efeitos ligados aos sons (`efeitos`, `tremor`), cartões que flutuam, fundo com raios.
- Personagens próprios novos: Léo redesenhado, Lara (laranja, em blocos) e Blu (robô azul). `v4.js` é o vídeo de debate.

## Mudanças de 25/12 (terceira versão): vozes do ElevenLabs

- As vozes agora vêm do ElevenLabs (modelo `eleven_v4`, vozes da biblioteca em português do Brasil): Kai usa "Gabriel - Shorts & Reels", Léo usa "Will", Lara usa "Ana Alice" e Blu usa "Lucas - Social Media Voice".
- Gera-se uma gravação longa por personagem em cada vídeo, com as falas separadas por `[pause]` e a emoção entre colchetes (`[excited]`, `[sarcastic]`...). Assim a voz fica igual do começo ao fim.
- `corta-voz.py v1:kai v2:dono ...` corta cada gravação longa em uma fala por arquivo (`cb/<chave>.wav`), no ponto mais silencioso entre duas falas.
- `som.py` acelera a fala só 6% (antes 13%), para a voz ficar natural: os vídeos ficam entre 166 e 182 palavras por minuto.
- Nenhuma voz é clonada de outra pessoa.

## Mudanças de 25/12 (quarta versão): visual 3D e legenda cinética

- O personagem laranja passa a se chamar "Claude" nos vídeos (etiqueta de nome e fala do Léo). O desenho continua próprio; não é o mascote oficial da Anthropic, e o canal deve dizer que não é oficial.
- Legenda: frase curta (até 3 palavras) em maiúsculas, fonte Lilita One, com contorno, volume 3D e degradê. Cada palavra cai quando é dita; a palavra da vez cresce, acende na cor de quem fala e ganha brilho.
- Cartões (`cx`) viram placas 3D: têm espessura, giram de leve, entram tombando, com vidro e borda de luz. O celular também gira e tem lateral.
- Fundo (`fundo`) com chão de grade em perspectiva que corre para a câmera, linha de horizonte, feixes de luz e partículas em profundidade. `chao: 0` tira o chão. `tema(cor)` define a cor de luz quando o vídeo não usa `fundo`.
- `numerao("1", t, t0, {cor})`: número gigante em 3D que vem girando, bate na tela e sobe (usado em "Erro 1, 2, 3").
- `tx(..., { f: "D" })`: título de destaque em 3D, na mesma letra da legenda.
- `faixa` e `nome` viram placas de vidro escuro com borda de luz; "Erro 2 de 3" mostra três marcadores.
- `camera`: balanço leve em 3D, soco nos impactos e chicotada com borrão nas trocas de cena. `giro: 0, whip: 0` desliga quando o fundo está dentro da câmera (caso do `v2.js`).
- `efeitos`: anéis com separação de cor, risco de lente, faíscas, falha de imagem e vinheta.
- Sons novos em `som.py`: `impacto`, `whoosh`, `brilho` e `glitch`, marcados em `sfx.json`.
- Fontes novas na pasta: `@fontsource/lilita-one` e `@fontsource/unbounded` (instale com `npm install`).

## Mudanças de 25/12 (quinta versão): visual limpo, na base da referência nova

O dono mandou uma gravação de tela como referência e pediu a legenda e as letras nessa base. O que mudou no motor:

- Letra: tudo passa para a Inter Tight (títulos, números e textos dos cartões). Na página, os nomes antigos de fonte (`Nunito`, `Figtree`) apontam para os arquivos da Inter Tight, então as cenas não precisaram mudar.
- Legenda (`legenda`): letra fina no alto, frase de até 3 palavras. A palavra chega borrada e sobe, fica branca enquanto é dita e cinza depois. Fim de frase e número ganham uma caixa de seleção com alças. A frase se centra de novo a cada palavra (a largura é medida num canvas).
- Marca (`marca`): um orbe de luz que pulsa com a voz, com dois arcos em órbita. É desenho próprio; o logo oficial de outra marca não entra.
- Marcador (`faixa`): pílula clara embaixo da marca, com círculo na cor do vídeo e marcadores de "N de M".
- Número (`numerao`): número grande e limpo que sobe de dentro de uma janela, com um anel que se desenha em volta e depois encolhe para o marcador.
- Título de destaque (`tx` com `f: "D"`): letra pesada com um eco de contorno atrás.
- Fundo (`fundo`): palco quase preto com luz quente embaixo e poeira no ar. O chão de grade só aparece com `chao`.
- Cartões, celular e efeitos ficaram mais discretos: fio de luz na borda, anel fino, poucos confetes.
- Personagem (`kai`): redesenhado. Bloco fosco de cantos redondos, com antena de luz, olhos redondos com brilho, braços curtos e dois pés. É desenho próprio: fica na mesma família de boneco 3D fosco da referência, sem copiar o mascote de outra marca (uma primeira tentativa em forma de gota foi descartada porque lembrava outro personagem conhecido). Ele olha para o maior cartão do quadro sempre que algo aparece (`doisPassos` desenha o quadro duas vezes: a primeira só descobre o foco).

A versão anterior (letra gorda em 3D) está no commit a25386e.

Este visual é o padrão aprovado pelo dono em 25/12/2026. No painel, o padrão e a parte de cada agente ficam em `lib/estudio/padrao.ts` (repositório kairos-growth). Mudou aqui, mude lá também.

## Pasta `palito/`: vídeo de boneco de palito

Outro formato, com motor próprio: boneco de palito brilhando no escuro, barras douradas e legenda palavra por palavra. Grava em pé (1080x1920) e deitado (1920x1080).

- `palito.js`: o motor (boneco por juntas, barras, câmera, legenda, etiquetas, efeitos). `v5.js`: as cenas de "Ninguém aplaude o seu começo".
- `roteiro5.json`: falas, destaques, marcas de cena e sons. `som5.py v5`: monta voz, música e efeitos.
- `grava5.mjs v5 1080 1920 saida.mp4` grava; `foto5.mjs`, `folha5.py` e `confere.mjs` conferem.
- A narração (`voz5.mp3`, voz de biblioteca do ElevenLabs "Lilson", modelo `eleven_v4`) não vai para o repositório.
- Sirva a pasta em `http://127.0.0.1:4778` antes de gravar.

## Vídeo "Olha pro chão" (pasta `chao/`, 26/12)

História própria, feita a partir da estrutura de um TikTok que o dono mandou (figura branca, cidade à noite, narração grave). O chão onde as pessoas andam é o dinheiro da família; no fim a câmera se afasta e ele aparece como gráfico. A única cor da cena é o dourado do chão, a partir do dia em que se guarda.

- `roteiro.json`: falas, instante de cada uma e o que ganha caixinha (entre asteriscos). `|` separa os grupos da legenda.
- `voz.py`: corta a narração, põe cada fala no seu instante e mede as palavras (`tempo.json`).
- `motor.js`: a conta (R$ 500 por mês, 6% ao ano acima da inflação), a câmera, as pessoas e a legenda. `cenas.js`: quem anda, o cenário, o gráfico e a montagem do quadro.
- `ev.mjs` tira do desenho o instante de cada passo e de cada batida; `som6.py` faz os efeitos em cima disso e mistura (com e sem trilha).
- `grava.sh nome largura altura`: grava em quatro partes ao mesmo tempo. Serve em pé (1080x1920) e deitado (1920x1080).
- `confere-fala.py`: transcreve o som final e compara com o roteiro.
- A pasta não traz a narração nem a trilha. A música comercial usada na referência não entra em arquivo nenhum: o vídeo só foi montado no andamento dela (76,9 batidas por minuto, virada em 81,17 s), para usar o som oficial dentro do aplicativo.

Legenda padrão, medida na referência do dono (valores para 1080 de largura):

- Inter 700, 86 px, uma linha, até 3 palavras; espaço entre palavras de 0,34 do tamanho da letra.
- A palavra chega borrada, de baixo, em cerca de 5 quadros. Dita, fica cinza (47% de branco) quando a próxima chega.
- A linha é centrada a cada palavra nova: desliza para a esquerda em cerca de 8 quadros.
- Palavra-chave: caixinha azul `#5b7cfa` com linha de 3 px e quadradinhos brancos nos cantos. Chega maior e fecha em 5 quadros. A palavra continua branca. Duas palavras-chave juntas dividem a borda.
- Troca de grupo seca, sem desaparecer aos poucos.
- Valores em dinheiro: "R$" em branco, número na cor forte, Inter 800 bem junta. Texto pequeno de apoio em JetBrains Mono.

## Novela de frutas (pasta `novela/`, 26/12)

Formato pedido pelo dono: bonecos 3D com cabeça de fruta, feitos em gerador de vídeo por IA, cena por cena, em série de 5 partes.

- `SERIE-3D.md`: a regra atual (tudo pelo Claude, ElevenLabs só para voz), as 4 partes e como fazer.
- `3d/`: motor 3D em Blender com personagens, cenários e animação.
- `ESTUDO-DA-REFERENCIA.md`: estudo quadro a quadro do vídeo de referência.
- `ROTEIRO.md`: a série inteira dividida em partes e cenas, o modo de gerar, o que aprendi gerando e o custo real.
- `edita.py`: editor (zoom, impacto nas palavras, suspense, transições, tela dividida, cartões, legenda, efeitos e música).
- `sfx.py` e `ambiente.py`: criam os efeitos e os sons de fundo.
- `ouve.py`: tempo de cada palavra de um clipe.
- `plano-parte1.json`: o corte da Parte 1, pronta em 26/12 com 42 s.

Os clipes, a trilha e os vídeos prontos não ficam no repositório. Cada parte só é gerada com o sim do dono.
