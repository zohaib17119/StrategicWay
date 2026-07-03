import { memo } from "react";
import type { CSSProperties } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";
import styles from "./styles.module.scss";
import { BlockMath } from "react-katex";
import { LEARNING_AI_THEME, mixWithWhite, withOpacity } from "../../theme";

const equationViewerTheme = {
  surface: LEARNING_AI_THEME.palette.darkSecondary,
  border: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.65),
  text: "#ffffff",
  subtleSurface: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.32),
  accent: LEARNING_AI_THEME.palette.primary,
  accentSoft: withOpacity(LEARNING_AI_THEME.palette.primary, 0.22),
  iconButton: withOpacity(LEARNING_AI_THEME.palette.primary, 0.25),
  iconButtonText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.88),
  closeButton: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.55),
  closeButtonText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.78),
  placeholder: mixWithWhite(LEARNING_AI_THEME.palette.darkPrimary, 0.85),
  badgeBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.3),
  badgeText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.92),
  context: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.7),
  mathWrapper: withOpacity(LEARNING_AI_THEME.palette.darkPrimary, 0.38),
  latexBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.52),
  latexText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.78),
};

const SafeBlockMath = memo(({ value }: { value: string }) => {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    return (
      <div className={styles.mathEquation}>
        <BlockMath math={trimmed} errorColor="#ff6b6b" />
      </div>
    );
  } catch (error) {
    console.error('Failed to render equation in viewer', error);
    return <code className={styles.latex}>{trimmed}</code>;
  }
});

type EquationItem = {
  latex: string;
  context?: string;
  imageUrl?: string | null;
};

type EquationViewerProps = {
  visible: boolean;
  onClose: () => void;
  equations: EquationItem[];
  loading?: boolean;
  title?: string;
  expanded?: boolean;
  onToggleExpand?: () => void;
};

const EquationViewer = ({
  visible,
  onClose,
  equations,
  loading = false,
  title,
  expanded = false,
  onToggleExpand,
}: EquationViewerProps) => {
  if (!visible) return null;

  const viewerStyle: CSSProperties = {
    background: equationViewerTheme.surface, // previously var(--learning-ai-overlay-surface, rgba(15, 27, 55, 0.92))
    border: `1px solid ${equationViewerTheme.border}`,
    color: equationViewerTheme.text,
  };

  const iconButtonStyle: CSSProperties = {
    background: equationViewerTheme.iconButton, // previously rgba(255, 255, 255, 0.1)
    color: equationViewerTheme.iconButtonText,
  };

  const closeButtonStyle: CSSProperties = {
    background: equationViewerTheme.closeButton, // previously rgba(255, 255, 255, 0.1)
    color: equationViewerTheme.closeButtonText,
  };

  const placeholderStyle: CSSProperties = {
    color: equationViewerTheme.placeholder, // previously rgba(255, 255, 255, 0.7)
  };

  return (
    <aside className={`${styles.viewer} ${expanded ? styles.viewerExpanded : ''}`} style={viewerStyle}>
      <header className={styles.header}>
        <div className={styles.heading}>{title ?? 'Equation Details'}</div>
        <div className={styles.headerActions}>
          {onToggleExpand ? (
            <button
              type="button"
              className={styles.iconButton}
              style={iconButtonStyle}
              onClick={onToggleExpand}
              aria-label={expanded ? "Collapse equation viewer" : "Expand equation viewer"}
            >
              {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
            </button>
          ) : null}
        <button
          type="button"
          className={styles.closeButton}
          style={closeButtonStyle}
          onClick={onClose}
          aria-label="Close equation viewer"
        >
          <AiOutlineClose />
        </button>
        </div>
      </header>

      <div className={styles.body}>
        {loading ? (
          <p className={styles.placeholder} style={placeholderStyle}>Loading equations…</p>
        ) : equations.length === 0 ? (
          <p className={styles.placeholder} style={placeholderStyle}>No equation details available.</p>
        ) : (
          <ul className={styles.list}>
            {equations.map((eq, index) => (
              <li
                key={`${eq.latex}-${index}`}
                className={styles.item}
                style={{
                  background: equationViewerTheme.subtleSurface, // previously rgba(255, 255, 255, 0.05)
                  border: `1px solid ${withOpacity(LEARNING_AI_THEME.palette.primary, 0.35)}`,
                }}
              >
                <header className={styles.itemHeader}>
                  <span
                    className={styles.itemBadge}
                    style={{
                      background: equationViewerTheme.badgeBackground, // previously rgba(161, 207, 255, 0.28)
                      color: equationViewerTheme.badgeText,
                    }}
                  >
                    Step {index + 1}
                  </span>
                  {eq.context ? (
                    <p
                      className={styles.context}
                      style={{ color: equationViewerTheme.context }} // previously rgba(255, 255, 255, 0.78)
                    >
                      {eq.context}
                    </p>
                  ) : null}
                </header>
                {typeof eq.latex === 'string' && eq.latex.trim().length ? (
                  <div
                    className={styles.mathWrapper}
                    style={{ background: equationViewerTheme.mathWrapper }} // previously rgba(12, 40, 86, 0.4)
                  >
                    <SafeBlockMath value={eq.latex} />
                  </div>
                ) : null}
                {eq.imageUrl ? (
                  <img src={eq.imageUrl} alt={eq.latex} className={styles.image} />
                ) : null}
                {!eq.imageUrl && (!eq.latex || !eq.latex.trim().length) ? (
                  <code
                    className={styles.latex}
                    style={{
                      background: equationViewerTheme.latexBackground, // previously rgba(0, 0, 0, 0.35)
                      color: equationViewerTheme.latexText,
                    }}
                  >
                    Equation details unavailable.
                  </code>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};

export default memo(EquationViewer);
