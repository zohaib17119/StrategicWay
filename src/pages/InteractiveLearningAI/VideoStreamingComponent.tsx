import React, { memo, useCallback, useMemo, useState } from 'react'
import Styles from "./styles.module.scss";
import AiLearningVideoLoader from 'src/components/SkeltonLoaders/AiLearningVideoLoader';
import Button from 'src/components/common/Button'
import LessonOverlay, { LessonOverlayEntry } from "./components/LessonOverlay";

let posterImage = "https://files2.heygen.ai/avatar/v3/322e620d805b4706a6ff99d8ceabd37f/full/2.2/preview_target.webp"

type VideoStreamingComponentProps = {
  stop?: (flag: boolean) => void;
  lessonTitle?: string;
  sessionActive: boolean;
  videoRef: React.RefObject<HTMLVideoElement>;
  startSession: () => void;
  sessionLoading: boolean;
  overlayEntries?: LessonOverlayEntry[];
  overlayLatestKey?: string | null;
  onEquationOpen?: (entry: LessonOverlayEntry) => void;
  isResuming?: boolean;
};

const VideoStreamingComponent = ({
  stop = (bool: any) => { },
  lessonTitle = '',
  sessionActive,
  videoRef,
  startSession,
  sessionLoading,
  overlayEntries = [],
  overlayLatestKey = null,
  onEquationOpen,
  isResuming = false,
}: VideoStreamingComponentProps) => {

  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const [isOverlayExpanded, setOverlayExpanded] = useState(false);
  const overlayTitle = useMemo(() => (lessonTitle?.trim()?.length ? lessonTitle : "Lesson Summary"), [lessonTitle]);
  const videoStyle = useMemo(() => ({ width: '100%', height: '100%' }), []);

  const handleOverlayClose = useCallback(() => {
    setOverlayVisible(false);
    setOverlayExpanded(false);
  }, []);

  const handleOverlayToggle = useCallback(() => {
    setOverlayExpanded((prev) => !prev);
  }, []);

  const handleOverlayReopen = useCallback(() => {
    setOverlayVisible(true);
    setOverlayExpanded(false);
  }, []);

  return (
    <div className={Styles.AvatarMainWrapper}>
      <div className="w-full">
        <LessonOverlay
          visible={isOverlayVisible}
          title={overlayTitle}
          onClose={handleOverlayClose}
          entries={overlayEntries}
          expanded={isOverlayExpanded}
          onToggleExpand={handleOverlayToggle}
          latestEntryKey={overlayLatestKey}
          onEquationOpen={onEquationOpen}
        />

        {!isOverlayVisible ? (
          <button
            type="button"
            className={Styles.OverlayReopen}
            onClick={handleOverlayReopen}
          >
            Lesson summary
          </button>
        ) : null}


        {posterImage ?
          <video
            ref={videoRef}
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
          {sessionActive ?
            <Button label="Stop" size="learning" onClick={() => stop(false)} />
            :
            <Button
              label={isResuming ? "Resume Lesson" : "Begin Lesson"}
              size="learning"
              isLoading={sessionLoading}
              onClick={startSession}
              customClasses='mediaLearningSize'
            />
          }
        </div>
      </div>
    </div >
  )
}

export default memo(VideoStreamingComponent);
