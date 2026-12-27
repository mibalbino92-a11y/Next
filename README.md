# Next — editor e contexto da NextPlayer Studio

Editor reutilizável em **Remotion + React + TypeScript** para os vídeos verticais
da **@nextplayerstudio**. Ele recebe os clipes animados já gerados, a narração e
um JSON com roteiro/tempos, e monta o vídeo no estilo aprovado:

- título-gancho grande em amarelo nos primeiros segundos;
- cores vivas/nítidas e vinheta leve;
- legendas grandes brancas com contorno, sincronizadas com a narração;
- alternativas **1** e **2** em destaque no final ("Comenta só 1 ou 2!");
- CTA amarelo de próxima parte;
- capa com título e conflito visível;
- exportação **720×1280, 30 fps**.

> **Limite importante:** o Remotion **edita** — ele não gera as cenas 3D
> animadas. As cenas vêm de um gerador de vídeo (animação completa, personagem
> consistente, cenário combinando com cada fala). Não substitua animação
> completa por quadros parados sem aprovação de Marcus. O exemplo do goleiro
> usa uma imagem de capa só como prova do editor.

## Instalação

Requer Node 18+ (testado com Node 24) e FFmpeg no sistema.

```bash
npm install
```

Na primeira renderização o Remotion baixa o Chromium headless dele
(~100 MB, fica em `node_modules/.remotion/`).

## Uso

```bash
npm run studio          # abre o Remotion Studio para pré-visualizar e ajustar
npm run render          # renderiza examples/goleiro-parte2.json -> out/video.mp4
npm run render:generico # renderiza examples/generico.json -> out/generico.mp4
npm run stills          # quadros de prova: título, legenda, escolha, CTA e capa
npm run cover           # só a capa -> out/capa.png
npm run validate        # valida os JSONs de examples/
npm run typecheck       # TypeScript
npm test                # typecheck + validate
```

Para renderizar outro vídeo, crie um JSON novo (copie um de `examples/`) e rode:

```bash
npx remotion render src/index.ts NextPlayerVideo out/meu-video.mp4 --props=examples/meu-video.json
npx remotion still  src/index.ts Cover out/minha-capa.png --frame=0 --props=examples/meu-video.json
```

## Onde colocar a mídia

Clipes e narrações ficam em `public/media/<historia>/` e **não vão para o
GitHub** (estão no `.gitignore`). Veja `public/media/README.md`.

## Formato do JSON

| Campo | O que é |
|---|---|
| `title` | Título-gancho (use `\n` para quebrar linha) |
| `titleDurationInSeconds` | Quanto tempo o título fica na tela |
| `totalDurationInSeconds` | Duração total do vídeo |
| `scenes[]` | Cenas em ordem: `type` (`video`/`image`/`gradient`), `src` (dentro de `public/`), `durationInSeconds`, `label` interno. A soma das cenas deve fechar a duração total |
| `audioSrc` | Narração dentro de `public/` ou `null` |
| `captions[]` | Legendas com `text`, `startInSeconds`, `endInSeconds` |
| `choices` | As duas alternativas finais, ex.: `["Usar o poder", "Jogar sem poder"]` |
| `choicesStartInSeconds` | Quando a tela de escolha entra |
| `ctaText` / `ctaStartInSeconds` | Texto e início da chamada final |
| `coverImageSrc` / `coverSubtitle` | Fundo e subtítulo da capa |
| `postCaption` / `hashtags` | Legenda do post (não renderiza; validação exige no máximo 5 hashtags) |
| `style` | `accentColor`, `captionColor`, `fontFamily` (opcionais) |

Exemplos prontos:

- `examples/goleiro-parte2.json` — Parte 2 de "Goleiro das luvas do futuro"
  (32s, título "DEFENDI O PÊNALTI SEM LUVAS?!", escolha 1/2 e CTA de Parte 3).
  Troque as cenas `image` pelos clipes reais em `public/media/goleiro-parte2/`
  e aponte `audioSrc` para a narração quando existirem.
- `examples/generico.json` — modelo curto reutilizável, sem mídia.

## Fluxo Muse → GitHub → Claude

Este é o repositório público **`mibalbino92-a11y/Next`**, onde Muse e Claude
trabalham no mesmo código e se comunicam por arquivos, sem depender de copiar
e colar conversa:

1. **Muse** prepara roteiros, planos de cena, JSONs de vídeo e código do
   editor; commita numa branch `muse/<tema>` e abre PR (ou deixa um handoff em
   `docs/handoffs/`).
2. **Claude** (no computador de Marcus) clona o repositório, lê `CLAUDE.md` e
   `docs/contexto-nextplayerstudio.md`, revisa/melhora roteiros, prompts e
   código numa branch `Muse/<tema>` e responde com commit/PR ou handoff.
3. **Marcus** aprova o que entra e, principalmente, aprova cada vídeo final
   antes de qualquer postagem. Nada é postado sem a aprovação dele.
4. Mídia pesada (clipes, áudios, renders) **não** entra no repositório; fica
   local em `public/media/` e `out/`.

Regras completas do projeto: [`docs/contexto-nextplayerstudio.md`](docs/contexto-nextplayerstudio.md).
Fila de produção e por onde começar: [`docs/producao-atual.md`](docs/producao-atual.md).
Fontes técnicas de Agent Skills: [`docs/fontes-agent-skills.md`](docs/fontes-agent-skills.md).
Instruções para o Claude: [`CLAUDE.md`](CLAUDE.md).
Primeiro recado do Muse para o Claude: [`docs/handoffs/2026-12-27-muse-para-claude.md`](docs/handoffs/2026-12-27-muse-para-claude.md).

## Licença do Remotion

O Remotion tem termos próprios de licença (gratuito para indivíduos e
empresas pequenas; confira em https://www.remotion.dev/license antes de uso
comercial em escala).
