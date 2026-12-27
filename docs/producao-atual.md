# Produção atual — por onde começar

Atualizado em 27/12/2026. Este arquivo diz ao Claude (e ao Muse) o que está
na fila, o que já foi aprovado e o que falta. Regras completas em
`docs/contexto-nextplayerstudio.md`; fontes técnicas em
`docs/fontes-agent-skills.md`.

## Fila aprovada por Marcus

### Hoje, 27/12/2026 — 20h: Parte 2 de "Goleiro das luvas do futuro"

- Plano aprovado: primeiro frame já em conflito (goleiro voando, mão nua perto
  da bola, luvas apagadas), título **"DEFENDI O PÊNALTI SEM LUVAS?!"**,
  30–34 segundos, sem tempo morto.
- História: as luvas apagam no pênalti decisivo; ele tira uma luva; o batedor
  muda o chute; ele defende com a mão nua no instinto; o brilho passa para as
  chuteiras dele e cada passo mostra o próximo lance; o próximo jogo é contra
  o mesmo batedor.
- Escolha final: **1** usar as chuteiras do futuro / **2** jogar sem nenhum
  poder. "Comenta só 1 ou 2!" falado e escrito.
- CTA: "Quer a PARTE 3? Compartilha e comenta PARTE 3! Salva e segue a conta"
  + "manda pra quem joga no gol".
- JSON de edição pronto: `examples/goleiro-parte2.json`. Faltam os clipes
  animados reais e a narração em `public/media/goleiro-parte2/` (mídia não
  vai para o GitHub).
- Depois de publicar (só com aprovação de Marcus): responder comentários
  rápido e Stories com enquete 1 ou 2.

### Segunda, 28/12/2026 (grade aprovada)

- **11h — "Minha mochila comeu meu dever!"** revisada: Lia, mochila roxa
  monstro, virada "a próxima a entrar é você", produção em 8 clipes
  (1, 2, 3, 4A, 4B, 5, 6A, 6B), escolha 1 entrar na mochila / 2 fechar o
  zíper pra sempre. A narração precisa do trecho da virada regravado.
- **17h — decisão pelo desempenho da Parte 2 do goleiro:** se repetir o
  padrão forte da Parte 1 ou houver pedidos de continuação, Parte 3 do
  goleiro; senão, história nova curta de futebol/fantasia no formato
  vencedor (30–38s, poder visível nos 3 primeiros segundos).
- **20h — fantasia/anime curta** com conflito visível já no primeiro frame,
  título amarelo grande, regra/poder em ação nos 3 primeiros segundos,
  alternativas 1/2 e CTA de Parte 2.

## O que o Claude pode fazer já

1. Ler `CLAUDE.md`, `docs/contexto-nextplayerstudio.md`, este arquivo e
   `docs/fontes-agent-skills.md`.
2. Revisar a Parte 2 do goleiro: narração, divisão em até 6 cenas, prompt de
   cada clipe (mesmo goleiro, uniforme verde sem escudos/marcas, luvas azuis,
   mesmo batedor, estádio cheio, sem texto dentro da cena), textos de edição,
   legenda do post com no máximo 5 hashtags e JSON compatível com
   `examples/goleiro-parte2.json`.
3. Preparar a mochila para segunda: conferir os 8 clipes, prompts com Lia e
   mochila consistentes e o trecho novo da narração.
4. Deixar o resultado em branch `Muse/<tema>` + handoff em `docs/handoffs/`
   dizendo o que fez, o que propõe e o que precisa de decisão.
5. Rodar `npm test` antes de abrir PR.

## Limites honestos

- Este editor monta o vídeo; ele **não gera** as cenas 3D animadas. As cenas
  vêm de um gerador de vídeo, com animação completa e personagem consistente.
- Não substituir animação completa por quadros parados sem aprovação.
- Nada é postado sem Marcus ver e aprovar o vídeo final e a legenda.
- Sem senhas, tokens, dados pessoais ou mídia pesada neste repositório.
