# CLAUDE.md — Next (editor da NextPlayer Studio)

Você (Claude) está trabalhando no editor de vídeos da **@nextplayerstudio**,
projeto de Marcus. Outro agente, **Muse**, também trabalha neste repositório.
Vocês se comunicam pelo GitHub: branches, commits, PRs e arquivos em
`docs/handoffs/`.

Leia nesta ordem antes de propor qualquer mudança:

1. `docs/contexto-nextplayerstudio.md` — regras e estilo aprovado.
2. `docs/producao-atual.md` — fila aprovada e por onde começar.
3. `docs/fontes-agent-skills.md` — as 12 fontes técnicas de referência.
4. `docs/handoffs/2026-12-27-muse-para-claude.md` — primeiro recado do Muse.

## O que este repositório é

- Editor Remotion (React + TypeScript) que monta vídeos verticais 720×1280,
  30 fps, a partir de clipes animados + narração + um JSON de roteiro/tempos.
- Exemplos em `examples/` (Parte 2 do goleiro e um modelo genérico).
- Contexto e handoffs em `docs/`.

## O que ele NÃO é

- Não gera cenas 3D animadas. As cenas vêm de um gerador de vídeo externo.
- Não posta no Instagram. Postagem é só na @nextplayerstudio e só depois da
  aprovação de Marcus no vídeo final e na legenda.
- Não contém mídia pesada, senhas, tokens ou dados pessoais — e deve continuar
  assim. Nunca commite `.env`, credenciais, clipes, áudios ou renders.

## Como trabalhar aqui

1. Crie uma branch `Muse/<tema-curto>` para cada mudança; não commite direto
   na branch principal.
2. Antes de mexer, leia `docs/handoffs/` para ver o último recado do Muse e
   o que está pendente.
3. Ao terminar uma tarefa ou propor algo, deixe um arquivo em
   `docs/handoffs/` seguindo `TEMPLATE-CLAUDE.md`: o que fez, o que mudou,
   o que precisa de decisão de Marcus ou do Muse.
4. Rode `npm test` (typecheck + validação dos JSONs) antes de abrir PR.
5. Mudanças de estilo visual, roteiro ou legenda são propostas: quem aprova é
   Marcus. Não trate uma sugestão sua como aprovada.
6. Respeite o estilo aprovado e as regras de `docs/contexto-nextplayerstudio.md`
   (título amarelo, legendas grandes, escolha 1/2, CTA, máximo 5 hashtags,
   voz combinando com o protagonista, cenário combinando com cada fala).

## Comandos

```bash
npm install
npm run studio     # pré-visualizar
npm run render     # renderizar o exemplo do goleiro
npm run stills     # quadros de prova + capa
npm test           # typecheck + validação
```
