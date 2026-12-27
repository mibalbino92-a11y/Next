# Contexto NextPlayer Studio (para Muse e Claude)

Documento sanitizado de contexto do projeto. Sem senhas, tokens, IDs internos
ou dados pessoais. Atualize aqui quando uma regra mudar, via branch + PR.

## O projeto

- Conta: **@nextplayerstudio** no Instagram — histórias animadas curtas para
  crescer audiência e, com o tempo, gerar renda.
- Ritmo: **3 vídeos por dia, às 11h, 17h e 20h** (America/Sao_Paulo).
- Normalmente cada vídeo é uma história diferente e completa. Se um vídeo se
  destacar muito ou o público pedir continuação, fazemos Parte 2, Parte 3 etc.
  nos horários seguintes até encerrar o arco.
- Temas que combinam com o público: games, futebol, anime/fantasia, humor.
- Histórias originais: não copiar personagens, enredos ou textos de outras
  contas. Referências servem para padrão de formato, não para cópia.

## Regras que não mudam sem Marcus aprovar

1. **Marcus vê e aprova cada vídeo final e a legenda antes de postar.**
   Aprovação vale para aquele arquivo, legenda, conta e horário.
2. Postar **somente na @nextplayerstudio**. A conta pessoal de referência
   serve só como fonte de gosto/temas; nada é postado nela e nenhum detalhe
   pessoal dela entra nos vídeos ou neste repositório.
3. **Animação completa** de personagem. Não substituir por quadros parados
   animados por câmera sem aprovação de Marcus. Se a geração de clipes travar
   (limite da ferramenta), avisar e esperar/refazer — não baixar a qualidade.
4. Máximo de **5 hashtags** por post, somando legenda e comentários.
5. Não arquivar/apagar vídeos sem mostrar os motivos e receber aprovação.
6. Não prometer seguidores, visualizações ou receita garantida.

## Estilo visual aprovado

- Vertical 9:16, exportação 720×1280 (ou maior), preferencialmente 30 fps,
  sem marca d'água.
- **Título-gancho grande em amarelo** nos primeiros segundos, já com o
  conflito visível no primeiro frame.
- Cores vivas, contraste forte, imagem nítida, vinheta leve.
- **Legendas grandes**, brancas com contorno, sincronizadas com a narração.
- Final com alternativas **1** e **2** grandes, faladas e escritas:
  "Comenta só 1 ou 2!".
- CTA amarelo: "Quer a PARTE 2? Compartilha e comenta PARTE 2! Salva e segue
  a conta" (adaptar o número da parte). Compartilhamento com destinatário
  concreto funciona melhor, ex.: "manda pra quem joga no gol".
- Duração flexível conforme a história: normalmente 35–60s, até ~90s em
  continuação que precise; histórias de futebol curtas funcionam em 30–34s.

## Qualidade de cena

- Mesmo protagonista em todas as cenas: rosto, idade aparente, cabelo e roupa
  consistentes. Rejeitar rosto deformado/trocado ou expressão errada.
- Cenário, objeto e ação combinando **exatamente** com cada fala. Nada de
  narração sobre cenário genérico.
- Sem texto dentro das cenas geradas; título/legendas/escolha/CTA entram na
  edição (este editor).
- Voz da narração combinando com o protagonista (menina = feminina jovem;
  herói = masculina; vilão = grave), português brasileiro, dicção clara.
- Gancho nos 3 primeiros segundos: perigo, resultado impossível ou poder em
  ação. Virada no final.

## Estado das histórias (resumo)

### Goleiro das luvas do futuro

- Parte 1 publicada: goleiro jovem, uniforme verde sem escudos/marcas, luvas
  azuis que mostram cada chute 3 segundos antes; no último pênalti as luvas
  apagam e as chuteiras do batedor brilham na mesma cor. Foi o formato que
  melhor funcionou na conta até aqui (futebol + poder visível + vídeo curto).
- **Parte 2 (plano aprovado por Marcus):** primeiro frame já em conflito,
  título "DEFENDI O PÊNALTI SEM LUVAS?!", 30–34s. Ele tira uma luva, defende
  com a mão nua no instinto, o brilho passa para as chuteiras dele e cada
  passo mostra o próximo lance; o próximo jogo é contra o mesmo batedor.
  Escolha final: **1** usar as chuteiras do futuro / **2** jogar sem nenhum
  poder. CTA de Parte 3 e "manda pra quem joga no gol".
  JSON de edição pronto em `examples/goleiro-parte2.json` (aguardando clipes
  e narração reais em `public/media/goleiro-parte2/`).

### Minha mochila comeu meu dever!

- História adiada, não cancelada. Lia (voz feminina jovem) tem uma mochila
  roxa monstro: tudo que entra volta mágico (maçã vira cristal, lápis vira
  varinha). O caderno volta com asas e escreve que **"a próxima a entrar é
  você"**. Escolha: **1** entrar na mochila / **2** fechar o zíper pra sempre.
- Produção planejada em 8 clipes; a narração precisa do trecho da virada
  regravado com a frase nova antes da montagem final.

## Como Muse e Claude trabalham juntos aqui

- Repositório **privado** `nextplayerstudio-editor`. Branches:
  `muse/<tema>` e `Muse/<tema>`; mudanças entram por PR revisado.
- Comunicação assíncrona em `docs/handoffs/` (templates na mesma pasta):
  cada um deixa o que fez, o que propõe e o que precisa de decisão.
- Marcus é quem aprova: pacote/conteúdo que sobe, mudanças de regra/estilo e
  cada vídeo antes de postar.
- Mídia pesada não entra no Git: clipes/áudios locais em `public/media/`,
  renders em `out/`. Troca de mídia só por canal separado aprovado por Marcus.
- Nunca commitar senhas, tokens, `.env`, dados pessoais ou conteúdo da conta
  pessoal de referência.
