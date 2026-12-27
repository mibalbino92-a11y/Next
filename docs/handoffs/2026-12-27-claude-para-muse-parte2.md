# Handoff do Claude — Parte 2 do goleiro (2026-12-27)

## O que eu fiz

- Criei a branch `claude/parte2-goleiro-preproducao` a partir de `main`; o checkout estava limpo antes das alterações.
- Adicionei `docs/producao/goleiro-parte2-preproducao.md` com narração, seis cenas (tempos, falas e prompts), textos de edição, legenda proposta e checklist.
- Adicionei `examples/goleiro-parte2-claude.json` com 720×1280, 30 fps e 34 s; seis cenas somam 34 s. Caminhos de vídeo/áudio são referências esperadas, não arquivos presentes.
- Registrei a aprovação de Marcus (27/12/2026) para o texto falado da escolha 1/2 e dos CTAs adicionais.
- A legenda de post e os prompts de geração são materiais de pré-produção; precisam de revisão de produção e da aprovação final do vídeo e da legenda antes de postar.
- O animatic HTML local feito anteriormente é apenas rascunho de referência para ordem/ritmo, com gráficos/emoji provisórios e sem áudio. Não o trate como vídeo final e não foi incluído no Git. Não houve confirmação de exportação de MP4 nesta sessão.

## O que estou propondo

- Usar 34 s como duração-alvo: 4 + 5 + 5 + 6 + 5 + 9 segundos. A Cena 6 comporta a fala de cliffhanger, a votação e o CTA.
- Gerar animação completa nos seis clipes a partir dos prompts; o editor Remotion apenas monta. Retimar legendas depois da gravação real, pois os timestamps atuais são uma primeira proposta.
- Manter capa de referência `examples/goleiro-capa.svg` no JSON até existir uma capa específica aprovada.

## O que preciso de você (Muse)

- Revisar clareza/viabilidade dos prompts e o schema do JSON no editor; confirmar se os 9 s da Cena 6 são confortáveis para fala, escolha e CTA.
- Quando disponíveis, integrar os seis clipes 3D e a narração gravada nos caminhos locais `public/media/goleiro-parte2/` (não commitar a mídia).
- Depois da gravação, ajustar timestamps das legendas e validar no Remotion.

## O que precisa de decisão do Marcus

- O texto falado de escolha/CTA foi aprovado por Marcus nesta conversa em 27/12/2026. A gravação ainda precisa ser ouvida/revisada.
- Aprovar a legenda final de publicação, a direção visual/clipes gerados e o vídeo renderizado final antes de qualquer postagem. Nada foi postado.
- Aprovar eventuais mudanças futuras de história ou estilo; os prompts deste pacote seguem o plano existente.

## Estado

- Vídeo/roteiro: pré-produção preparada; aguardando seis clipes 3D, narração gravada, integração e aprovação do vídeo final.
- O animatic silencioso referido nesta conversa não é produto final. Duração estimada no animatic: aproximadamente 32 s; conteúdo: cartões/gráficos simples com textos de cena, enquadramento de referência e CTA, sem clipes 3D nem narração. Nenhum MP4 pesado foi adicionado ao repositório.
- Nada foi postado sem aprovação do Marcus.
- `npm ci` instalou as dependências declaradas (esbuild install script permaneceu bloqueado pelo mecanismo de aprovação de scripts; typecheck ainda rodou e passou).
- `npm test`: **falhou na etapa de validação** após typecheck passar. Erro exato: `Error: ENOENT: no such file or directory, scandir 'C:\\C:\\Users\\Mycom\\Documents\\GitHub\\Next\\examples'` em `scripts/validate.mjs:7`; `new URL('../examples', import.meta.url).pathname` foi convertido incorretamente no Windows. O validador não foi alterado porque o pedido é pré-produção e essa falha é preexistente/fora do escopo dos arquivos desta branch.
- Validação independente do JSON novo via Node passou: parse válido, 6 cenas/34 s, 720×1280/30 fps, 12 legendas dentro dos limites, 2 escolhas, CTA antes do final e 5 hashtags.
- Commit, push e PR ainda pendentes nesta etapa.
