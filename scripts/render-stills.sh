#!/usr/bin/env bash
# Renderiza quadros de prova da Parte 2 do goleiro: título, legenda, escolha, CTA e capa.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
PROPS=examples/goleiro-parte2.json
npx remotion still src/index.ts NextPlayerVideo out/still-titulo.png --frame=45 --props="$PROPS"
npx remotion still src/index.ts NextPlayerVideo out/still-legenda.png --frame=480 --props="$PROPS"
npx remotion still src/index.ts NextPlayerVideo out/still-escolha.png --frame=825 --props="$PROPS"
npx remotion still src/index.ts NextPlayerVideo out/still-cta.png --frame=915 --props="$PROPS"
npx remotion still src/index.ts Cover out/capa.png --frame=0 --props="$PROPS"
echo "Stills em out/: still-titulo.png still-legenda.png still-escolha.png still-cta.png capa.png"
