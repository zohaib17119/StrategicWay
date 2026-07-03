import React, { useState, memo, CSSProperties } from 'react';
import classNames from 'classnames';
import Styles from './SlideComponent.module.css';
import { ManageTemplates } from './slides/ManageTemplates';
interface Slide {
  Title: string;
  videoStatus: 'not_generated' | 'in_progress' | 'complete';
  videoId?: string;
  gif?: string;
  thumbnail?: string;
}

interface Props {
  slide: Slide;
  index: number;
  selectedIndex: number; // 1‑based, following original logic
  changeSlide: any;
  regenerateAudio?: any
  /**
   * Optional callback triggered when user presses "Generate Again" on a slide
   * that has not been generated yet.
   */
  generateAgain?: (slide: Slide) => void;
  presentationType: any;
  videosList: any;
}

/**
 * Thumbnail for a single slide inside the storyboard panel.
 * - React.memo to avoid unnecessary re‑renders.
 * - Hover GIF preview (if available).
 * - "Generate Again" button is now clickable and invokes a callback.
 * - Ungenerated slides get a subtle dashed border so users can still
 *   recognise them as interactive slide placeholders.
 */
const SlideComponent: React.FC<Props> = ({
  changeSlide,
  index,
  selectedIndex,
  presentationType,
  videosList =[],
  regenerateAudio = () => { }
}) => {

  let videoScriptId = videosList[videosList?.findIndex((i: any) => i.slideNumber == (index + 1))]
  let selectedVideo = videosList[videosList?.findIndex((i: any) => i.slideNumber == (index + 1))]?.videoObj || {}
  const [hover, setHover] = useState(false);

  const isSelected = selectedIndex === index + 1;

  /* ---------- Styles ---------- */
  const outlineStyle: CSSProperties = {
    outline: hover ? '4px solid var(--primary)' : isSelected ? '4px solid var(--primary)' : 'none',
    cursor: 'pointer',
    width: '100%',
    borderRadius: '5px',
    overflow: 'hidden'
  };

  const containerStyle: CSSProperties = {
    position: 'relative',
    opacity: 1,
  };
  const titlePreview = selectedVideo?.Title.length > 20 ? `${selectedVideo?.Title.slice(0, 20)}…` : selectedVideo?.Title;
  try {
    return (
      <abbr title={selectedVideo?.Title}>
        <div
          key={index}
          className={classNames(Styles.Slide)}
          onClick={() => changeSlide(index + 1)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={containerStyle}
        >
          {selectedVideo?.audioPlayhtStatus == 'pending' ? <div className={Styles.overlay} style={{ zIndex: 11111, backgroundColor: 'green' }}>Audio Pending</div> : null}
          {selectedVideo?.audioPlayhtStatus == 'error' ? <div className={Styles.overlayError} style={{ zIndex: 11111, cursor: 'pointer' }} onClick={() => { regenerateAudio({script: videoScriptId.videoObj.script, id: videoScriptId._id}) }}>Audio Error</div> : null}

          <div style={outlineStyle}>
            {ManageTemplates[presentationType][index + 1](selectedVideo)}
          </div>
          <p className={Styles.caption}>
            <strong>{titlePreview}</strong>
          </p>
        </div>
      </abbr>
    );
  } catch (e) {
    console.log('SlideComponent...', e)
    return <></>
  }
};

export default memo(SlideComponent);