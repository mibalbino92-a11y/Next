import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const examplesDir = fileURLToPath(new URL('../examples', import.meta.url));
let failed = false;

for (const file of readdirSync(examplesDir).filter((f) => f.endsWith('.json'))) {
  const props = JSON.parse(readFileSync(join(examplesDir, file), 'utf8'));
  const errors = [];
  const total = props.totalDurationInSeconds;

  if (!props.title) errors.push('title vazio');
  if (!Array.isArray(props.scenes) || props.scenes.length === 0)
    errors.push('scenes vazio');
  const scenesTotal = (props.scenes ?? []).reduce(
    (sum, s) => sum + s.durationInSeconds,
    0,
  );
  if (Math.abs(scenesTotal - total) > 0.01)
    errors.push(`soma das cenas (${scenesTotal}s) != duração total (${total}s)`);
  for (const scene of props.scenes ?? []) {
    if (scene.type !== 'gradient' && !scene.src)
      errors.push(`cena "${scene.label ?? '?'}" sem src`);
    if (scene.src && /^(https?:)?\/\//.test(scene.src))
      errors.push(`src externo não permitido: ${scene.src}`);
  }
  for (const caption of props.captions ?? []) {
    if (caption.startInSeconds < 0 || caption.endInSeconds > total)
      errors.push(`legenda fora do vídeo: "${caption.text}"`);
    if (caption.endInSeconds <= caption.startInSeconds)
      errors.push(`legenda com tempo inválido: "${caption.text}"`);
  }
  if (!Array.isArray(props.choices) || props.choices.length !== 2)
    errors.push('choices precisa ter exatamente 2 alternativas');
  if (!(props.choicesStartInSeconds < props.ctaStartInSeconds))
    errors.push('choicesStart precisa ser antes do ctaStart');
  if (props.ctaStartInSeconds >= total)
    errors.push('ctaStart fora do vídeo');
  if ((props.hashtags ?? []).length > 5)
    errors.push('mais de 5 hashtags');

  if (errors.length > 0) {
    failed = true;
    console.error(`✗ ${file}`);
    for (const error of errors) console.error(`  - ${error}`);
  } else {
    console.log(`✓ ${file} (${total}s, ${props.scenes.length} cenas)`);
  }
}

process.exit(failed ? 1 : 0);
