import { memo, RefObject, MutableRefObject } from "react";
import { BlockMath } from "react-katex";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";
import { AiOutlineClose } from "react-icons/ai";
import styles from "./styles.module.scss";

type EquationItem = {
  id: string;
  latex: string;
  context?: string;
  imageUrl?: string | null;
};

type EquationPanelProps = {
  equations: EquationItem[];
  expanded: boolean;
  visible: boolean;
  loading?: boolean;
  onToggleExpand: () => void;
  onClose: () => void;
  scrollRef?: RefObject<HTMLDivElement> | MutableRefObject<HTMLDivElement | null>;
};

const EquationPanel = ({
  equations,
  expanded,
  visible,
  loading = false,
  onToggleExpand,
  onClose,
  scrollRef,
}: EquationPanelProps) => {
  if (!visible) return null;

  return (
    <aside className={`${styles.EquationPanel} ${expanded ? styles.EquationExpanded : ""}`}>
      <header>
        <div>
          <p className={styles.EquationTitle}>Equations view</p>
          <p className="f14" style={{ color: "rgba(255,255,255,0.6)", marginBottom: 0 }}>
            Steps that the tutor surfaced during this session
          </p>
        </div>
        <div className={styles.EquationActions}>
          <button type="button" className={styles.IconButton} onClick={onToggleExpand}>
            {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
          <button type="button" className={styles.IconButton} onClick={onClose}>
            <AiOutlineClose />
          </button>
        </div>
      </header>

      {loading ? (
        <div className={styles.EquationLoading}>
          <div className={styles.LoadingSpinner}></div>
          <p>Loading equations...</p>
        </div>
      ) : !equations.length ? (
        <div className={styles.EquationEmpty}>
          Equations shared during the tutor session will show here.
        </div>
      ) : (
        <div className={styles.EquationList} ref={scrollRef}>
          {equations.map((equation, index) => (
            <article key={equation.id} className={styles.EquationCard}>
              <span className={styles.EquationStepBadge}>
                Step {index + 1}
              </span>
              {equation.context ? (
                <p className={styles.EquationContext}>{equation.context}</p>
              ) : null}
              {equation.imageUrl ? (
                <div className={styles.EquationImageWrapper}>
                  <img 
                    src={equation.imageUrl} 
                    alt={equation.latex || "Equation visualization"} 
                    className={styles.EquationImage}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </div>
              ) : null}
              {equation.latex && equation.latex.trim() ? (
                <div className={styles.EquationLatex}>
                  <BlockMath math={equation.latex} errorColor="#ff6b6b" />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </aside>
  );
};

export default memo(EquationPanel);
export type { EquationItem };
