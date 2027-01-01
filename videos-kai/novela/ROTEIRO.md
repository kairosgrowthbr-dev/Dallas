# Novela de frutas: "O patrão riu do vídeo dele"

> Vale o `SERIE.md` onde os dois discordarem.

> Atenção: desde 26/12 vale o `SERIE-3D.md`. A chamada "Chame Ryan Dalatea" foi cancelada, a série tem 4 partes e as cenas são feitas só pelo Claude, em 3D. O texto abaixo fica como registro.

Série em 5 partes. O formato foi estudado em `ESTUDO-DA-REFERENCIA.md`. História, personagens, vozes e trilha são próprios.

## Regras da série

- Parte 1 com 40 a 50 s. Partes 2 a 5 com 50 a 60 s.
- Toda parte abre com o selo "parte N" e uma frase de gancho.
- Toda parte termina com um personagem olhando para a câmera e dizendo: "Quer aprender a fazer vídeos assim? Chame Ryan Dalatea agora mesmo."
- Depois vem o cartão final: "continua..." e "comente PARTE N+1".
- Cada parte termina num gancho, para a pessoa pedir a próxima.
- Edição: zoom nas falas, impacto nas palavras fortes, suspense antes da virada, tela dividida com um rindo e o outro chorando, cartão de passagem de tempo e som de fundo em todo lugar.

## Personagens

| Quem | Fruta | Roupa | Etiqueta na testa | Voz (biblioteca do ElevenLabs) |
|---|---|---|---|---|
| Beto, o funcionário | Abacate | Polo azul-marinho e avental no mercado; camiseta cinza em casa | "-R$ 1.800" vermelha, "R$ 12K" verde, "R$ 80K", "R$ 300K", "R$ 5M" dourada com coroa | Lucas (`7lu3ze7orhWaNeSPowWx`) |
| Seu Magno, o patrão | Melancia | Terno preto de três peças, gravata vinho | "R$ 40M" dourada com coroa, depois "R$ 31M", "R$ 12M", "R$ 2M", "R$ 200K" vermelha, e de volta a "R$ 40M" | Miguel (`CnEjAO8AoeKlqOCv9Ink`) |
| Mô, a colega | Morango | Uniforme do mercado | "R$ 3K" | Ana Alice (`ORgG8rwdAiMYRug8RJwR`), a confirmar no primeiro teste |
| Mamão, o colega | Mamão | Uniforme do mercado | "R$ 5K" | escolher na biblioteca |
| Seu Nanico, o guru | Banana | Óculos escuros, corrente dourada | "R$ ???" | escolher na biblioteca |
| Gerente do banco | Limão | Terno cinza, pasta | sem etiqueta | escolher na biblioteca |

Nenhuma voz é clonada. Cada personagem usa sempre a mesma voz da biblioteca.

## Parte 1: "A demissão" (pronta, 42 s)

Plano de corte: `plano-parte1.json`. Mesma edição com as vozes do gerador de vídeo: `plano-parte1-voz-original.json`.

| # | Na tela | Clipe | Quadro | Fala | Edição |
|---|---|---|---|---|---|
| 1 | 2,9 s | c1 | Corredor do mercado, os dois de corpo inteiro | Magno: "Larga esse celular! Te pago pra trabalhar!" | Selo "parte 1 · demitido por gravar vídeo", impacto em "celular" e "trabalhar", sai em zoom |
| 2 | 3,6 s | c2 | Close do Beto com o iPhone | Beto: "Mas patrão, esse vídeo vai lotar a loja!" | Zoom 1,25 colado à esquerda (esconde um intruso na borda), sai em chicote |
| 3 | 3,8 s | c3 | Close do Magno apontando | Magno: "Vídeo não paga a conta, rapaz. Tá demitido!" | Suspense antes de "tá demitido", soco de zoom e impacto em "demitido", sai em clarão |
| 4 | 2,3 s | c3b + c4 | Tela dividida | (risada do Magno) | Em cima o patrão rindo, embaixo o Beto chorando |
| 5 | 3,0 s | c4 | Beto na porta com a caixa, fim de tarde | Beto: "Um dia o senhor ainda vai precisar de mim." | Impacto em "mim", escurece |
| 6 | 1,2 s | cartão | Preto | "naquela noite..." | Trovão |
| 7 | 3,7 s | c6 | Quarto à noite, luz do iPhone no rosto | Beto: "Sem emprego, sem dinheiro... só me resta postar." | Chuva, impacto em "postar" |
| 8 | 3,0 s | c6 | O dedo chega no botão | (sem fala) | Câmera lenta, escurece em volta, batimento, subida de som, clarão no toque |
| 9 | 1,2 s | cartão | Preto | "no dia seguinte..." | |
| 10 | 5,5 s | c7 | Manhã, Beto na cama, etiqueta "R$ 12K" | Beto: "Dois milhões de visualizações?! E doze mil reais numa noite?!" | "2 milhões" e "12 mil" em destaque, toques de notificação, passarinhos |
| 11 | 1,3 s | c8 | Escritório, MacBook aberto | Magno: "Não é possível!" | Impacto em "possível" |
| 12 | 1,0 s | c8 | Corte seco para o rosto | Magno: "É o Beto?!" | Pulo de corte com zoom 1,8 e pancada; tira 1,6 s em que o gerador inventou uma fala |
| 13 | 6,5 s | c9 | Beto na cama, olha para a câmera | Beto: "Quer aprender a fazer vídeos assim? Chame Ryan Dalatea agora mesmo." | "Ryan Dalatea" em destaque, piscada com o iPhone no fim |
| 14 | 3,0 s | cartão final | Fundo borrado | "continua...", "comente PARTE 2", "quer aprender? chame Ryan Dalatea" | |

## Parte 2: "A fofoca" (a gerar, cerca de 52 s gerados)

| # | Gerar | Quadro | Fala |
|---|---|---|---|
| 1 | 6 s | Caixa do mercado, Mô cochicha no ouvido do Mamão (imagem já feita) | Mô: "Ficou sabendo? O Beto que o patrão demitiu viralizou!" |
| 2 | 4 s | Close do Mamão de olhos arregalados | Mamão: "Mentira! E a loja aqui, vazia assim..." |
| 3 | 6 s | Corredor vazio, Magno sozinho, etiqueta "R$ 31M" | Magno: "Cadê os clientes dessa loja?" |
| 4 | 6 s | Quarto do Beto virou estúdio: ring light, tripé, iPhone; etiqueta "R$ 80K" | Beto: "Dia dois sem patrão. Bora gravar mais um!" |
| 5 | edição | Tela dividida: Beto rindo, Magno olhando a loja vazia | |
| 6 | 6 s | Escritório, Magno vê o vídeo do Beto no MacBook | Magno: "Esse abacate tá ganhando mais que eu?!" |
| 7 | 6 s | Balcão, Mô entrega o avental | Mô: "Patrão, eu me demito. Vou trabalhar com o Beto." |
| 8 | 4 s | Loja escura à noite, etiqueta "R$ 12M" | Magno: "Até a Mô me largou..." |
| 9 | 6 s | Noite de chuva, Magno de guarda-chuva toca a campainha; a porta abre | Beto: "Patrão?!" |
| 10 | 8 s | Mô no estúdio do Beto, olhando para a câmera | Mô: a chamada do Ryan |

Gancho do fim: o patrão na porta do Beto.

## Parte 3: "A proposta" (a gerar, cerca de 50 s gerados)

| # | Gerar | Quadro | Fala |
|---|---|---|---|
| 1 | 4 s | Porta da casa, chuva | Beto: "Patrão?! O que o senhor quer aqui?" |
| 2 | 6 s | Magno molhado, de cabeça baixa | Magno: "Beto... me ensina a fazer esses vídeos?" |
| 3 | 4 s | Estúdio, Beto senta e cruza os braços; etiqueta "R$ 300K" | Beto: "Ensino. Mas agora a conversa é outra." |
| 4 | 4 s | Close do Magno | Magno: "Quanto você quer?" |
| 5 | 4 s | Close do Beto, suspense antes da fala | Beto: "Metade da loja." |
| 6 | 6 s | Magno levanta rindo | Magno: "Metade?! Nem morto! Eu acho outro!" |
| 7 | edição | Tela dividida: Magno rindo, Beto calmo com o café | |
| 8 | 4 s | Mô ao lado do Beto | Mô: "Ele vai voltar, Beto?" |
| 9 | 4 s | Close do Beto | Beto: "Vai. E vai voltar pedindo." |
| 10 | 6 s | Escritório, MacBook com o anúncio de um guru de óculos escuros | Magno: "Achei! Esse guru cobra só dez mil!" |
| 11 | 8 s | Magno olha para a câmera, sem jeito | Magno: a chamada do Ryan |

Gancho do fim: o patrão vai contratar o guru errado.

## Parte 4: "O guru" (a gerar, cerca de 50 s gerados)

| # | Gerar | Quadro | Fala |
|---|---|---|---|
| 1 | 6 s | Mercado, Seu Nanico grava com o celular | Nanico: "Dança, patrão! Dancinha sempre viraliza!" |
| 2 | 4 s | Magno dançando sem jeito, loja vazia | Magno: "Isso vai mesmo trazer cliente?" |
| 3 | 6 s | Escritório, MacBook mostra 12 visualizações | Magno: "Doze visualizações?! Eu paguei dez mil!" |
| 4 | 6 s | Nanico na porta, com a mala | Nanico: "Faz parte, patrão. O algoritmo é assim." |
| 5 | 4 s | Magno chorando na loja vazia, etiqueta "R$ 200K" vermelha | Magno: "Perdi tudo..." |
| 6 | 6 s | Estúdio, Beto e Mô veem a dancinha no iPhone | Beto: "Olha a dancinha do patrão!" |
| 7 | edição | Tela dividida invertida: Beto rindo, Magno chorando | |
| 8 | 6 s | Mamão chega correndo no estúdio | Mamão: "Beto! O banco vai tomar a loja amanhã!" |
| 9 | 4 s | Beto para de rir | Beto: "Amanhã? Então chegou a hora." |
| 10 | 8 s | Mamão olha para a câmera | Mamão: a chamada do Ryan |

Gancho do fim: o banco e a decisão do Beto.

## Parte 5: "O troco" (a gerar, cerca de 48 s gerados)

| # | Gerar | Quadro | Fala |
|---|---|---|---|
| 1 | 4 s | Porta do mercado fechada, o gerente cola o aviso | Gerente: "O senhor tem até meio-dia." |
| 2 | 6 s | Magno diante do Beto | Magno: "Beto... eu aceito. Metade da loja é sua." |
| 3 | 6 s | Beto estende a mão | Beto: "Fechado, sócio. Agora segura o celular." |
| 4 | 4 s | Beto grava o Magno no corredor, ring light | Beto: "Gravando em três, dois, um!" |
| 5 | 4 s | Noite, os dois olhando o iPhone | Magno: "Cinco milhões de visualizações?!" |
| 6 | 6 s | Manhã, fila de frutas na porta do mercado | Mô: "Patrão, a fila tá dobrando a esquina!" |
| 7 | 4 s | O gerente rasga o aviso | Gerente: "Dívida quitada. Parabéns." |
| 8 | 6 s | Magno abraça o Beto; etiquetas "R$ 40M" e "R$ 5M" com coroa | Magno: "Eu nunca mais rio de vídeo nenhum." |
| 9 | edição | Tela dividida: agora os dois rindo | |
| 10 | 8 s | Os dois lado a lado, Beto olha para a câmera | Beto: a chamada do Ryan |

Cartão final: "fim" e "comente qual novela você quer ver".

## Como cada cena é gerada

1. Imagem inicial da cena no Nano Banana Pro (`gemini-3-pro-image`, 9:16, 2K), ligada à imagem da cena 1 da Parte 1, que é a referência dos personagens.
2. Vídeo no Veo 3.1 Fast (`veo-3.1-fast-generate-001`) a partir dessa imagem, 9:16, 1080p, 4, 6 ou 8 s, com som. Sai em 1080x1920 a 24 quadros.
3. Voz fixa: um nó Sandbox tira o som dos clipes do mesmo personagem e junta num áudio só; um nó Voice Changer (`eleven_voice_changer_v2`) troca a voz pela voz fixa. O áudio volta com o mesmo tempo, então o lábio continua batendo.
4. Edição com `edita.py` (abaixo).

Texto base que vai em toda cena:

> High-end 3D animated feature film look, path-traced global illumination, ray-traced reflections, volumetric light rays with dust, shallow depth of field, subsurface scattering on fruit skin, micro-detailed textures, warm cinematic color grade. Characters are anthropomorphic fruit-headed people with human bodies. Keep each character's head, wardrobe and forehead label exactly as in the start frame. Dialogue in Brazilian Portuguese, natural fast delivery, lips in sync. Ambient sound only, no music, no subtitles.

Pedido negativo usado: `human person, real human face, over-the-shoulder figure, extra characters, subtitles, captions, watermark, text overlay, forehead label disappearing, music`.

### O que aprendi gerando

- Até 2 palavras por segundo: 8 palavras em 4 s, 12 em 6 s, 16 em 8 s. Acima disso a fala atropela ou é cortada.
- Um só personagem fala por clipe.
- Nunca escrever "alguém fora do quadro": o gerador põe uma pessoa de verdade na borda. Escrever "No other character enters the frame".
- Escrever "the glowing forehead label stays attached and clearly visible for the entire clip". Mesmo assim a etiqueta pode sumir no último meio segundo: cortar antes.
- A vida do fundo precisa estar escrita: carros passando, luzes, chuva na janela, poeira na luz, passarinhos, vapor.
- "Phone buzzing nonstop" fez o gerador desenhar faíscas no celular. Evitar.
- Numa pausa longa o gerador pode inventar uma fala. Deixar pouca pausa no texto e cortar na edição.
- A troca de voz transforma ruído de fundo em som de voz. Usar a voz trocada só no trecho da fala.
- O link de baixar o vídeo só funciona inteiro, com a parte `response-content-disposition`.

## Edição

`edita.py plano.json saida.mp4 [--sem-musica-tambem]` lê os clipes de `clipes/` e os efeitos de `sfx/`.

- Cena `clipe`: `v` (trecho da imagem), `a` (trecho do som), `som` (áudio com a voz fixa), `vel` (câmera lenta), `zoom`, `cx`, `cy`, `socos` (soco de zoom), `tremor`, `flash`, `suspense`, `entra` e `sai` (`corte`, `zoom`, `chicote`, `flash`, `preto`), `palavras`, `sfx`, `sons`.
- Palavra com marca 1: forte (amarela, maior, tremor, clarão e pancada). Marca 2: igual, mas mantém o texto como foi escrito ("Ryan Dalatea", "2 milhões"). Marca 3: só amarela.
- Outras cenas: `dividido` (tela dividida), `cartao` (passagem de tempo), `final` (cartão final), `foto`.
- Som: cada fala é nivelada para o mesmo volume, a música abaixa sozinha durante a fala, e o arquivo sai em -16 LUFS com limitador.
- `sfx.py` cria os efeitos (pancada, batida, chicote, subida, batimento, grave, vibração, notificação, toque, chuva, trovão). `ambiente.py` cria o som de fundo de cada lugar (loja, rua, manhã, escritório). Tudo é feito por conta, sem arquivo de terceiros.
- `ouve.py` transcreve um clipe e dá o tempo de cada palavra, para montar as legendas.
- Letras: Montserrat 700 e 800 (licença aberta), em `fontes/`. Vêm do pacote `@expo-google-fonts/montserrat`.

### Música

A trilha é própria, feita no ElevenLabs Music (instrumental, 130 bpm, clima de suspense de novela, 50 s). Ela é o tema da série e é reaproveitada nas outras partes. O som de outro criador não entra no arquivo: em Reels e Shorts isso pode silenciar o vídeo. Para usar um som do TikTok, publicar a versão sem música e tocar em "Usar este som" dentro do aplicativo.

## Custo real (ElevenLabs, 26/12)

| Item | Créditos |
|---|---|
| Imagem inicial 2K | 914 |
| Vídeo Veo 3.1 Fast 1080p | 454,5 por segundo (4 s: 1.818; 6 s: 2.727; 8 s: 3.636) |
| Troca de voz | cerca de 8,3 por segundo de áudio |
| Trilha de 50 s | 375 |

A Parte 1 custou cerca de 29,6 mil créditos, contando o teste de 3 cenas e uma imagem guardada para a Parte 2.

Cada parte seguinte: cerca de 50 s gerados (23 mil), 8 imagens (7 mil), vozes (500) e folga para refazer uma cena (3,6 mil). Total perto de 34 mil créditos por parte, 136 mil para as quatro.

O plano atual dá 78,8 mil créditos por mês. Cabem duas partes por ciclo.

Regra: gerar vídeo gasta crédito. Cada parte só é gerada com o sim do dono.
