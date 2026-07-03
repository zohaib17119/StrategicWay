import React, { useState, memo, useMemo, CSSProperties } from 'react';
import classNames from 'classnames';
import Styles from './SlideComponent.module.css';
import LoadingThumbnail from './Loading_icon.gif'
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
  changeSlide: (videoId?: string, status?: string) => void;
  /**
   * Optional callback triggered when user presses "Generate Again" on a slide
   * that has not been generated yet.
   */
  generateAgain?: (slide: Slide) => void;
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
  generateAgain = () => {},
  slide,
  index,
  selectedIndex,
}) => {
  const [hover, setHover] = useState(false);

  const { Title = '', videoStatus = 'not_generated', gif, thumbnail, videoId } = slide;

  const isNotGenerated = videoStatus === 'not_generated';
  const isInProgress = videoStatus === 'in_progress';
  const isComplete = videoStatus === 'complete';
  const isSelected = selectedIndex === index + 1;

  /* ---------- Choose correct thumbnail / GIF ---------- */
  const src = useMemo(() => {
    if (isComplete) {
      if (hover && gif) return gif;
      return gif ?? thumbnail ?? LoadingThumbnail;
    }
    return LoadingThumbnail;
  }, [hover, gif, thumbnail, isComplete]);

  /* ---------- Styles ---------- */
  const outlineStyle: CSSProperties = {
    outline: hover ? '5px solid grey' : isSelected ? '5px solid darkgrey' : 'none',
    cursor: 'pointer',
  };

  const containerStyle: CSSProperties = {
    position: 'relative',
    opacity: isNotGenerated ? 0.7 : 1,
    border: isNotGenerated ? '1px dashed #bbb' : undefined,
  };

  /* ---------- Handlers ---------- */
  const handleClick = () => {
    if (!isNotGenerated) changeSlide(videoId, videoStatus);
  };

  const handleGenerateAgain = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent parent click
    generateAgain(slide);
  };

  const titlePreview = Title.length > 20 ? `${Title.slice(0, 20)}…` : Title;

  return (
    <abbr title={Title}>
      <div
        key={index}
        className={classNames(Styles.Slide)}
        onClick={handleClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={containerStyle}
      >
        {isInProgress && <div className={Styles.overlay}>Generating…</div>}

        <img fetchPriority="high" decoding="async"src={src} alt={`Slide ${index + 1}`} style={outlineStyle} />

        {isNotGenerated && (
          <div className={Styles.regen} onClick={handleGenerateAgain}>
            Generate Again
          </div>
        )}

        <p className={Styles.caption}>
          <strong>{titlePreview}</strong>
        </p>
      </div>
    </abbr>
  );
};

export default memo(SlideComponent);