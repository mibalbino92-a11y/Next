import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {Caption, Scene, VideoProps} from './types';

const DEFAULT_FONT =
  "'Arial Black', Arial, Helvetica, sans-serif";

const sceneStartFrames = (scenes: Scene[], fps: number): number[] => {
  const starts: number[] = [];
  let acc = 0;
  for (const scene of scenes) {
    starts.push(Math.round(acc * fps));
    acc += scene.durationInSeconds;
  }
  return starts;
};

const SceneLayer: React.FC<{scene: Scene; durationInFrames: number}> = ({
  scene,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.1], {
    extrapolateRight: 'clamp',
  });
  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    filter: 'saturate(1.35) contrast(1.1)',
    transform: `scale(${scale})`,
  };

  if (scene.type === 'video' && scene.src) {
    return (
      <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
        <OffthreadVideo src={staticFile(scene.src)} style={mediaStyle} muted />
      </AbsoluteFill>
    );
  }
  if (scene.type === 'image' && scene.src) {
    return (
      <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
        <Img src={staticFile(scene.src)} style={mediaStyle} />
      </AbsoluteFill>
    );
  }
  const [from, to] = scene.gradient ?? ['#1b1040', '#0b5fa5'];
  const shift = interpolate(frame, [0, durationInFrames], [0, 40], {
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + shift}deg, ${from}, ${to})`,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 64,
      }}
    >
      {scene.label ? (
        <div
          style={{
            color: 'rgba(255,255,255,0.85)',
            fontFamily: DEFAULT_FONT,
            fontSize: 40,
            textAlign: 'center',
            lineHeight: 1.25,
          }}
        >
          {scene.label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)',
      pointerEvents: 'none',
    }}
  />
);

const TitleOverlay: React.FC<{
  title: string;
  accentColor: string;
  fontFamily: string;
}> = ({title, accentColor, fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const scale = interpolate(enter, [0, 1], [0.8, 1]);
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 110,
        paddingLeft: 40,
        paddingRight: 40,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          color: accentColor,
          fontFamily,
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1.08,
          textAlign: 'center',
          textTransform: 'uppercase',
          WebkitTextStroke: '3px rgba(0,0,0,0.85)',
          textShadow: '0 6px 0 rgba(0,0,0,0.85), 0 10px 28px rgba(0,0,0,0.6)',
          whiteSpace: 'pre-line',
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};

const CaptionOverlay: React.FC<{
  caption: Caption;
  color: string;
  fontFamily: string;
}> = ({caption, color, fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 20, stiffness: 220}});
  const translateY = interpolate(enter, [0, 1], [24, 0]);
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 210,
        paddingLeft: 48,
        paddingRight: 48,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          color,
          fontFamily,
          fontWeight: 900,
          fontSize: 54,
          lineHeight: 1.18,
          textAlign: 'center',
          WebkitTextStroke: '2px rgba(0,0,0,0.9)',
          textShadow: '0 4px 0 rgba(0,0,0,0.9), 0 8px 22px rgba(0,0,0,0.65)',
        }}
      >
        {caption.text}
      </div>
    </AbsoluteFill>
  );
};

const ChoicesOverlay: React.FC<{
  choices: [string, string];
  accentColor: string;
  fontFamily: string;
}> = ({choices, accentColor, fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 180}});
  const scale = interpolate(enter, [0, 1], [0.85, 1]);
  const pulse = 1 + Math.sin(frame / 6) * 0.02;
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.45)',
        padding: 48,
      }}
    >
      <div
        style={{
          transform: `scale(${scale * pulse})`,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          width: '100%',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            color: '#fff',
            fontFamily,
            fontWeight: 900,
            fontSize: 52,
            textAlign: 'center',
            textShadow: '0 4px 0 rgba(0,0,0,0.9)',
          }}
        >
          O QUE VOCÊ FARIA?
        </div>
        {choices.map((choice, index) => (
          <div
            key={choice}
            style={{
              backgroundColor: 'rgba(10,10,30,0.88)',
              border: `5px solid ${accentColor}`,
              borderRadius: 28,
              padding: '26px 34px',
              width: '100%',
              color: '#fff',
              fontFamily,
              fontWeight: 900,
              fontSize: 48,
              lineHeight: 1.15,
              textAlign: 'center',
            }}
          >
            <span style={{color: accentColor, fontSize: 64}}>{index + 1}</span>
            {' — '}
            {choice}
          </div>
        ))}
        <div
          style={{
            color: accentColor,
            fontFamily,
            fontWeight: 900,
            fontSize: 56,
            textAlign: 'center',
            textShadow: '0 4px 0 rgba(0,0,0,0.9)',
          }}
        >
          Comenta só 1 ou 2!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CtaOverlay: React.FC<{
  text: string;
  accentColor: string;
  fontFamily: string;
}> = ({text, accentColor, fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 15, stiffness: 170}});
  const scale = interpolate(enter, [0, 1], [0.82, 1]);
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 52,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          color: accentColor,
          fontFamily,
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.22,
          textAlign: 'center',
          WebkitTextStroke: '2px rgba(0,0,0,0.85)',
          textShadow: '0 6px 0 rgba(0,0,0,0.85), 0 10px 28px rgba(0,0,0,0.6)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const VideoTemplate: React.FC<VideoProps> = (props) => {
  const {fps} = useVideoConfig();
  const accentColor = props.style?.accentColor ?? '#FFD400';
  const captionColor = props.style?.captionColor ?? '#FFFFFF';
  const fontFamily = props.style?.fontFamily ?? DEFAULT_FONT;
  const starts = sceneStartFrames(props.scenes, fps);
  const totalFrames = Math.round(props.totalDurationInSeconds * fps);

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {props.scenes.map((scene, index) => {
        const from = starts[index];
        const isLast = index === props.scenes.length - 1;
        const durationInFrames = isLast
          ? Math.max(1, totalFrames - from)
          : Math.round(scene.durationInSeconds * fps);
        return (
          <Sequence key={index} from={from} durationInFrames={durationInFrames}>
            <SceneLayer scene={scene} durationInFrames={durationInFrames} />
          </Sequence>
        );
      })}

      <Vignette />

      {props.audioSrc ? <Audio src={staticFile(props.audioSrc)} /> : null}

      <Sequence
        from={0}
        durationInFrames={Math.round(props.titleDurationInSeconds * fps)}
      >
        <TitleOverlay
          title={props.title}
          accentColor={accentColor}
          fontFamily={fontFamily}
        />
      </Sequence>

      {props.captions.map((caption, index) => (
        <Sequence
          key={index}
          from={Math.round(caption.startInSeconds * fps)}
          durationInFrames={Math.max(
            1,
            Math.round((caption.endInSeconds - caption.startInSeconds) * fps),
          )}
        >
          <CaptionOverlay
            caption={caption}
            color={captionColor}
            fontFamily={fontFamily}
          />
        </Sequence>
      ))}

      <Sequence
        from={Math.round(props.choicesStartInSeconds * fps)}
        durationInFrames={Math.max(
          1,
          Math.round((props.ctaStartInSeconds - props.choicesStartInSeconds) * fps),
        )}
      >
        <ChoicesOverlay
          choices={props.choices}
          accentColor={accentColor}
          fontFamily={fontFamily}
        />
      </Sequence>

      <Sequence
        from={Math.round(props.ctaStartInSeconds * fps)}
        durationInFrames={Math.max(
          1,
          totalFrames - Math.round(props.ctaStartInSeconds * fps),
        )}
      >
        <CtaOverlay
          text={props.ctaText}
          accentColor={accentColor}
          fontFamily={fontFamily}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export const CoverTemplate: React.FC<VideoProps> = (props) => {
  const accentColor = props.style?.accentColor ?? '#FFD400';
  const fontFamily = props.style?.fontFamily ?? DEFAULT_FONT;
  return (
    <AbsoluteFill style={{backgroundColor: '#12082e'}}>
      {props.coverImageSrc ? (
        <Img
          src={staticFile(props.coverImageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'saturate(1.35) contrast(1.1)',
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 40%, transparent 55%, rgba(0,0,0,0.75))',
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 100,
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        <div
          style={{
            color: accentColor,
            fontFamily,
            fontWeight: 900,
            fontSize: 84,
            lineHeight: 1.08,
            textAlign: 'center',
            textTransform: 'uppercase',
            WebkitTextStroke: '3px rgba(0,0,0,0.85)',
            textShadow: '0 6px 0 rgba(0,0,0,0.85), 0 10px 28px rgba(0,0,0,0.6)',
            whiteSpace: 'pre-line',
          }}
        >
          {props.title}
        </div>
      </AbsoluteFill>
      {props.coverSubtitle ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingBottom: 90,
            paddingLeft: 48,
            paddingRight: 48,
          }}
        >
          <div
            style={{
              color: '#fff',
              fontFamily,
              fontWeight: 900,
              fontSize: 52,
              textAlign: 'center',
              textShadow: '0 4px 0 rgba(0,0,0,0.9)',
            }}
          >
            {props.coverSubtitle}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
