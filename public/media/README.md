# Mídia local (não vai pro GitHub)

Coloque aqui os arquivos pesados de cada vídeo, numa pasta por história:

```text
public/media/
  goleiro-parte2/
    cena1.mp4 ... cena6.mp4
    narracao.mp3
  mochila/
    cena1.mp4 ...
    narracao.mp3
```

No JSON do vídeo (pasta `examples/` ou um arquivo novo), aponte para eles:

```json
{"type": "video", "src": "media/goleiro-parte2/cena1.mp4", "durationInSeconds": 5}
```

e `"audioSrc": "media/goleiro-parte2/narracao.mp3"`.

Tudo dentro de `public/media/` (menos este README) está no `.gitignore`:
clipes e áudios ficam só no computador de quem está editando. Para trocar
mídia entre Muse e Claude, combinem um canal separado aprovado por Marcus
(não commitar vídeo/áudio grande no repositório).
