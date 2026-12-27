# Novela de frutas: série em 3D feita pelo Claude

> **Descartado pelo dono em 27/12/2026** ("ficou horrível"). A série segue o visual da Parte 1. Veja `../SERIE.md`. Isto fica só de histórico.

Este arquivo vale mais que o `ROTEIRO.md` antigo onde os dois discordarem.

## Regra do dono (26/12/2026)

- Vídeo, imagem, música e efeito são feitos só pelo Claude. O ElevenLabs serve só para voz.
- A chamada "Chame Ryan Dalatea" foi cancelada. Nenhuma parte usa.

## A série: 4 partes

1. **Demitido por gravar vídeo** (40 s): `plano-parte1b.json`. As cenas vieram de gerador, antes da regra.
2. **A fofoca** (50 s): `3d/parte2.py` e `plano-parte2.py`. Toda em 3D.
3. **A proposta**: Magno pede ajuda, recusa dar metade da loja e cai no golpe do guru.
4. **O troco**: Magno aceita, os dois gravam, a loja lota e a dívida é quitada.

## Como fazer uma parte

1. `falas.py` corta as falas e mede o tempo de cada palavra.
2. `3d/` tem o motor em Blender (bpy): `fruta.py` (rostos), `corpo.py` (corpo, roupa, mãos, iPhone, MacBook), `anima.py` (fala, emoção, gesto), `cenarios.py` (lugares) e `roda.py` (renderiza por blocos e continua de onde parou).
3. Teste: `run.sh parte2 "p2_01" teste 2 .15,.5,.9`. Final: `LARG=576 QPS=12 run.sh parte2 "p2_01" final 1`, em quatro processos.
4. `plano-parteN.py` escreve o plano e `edita.py` monta com legenda, zoom, som e música.

As pastas dentro dos scripts apontam para a área de trabalho da sessão. Ajuste `AQUI` em `roda.py` e o caminho em `run.sh`.
