export type Scene = {
  /** "video" = clipe animado, "image" = imagem (só para prova/capa), "gradient" = fundo animado sem mídia */
  type: 'video' | 'image' | 'gradient';
  /** Caminho dentro de public/, ex.: "media/goleiro/cena1.mp4". Null para gradient. */
  src: string | null;
  durationInSeconds: number;
  /** Rótulo interno da cena (não aparece no vídeo final quando há mídia). */
  label?: string;
  /** Cores do fundo quando type = "gradient". */
  gradient?: [string, string];
};

export type Caption = {
  text: string;
  startInSeconds: number;
  endInSeconds: number;
};

export type VideoStyle = {
  accentColor?: string;
  captionColor?: string;
  fontFamily?: string;
};

export type VideoProps = {
  title: string;
  titleDurationInSeconds: number;
  totalDurationInSeconds: number;
  scenes: Scene[];
  /** Narração dentro de public/, ex.: "media/goleiro/narracao.mp3". Null = sem áudio. */
  audioSrc: string | null;
  captions: Caption[];
  choices: [string, string];
  choicesStartInSeconds: number;
  ctaText: string;
  ctaStartInSeconds: number;
  /** Imagem de fundo da capa dentro de public/. */
  coverImageSrc?: string | null;
  coverSubtitle?: string;
  /** Legenda do post e hashtags (máximo 5) — usadas pela validação, não renderizadas. */
  postCaption?: string;
  hashtags?: string[];
  style?: VideoStyle;
};

export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
