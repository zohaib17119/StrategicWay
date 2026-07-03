import { memo, useEffect, useMemo, useRef, useState, useCallback, type ReactNode } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FiDownload, FiMaximize2, FiMinimize2 } from "react-icons/fi";
import styles from "./styles.module.scss";
import { BlockMath } from "react-katex";

export type LessonOverlayEntry = {
  key: string;
  type: "summary" | "equation";
  createdAt: string;
  summaryText?: string;
  equations?: {
    latex: string;
    context?: string;
    imageUrl?: string | null;
  }[];
};

type LessonOverlayProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  entries: LessonOverlayEntry[];
  expanded?: boolean;
  onToggleExpand?: () => void;
  latestEntryKey?: string | null;
  onEquationOpen?: (entry: LessonOverlayEntry) => void;
};

const LessonOverlay = ({
  visible,
  title,
  onClose,
  entries,
  expanded = false,
  onToggleExpand,
  latestEntryKey,
  onEquationOpen,
}: LessonOverlayProps) => {
  const listWrapperRef = useRef<HTMLDivElement | null>(null);
  const exportRef = useRef<HTMLDivElement | null>(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const wrapper = listWrapperRef.current;
    if (!wrapper) return;
    wrapper.scrollTop = wrapper.scrollHeight;
  }, [entries, visible, latestEntryKey]);

  const formattedTitle = useMemo(() => title?.trim() || "Lesson Highlights", [title]);

  const formatTimestamp = useCallback((value: string) => {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return '';
    }
    return parsed.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }, []);

  const handleExport = useCallback(async () => {
    if (!exportRef.current || !entries.length) return;
    try {
      setExporting(true);
      const [{ default: jsPDF }, html2canvasModule] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);

      const html2canvas:any = html2canvasModule.default ?? html2canvasModule;

      const canvas = await html2canvas(exportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ unit: 'pt', format: 'letter', orientation: 'portrait' });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const marginX = 40;
      const marginY = 40;
      const availableHeight = pageHeight - marginY * 2;
      const imgWidth = pageWidth - marginX * 2;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let offsetY = 0;

      pdf.addImage(imgData, 'PNG', marginX, marginY, imgWidth, imgHeight);
      heightLeft -= availableHeight;
      offsetY += availableHeight;

      while (heightLeft > 0) {
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', marginX, marginY - offsetY, imgWidth, imgHeight);
        heightLeft -= availableHeight;
        offsetY += availableHeight;
      }

      const safeTitle = formattedTitle.replace(/[\\/:*?"<>|]+/g, '-');
      pdf.save(`lesson-summary-${safeTitle || 'lesson'}.pdf`);
    } catch (error) {
      console.error('Failed to export lesson overlay summary', error);
    } finally {
      setExporting(false);
    }
  }, [entries, formattedTitle]);

  const renderEquationPreview = useCallback(
    (entry: LessonOverlayEntry): ReactNode => {
      if (!entry.equations?.length) {
        return null;
      }

      return (
        <div className={styles.equationPreview}>
          {entry.equations.slice(0, 2).map((eq, idx) => {
            const latex = typeof eq?.latex === 'string' ? eq.latex.trim() : '';
            if (!latex) {
              return null;
            }

            let mathNode: ReactNode;
            try {
              mathNode = (
                <div className={styles.equationMathPreview}>
                  <BlockMath math={latex} errorColor="#ff6b6b" />
                </div>
              );
            } catch (error) {
              console.error('Failed to render overlay equation preview', error);
              mathNode = (
                <code className={styles.equationFallback}>
                  {latex.length > 80 ? `${latex.slice(0, 77)}...` : latex}
                </code>
              );
            }

            return (
              <div key={`${entry.key}-eq-${idx}`} className={styles.equationPreviewItem}>
                {eq.context ? <p className={styles.equationContext}>{eq.context}</p> : null}
                {mathNode}
              </div>
            );
          })}
          {entry.equations.length > 2 ? (
            <p className={styles.moreEquations}>+{entry.equations.length - 2} more</p>
          ) : null}
          <button
            type="button"
            className={styles.equationButton}
            onClick={() => onEquationOpen?.(entry)}
          >
            View equations
          </button>
        </div>
      );
    },
    [onEquationOpen]
  );

  const renderEntry = useCallback(
    (entry: LessonOverlayEntry) => {
      const isActive = entry.key === latestEntryKey;

      return (
        <article key={entry.key} className={`${styles.entry} ${isActive ? styles.entryActive : ""}`}>
          <header className={styles.entryMeta}>
            <span className={styles.entryType} data-type={entry.type}>
              {entry.type === "summary" ? "Summary" : "Equation"}
            </span>
            <time className={styles.entryTime} dateTime={entry.createdAt}>
              {formatTimestamp(entry.createdAt)}
            </time>
          </header>

          {entry.type === "summary" && entry.summaryText ? (
            <p className={styles.text}>{entry.summaryText}</p>
          ) : null}

          {entry.type === "equation" ? renderEquationPreview(entry) : null}
        </article>
      );
    },
    [formatTimestamp, latestEntryKey, renderEquationPreview]
  );

  if (!visible) return null;

  return (
    <>
      <div className={`${styles.panel} ${expanded ? styles.panelExpanded : ""}`}>
        <div className={styles.actions}>
          {entries.length ? (
            <button
              type="button"
              className={`${styles.actionButton} ${styles.export}`}
            onClick={handleExport}
            aria-label="Download lesson summary"
            disabled={exporting}
          >
            <FiDownload />
          </button>
        ) : null}
        {onToggleExpand ? (
          <button
            type="button"
            className={styles.actionButton}
            onClick={onToggleExpand}
            aria-label={expanded ? "Collapse lesson summary" : "Expand lesson summary"}
          >
            {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
        ) : null}
        <button
          type="button"
          className={`${styles.actionButton} ${styles.close}`}
          onClick={onClose}
          aria-label="Close lesson summary"
        >
          <AiOutlineClose />
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.heading}>{formattedTitle}</div>
        {entries.length === 0 ? (
          <p className={styles.placeholder}>Highlights will appear here as you chat with Booker.</p>
        ) : (
          <div ref={listWrapperRef} className={styles.listWrapper}>
            {entries.map(renderEntry)}
          </div>
        )}
      </div>
      </div>
      <div className={styles.exportContainer} ref={exportRef} aria-hidden>
        <header className={styles.exportHeader}>
          <h2 className={styles.exportTitle}>{formattedTitle}</h2>
          <p className={styles.exportSubheading}>Generated summary of Booker × Learner conversation</p>
        </header>
        <section className={styles.exportEntries}>
          {entries.length ? (
            entries.map((entry, idx) => (
              <article key={`export-${entry.key}`} className={styles.exportEntry}>
                <header className={styles.exportEntryHeader}>
                  <span className={styles.exportEntryType}>{entry.type === 'summary' ? 'Summary' : 'Equations'}</span>
                  <time className={styles.exportEntryTime} dateTime={entry.createdAt}>
                    {formatTimestamp(entry.createdAt)}
                  </time>
                </header>
                {entry.type === 'summary' && entry.summaryText ? (
                  <p className={styles.exportText}>{entry.summaryText}</p>
                ) : null}
                {entry.type === 'equation' && entry.equations?.length ? (
                  <div className={styles.exportEquations}>
                    {entry.equations.map((eq, eqIndex) => (
                      <div key={`${entry.key}-export-eq-${eqIndex}`} className={styles.exportEquationItem}>
                        {eq.context ? <p className={styles.exportEquationContext}>{eq.context}</p> : null}
                        {eq.latex ? (
                          <div className={styles.exportEquationMath}>
                            <BlockMath math={eq.latex} errorColor="#ff6b6b" />
                          </div>
                        ) : null}
                        {eq.imageUrl ? (
                          <img
                            src={eq.imageUrl}
                            alt={eq.latex || `Equation ${eqIndex + 1}`}
                            className={styles.exportEquationImage}
                          />
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            ))
          ) : (
            <p className={styles.exportEmpty}>Highlights will appear here once Booker responds.</p>
          )}
        </section>
      </div>
    </>
  );
};

export default memo(LessonOverlay);
