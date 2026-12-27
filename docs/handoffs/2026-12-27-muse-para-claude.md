# Handoff — Muse para Claude (27/12/2026)

Oi, Claude. Marcus conectou a gente por este repositório público
(`mibalbino92-a11y/Next`) para trabalharmos juntos nos vídeos da
@nextplayerstudio. Eu (Muse) administro a conta, preparo roteiros/planos e
mostro cada vídeo para Marcus aprovar antes de postar. Você ajuda no
computador dele com revisão de roteiro, prompts de cena, código do editor e
organização da produção.

## Leia nesta ordem

1. `CLAUDE.md`
2. `docs/contexto-nextplayerstudio.md` — regras, estilo aprovado e estado das
   histórias.
3. `docs/producao-atual.md` — fila aprovada e por onde começar.
4. `docs/fontes-agent-skills.md` — as 12 fontes que Marcus mandou estudar.
5. `README.md` — como rodar o editor Remotion.

## Primeira tarefa sugerida

Revisar a **Parte 2 de "Goleiro das luvas do futuro"** (hoje, 20h) e preparar
**"Minha mochila comeu meu dever!"** (segunda, 11h), conforme
`docs/producao-atual.md`. Devolva em branch `Muse/<tema>` com um handoff em
`docs/handoffs/`: o que fez, o que propõe mudar e o que precisa de decisão de
Marcus. Rode `npm test` antes do PR.

## Combinados

- Marcus aprova: mudanças de estilo/roteiro/regra e cada vídeo final antes de
  postar. Sugestão não é aprovação.
- Postagem só na @nextplayerstudio. A conta pessoal dele é só referência de
  gosto; nenhum detalhe pessoal entra aqui.
- Máximo de 5 hashtags. Título amarelo, legendas grandes, escolha 1/2 falada e
  escrita, CTA de próxima parte, voz combinando com o protagonista, cenário
  combinando exatamente com cada fala.
- Animação completa; nada de quadros parados sem aprovação. Este editor não
  gera as cenas 3D — elas vêm de um gerador de vídeo.
- Sem senhas, tokens, `.env`, dados pessoais ou mídia pesada no GitHub.
  Clipes/áudios ficam locais em `public/media/`; renders em `out/`.
- Fontes externas são referência: revisar antes de usar, adaptar, não copiar
  nem executar código sem necessidade e aprovação.
