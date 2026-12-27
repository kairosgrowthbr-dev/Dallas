# Novela de frutas: como a série é feita

Este arquivo vale mais que o `ROTEIRO.md` onde os dois discordarem.

## O que o dono decidiu (27/12/2026)

- A série segue o visual da Parte 1. O 3D feito em Blender foi descartado e está em `3d/`, só de histórico.
- As vozes saem da Vibi (1 milhão de créditos). A Vibi só entrega voz: não faz imagem nem vídeo.
- Nenhum crédito do ElevenLabs em imagem ou vídeo sem um sim dele com o custo na frente.
- Sem arroba, marca d'água ou nome de canal em cima do vídeo.
- Voz com emoção, forte e natural. Fala reta é regravada.
- Legenda e zoom como nas referências dele.

## Referências estudadas

| Vídeo | O que serve |
|---|---|
| ZStFUv8Lw (é a única das quatro com legenda) | uma palavra por vez, branca, minúscula, negrito, sombra macia, sem caixa, centro a 78% da altura |
| ZStFUT77W | a câmera chega devagar, sem tranco, em cenas de cerca de 20 s |
| ZStFUokAy | voz que sobe e desce muito (21 semitons) e volume alto |
| ZStFUo6bB | pele, roupa e fundo com textura, luz de um lado só |

O zoom foi avaliado de olho, não medido.

## Vozes fixas (Vibi, `eleven_v4`, estabilidade 0,15)

| Personagem | Voz |
|---|---|
| Beto, abacate | Marco jr |
| Seu Magno, melancia | Eder |
| Mô, morango | Rebeca |
| Mamão | Marcelo |

A emoção vai entre colchetes, em inglês, antes da frase.

## As partes

1. **Demitido por gravar este vídeo** (40 s): `plano-parte1b.json` + `casa_voz.py`.
2. **A fofoca** (38 s): `plano-p2.py` + pasta `parte2/`. Mô e Mamão fofocam, a loja está vazia, Beto passa de 1 milhão, Mô se demite, o patrão fica devendo e liga para o Beto.
3. **A proposta**: a escrever.
4. **O troco**: a escrever.

## Como uma parte nova é feita sem gerar vídeo novo

- `parte2/casa.py`: escolhe, quadro a quadro, o ponto do clipe antigo cuja boca combina com a voz nova.
- `parte2/boneco.py`: dá boca, piscada, cabeça e câmera a uma imagem parada.
- `parte2/efeitos.py`: troca o valor da testa, faz a noite com raio e os avisos de curtida.
- `edita.py`: monta tudo, com legenda, zoom, som e música.
- `mede.py`: ouve as falas, confere as palavras e mede quanto a voz varia.

Os clipes, as vozes e as músicas não estão no repositório. As pastas dentro dos scripts são as da sessão de trabalho.

## Limite

Sem vídeo novo, só dá para usar os lugares e os personagens que já existem. Cenário novo, como a loja lotada, pede gerador pago ou outra imagem.
