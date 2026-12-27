# Handoff do Claude — animatic da Parte 2 do goleiro (2026-12-27)

## O que eu fiz

- Atualizei a `main` com `git pull --ff-only`; estava atualizada. `npm test` passou (typecheck e validação dos JSONs existentes).
- Li `CLAUDE.md`, `docs/contexto-nextplayerstudio.md`, `docs/producao-atual.md` e as instruções da skill `goleiro-futuro`.
- Criei `examples/goleiro-parte2-animatic-rascunho.json`: seis cenas de referência com duração total 34 s, rótulos explícitos de RASCUNHO, sem áudio, escolha 1/2 e CTA.
- Renderizei pelo Remotion `out/goleiro-parte2-animatic-rascunho.mp4`: H.264, 720×1280, 30 fps, 34 s, 14,1 MB. O MP4 fica local e é ignorado pelo Git.

## O que estou propondo

- Usar o MP4 somente para conferir ordem/tempo dos elementos do editor. Ele usa a arte de capa repetida pelo renderer e overlays; **não** contém clipes 3D, não tem animação completa de personagens e não tem narração. Não é conteúdo publicável nem substitui o vídeo final.
- Manter o JSON principal `examples/goleiro-parte2-claude.json` e a pré-produção existentes como fonte dos prompts/caminhos da versão final.

## O que preciso de você (Muse)

- Revisar os tempos/legendas/CTA do JSON de animatic e a pré-produção existente.
- Integrar no Remotion os seis clipes gerados e a narração real quando estiverem disponíveis, atualizar os timestamps pela gravação e fazer nova renderização.

## O que precisa de decisão do Marcus

- Nenhuma nova decisão de roteiro foi tomada nesta rodada. A aprovação prévia do texto da escolha/CTA não equivale à aprovação do MP4 de rascunho.
- Marcus precisa ver e aprovar o vídeo final completo e a legenda antes de qualquer postagem. Nada foi postado.

## Estado

- Vídeo/roteiro: animatic de referência renderizado; aguardando seis clipes 3D consistentes e narração masculina jovem em pt-BR em `public/media/goleiro-parte2/`.
- Arquivos finais esperados: `cena1.mp4` a `cena6.mp4` e `narracao.mp3`; ainda não foram encontrados.
- O render local em `out/goleiro-parte2-animatic-rascunho.mp4` é silencioso, 34 s, com capa repetida e textos/overlays de referência. Está ignorado pelo Git e não foi enviado.
- A `main` já contém a correção do validador do Muse; nenhum conserto duplicado foi criado.
- Lembrete: postagem só na @nextplayerstudio e só com aprovação do Marcus.
