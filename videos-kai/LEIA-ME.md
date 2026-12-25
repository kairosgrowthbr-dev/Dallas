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
