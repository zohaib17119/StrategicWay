import React, { memo, useMemo } from 'react'
import Styles from "./styles.module.scss";
import AiLearningVideoLoader from 'src/components/SkeltonLoaders/AiLearningVideoLoader';
import Button from 'src/components/common/Button'

interface VideoStreamingProps {
  mediaStream: React.MutableRefObject<HTMLVideoElement | null>;
  stream: MediaStream | null;
  initialized: boolean;
  stop: (isError: boolean) => Promise<void> | void;
  sessionLoading: boolean;
  startSession: () => Promise<void> | void;
  lessonIndex: number;
  lessonTitle: string;
  posterImage?: string;
  showResumeButton: boolean;
  onResumeLesson: () => void;
}

// NOTE: Same props/signature & JSX structure preserved; only optimized internals.
const VideoStreamingComponent = ({
  mediaStream,
  stream,
  initialized,
  stop,
  sessionLoading,
  startSession,
  lessonIndex,
  lessonTitle,
  posterImage,
  showResumeButton,
  onResumeLesson,
}: VideoStreamingProps) => {
  // ----- derived flags (memoized to avoid recalculation/render churn)
  const isReady = useMemo(() => Boolean(stream && mediaStream?.current && initialized), [stream, mediaStream, initialized]);
  const hasTitle = useMemo(() => (lessonTitle?.length ?? 0) > 0, [lessonTitle]);


  const overlayStyle = useMemo(() => ({
    display: isReady ? 'block' : 'none',
    zIndex: 1000,
    position: 'absolute' as const,
    padding: '1cqw',
    color: 'white',
    backgroundColor: 'black',
    top: '1cqw',
    left: '1cqw',
    opacity: 0.6,
    width: '14cqw',
    fontSize: '0.7cqw',
    boxShadow: '10px 10px 100px 10px grey',
    borderRadius: '10px'
  }), [isReady]);

  const videoStyle = useMemo(() => ({ width: '100%', height: '100%' }), []);

  return (
    <div className={Styles.AvatarMainWrapper}>
      <div className="w-full">
        {hasTitle ? <div style={overlayStyle}>
          <p>Lessons: {lessonIndex + 1}</p>
          <p>{lessonTitle}</p>
        </div> : null}

        {posterImage ?
          <video
            ref={mediaStream}
            autoPlay

            playsInline
            poster={posterImage}
            style={videoStyle}
          >
            <track kind="captions" />
          </video>
          :
          <AiLearningVideoLoader />
        }
        <div className={Styles.ActionButtonMainWrapper}>
          {isReady ? (
            <>
              {showResumeButton ? (
                <Button
                  label="Resume Lesson"
                  size="learning"
                  onClick={onResumeLesson}
                />
              ) : null}
              <Button label="Stop" size="learning" onClick={() => stop(false)} />
            </>
          ) : (
            <Button label="Begin Lesson" size="learning" isLoading={sessionLoading} onClick={startSession} customClasses='mediaLearningSize' />
          )}
        </div>
      </div>
    </div>
  )
}

export default memo(VideoStreamingComponent);
