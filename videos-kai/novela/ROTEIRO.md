# Novela de frutas: "O patrão riu do vídeo dele"

Formato estudado em `ESTUDO-DA-REFERENCIA.md`. História, personagens e vozes são próprios.

## Personagens

| Quem | Fruta | Roupa | Etiqueta |
|---|---|---|---|
| Beto, o funcionário | Abacate | Polo azul-marinho e avental; depois jaqueta preta | "-R$ 1.800" vermelha, depois "R$ 12K", depois "R$ 5M" dourada com coroa |
| Seu Magno, o patrão | Melancia | Terno preto de três peças, gravata vinho | "R$ 40M" dourada com coroa, depois "R$ 2M" |
| Mô e Mamão, as colegas | Morango e mamão | Uniforme do mercado | "R$ 3K" e "R$ 5K" |

## Cenas

| # | Segundos gerados | Lugar e quadro | Fala |
|---|---|---|---|
| 1 | 4 | Corredor do mercado, os dois de corpo inteiro, fim de tarde | Magno: "Larga esse celular! Eu te pago pra trabalhar, não pra gravar vídeo!" |
| 2 | 4 | Close do Beto com o iPhone na mão | Beto: "Mas patrão, esse vídeo vai lotar a loja!" |
| 3 | 4 | Close do Magno, rindo e apontando | Magno: "Vídeo não paga conta, rapaz. Tá demitido!" |
| 4 | 4 | Beto sai do mercado com uma caixa, olha para trás | Beto: "Um dia ele ainda vai precisar de mim." (escurece) |
| 5 | 4 | Quarto simples à noite, luz do iPhone no rosto, dedo em "Publicar" | Beto: "Seja o que Deus quiser." |
| 6 | 4 | Manhã, iPhone vibrando na cômoda, Beto acorda; etiqueta vira "R$ 12K" | Beto: "Dois milhões de visualizações?!" |
| 7 | 8 | Estoque do mercado, Mô cochicha no ouvido do Mamão | Mô: "Ficou sabendo? O Beto que o patrão demitiu viralizou!" Mamão: "Mentira! E a loja aqui, vazia desse jeito…" |
| 8 | 4 | Magno sozinho no mercado vazio; etiqueta "R$ 2M" | Magno: "Cadê os clientes dessa loja?" |
| 9 | 4 | Escritório à noite, MacBook aberto, luz da tela no rosto | Magno: "Não é possível… é o Beto?!" (escurece) |
| 10 | 6 | Estúdio do Beto: ring light, câmera, MacBook; Magno entra de cabeça baixa | Magno: "Beto… me ensina a fazer esses vídeos?" |
| 11 | 4 | Close do Beto de jaqueta, etiqueta "R$ 5M" com coroa | Beto: "Ensino, patrão. Mas agora a conversa é outra." |
| 12 | 6 | Os dois na mesa | Magno: "Quanto você quer?" Beto: "Metade da loja." |
| 13 | 6 | Close do Beto, que vira e olha para a câmera | Beto: "Quer aprender a fazer vídeos assim? Chame Ryan Dalatea agora mesmo." |
| fim | 0 | Cartão preto feito na montagem | "Chame o Ryan Dalatea" |

Total gerado: 62 s. Na tela ficam de 52 a 56 s depois dos cortes.

## Como cada cena é gerada

1. Imagem inicial da cena no Nano Banana Pro (`gemini-3-pro-image`, 9:16, 2K), usando a imagem da cena 1 como referência dos personagens.
2. Vídeo no Veo 3.1 a partir dessa imagem (`start_frame`), 9:16, 1080p, com a fala entre aspas em português do Brasil, som ambiente e sem música.
3. Voz: uma voz fixa da biblioteca do ElevenLabs por personagem, trocada por cima da fala gerada, para a voz não mudar de cena para cena. Nenhuma voz é clonada.
4. Montagem: corte na fala, escurecer entre os atos, legenda de uma palavra por vez (Montserrat em negrito, branca, sombra suave, a 78% da altura), volume em -16 LUFS.

Texto base que vai em toda cena:

> High-end 3D animated feature film look, path-traced global illumination, ray-traced reflections, volumetric light rays with dust, shallow depth of field, subsurface scattering on fruit skin, micro-detailed textures, warm cinematic color grade. Characters are anthropomorphic fruit-headed people with human bodies. Keep each character's head, wardrobe and forehead label exactly as in the start frame. Dialogue in Brazilian Portuguese, natural fast delivery, lips in sync. Ambient sound only, no music, no subtitles.

Exemplo, cena 2:

> Close-up, eye level, slow push-in. Beto, the avocado-headed young supermarket employee in a navy polo and dark apron, holds his titanium iPhone Pro against his chest and pleads, eyebrows raised. He says: "Mas patrão, esse vídeo vai lotar a loja!" Supermarket aisle at golden hour behind him, soft bokeh. Ambient sound: distant store hum, a faint checkout beep.

## Custo estimado (ElevenLabs, 26/12)

Preço por cena de 8 s em 1080p, pela estimativa da própria ferramenta:

| Gerador | Créditos | Dólar |
|---|---|---|
| Veo 3.1 Lite | 3.878 | 0,78 |
| Veo 3.1 Fast | 7.272 | 1,45 |
| Veo 3.1 completo | 19.392 | 3,88 |
| Seedance 2.5 | 50.123 | 10,02 |

Uma imagem inicial custou 609 créditos (a estimativa era 1.218).

Vídeo inteiro (62 s gerados, 12 imagens e folga para refazer 3 cenas):

| Qualidade | Créditos | Dólar |
|---|---|---|
| Lite | cerca de 44 mil | cerca de 9 |
| Fast (recomendado) | cerca de 75 mil | cerca de 15 |
| Completo | cerca de 187 mil | cerca de 37 |

Regra: vídeo só é gerado com o sim do dono, porque gasta crédito.
