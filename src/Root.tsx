import React from 'react';
import {Composition} from 'remotion';
import {CoverTemplate, VideoTemplate} from './VideoTemplate';
import {FPS, HEIGHT, WIDTH, type VideoProps} from './types';
import goleiroParte2 from '../examples/goleiro-parte2.json';

const defaultProps = goleiroParte2 as unknown as VideoProps;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NextPlayerVideo"
        component={VideoTemplate}
        durationInFrames={Math.round(defaultProps.totalDurationInSeconds * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
        calculateMetadata={({props}) => ({
          durationInFrames: Math.round(props.totalDurationInSeconds * FPS),
          fps: FPS,
          width: WIDTH,
          height: HEIGHT,
        })}
      />
      <Composition
        id="Cover"
        component={CoverTemplate}
        durationInFrames={1}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultProps}
      />
    </>
  );
};
