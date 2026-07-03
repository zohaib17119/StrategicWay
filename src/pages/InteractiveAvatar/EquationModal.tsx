import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import CroppedImageComponent from "src/components/CroppedImageComponent";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type EquationModalProps = {
  show: boolean;
  onHide: () => void;
  equations: string[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
};

type Point = { x: number; y: number };
type Size = { w: number; h: number };
type Dir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export const EquationModal = ({
  show,
  onHide,
  equations,
  currentIndex,
  onNext,
  onPrev,
}: EquationModalProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });
  const [size, setSize] = useState<Size>({ w: 720, h: 520 });

  const dragData = useRef<{ grabbing: boolean; offset: Point }>({
    grabbing: false,
    offset: { x: 0, y: 0 },
  });

  const resizeData = useRef<{
    resizing: boolean;
    dir: Dir | null;
    startMouse: Point;
    startPos: Point;
    startSize: Size;
  }>({
    resizing: false,
    dir: null,
    startMouse: { x: 0, y: 0 },
    startPos: { x: 0, y: 0 },
    startSize: { w: 0, h: 0 },
  });

  const MIN_W = 360;
  const MIN_H = 280;
  const PADDING = 8;

  // Center and measure on open
  useEffect(() => {
    if (!show) return;
    const id = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;

      // If CSS sets width/height, capture them once
      const rect = card.getBoundingClientRect();
      const w = Math.max(MIN_W, Math.round(rect.width || size.w));
      const h = Math.max(MIN_H, Math.round(rect.height || size.h));
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      setSize({ w, h });
      setPos({
        x: Math.max(PADDING, Math.round((vw - w) / 2)),
        y: Math.max(PADDING, Math.round((vh - h) / 2)),
      });
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  // Keep inside viewport on resize
  useEffect(() => {
    if (!show) return;
    const onWinResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      setSize((s) => ({
        w: Math.min(Math.max(s.w, MIN_W), Math.max(MIN_W, vw - PADDING * 2)),
        h: Math.min(Math.max(s.h, MIN_H), Math.max(MIN_H, vh - PADDING * 2)),
      }));

      setPos((p) => {
        const maxX = Math.max(PADDING, vw - size.w - PADDING);
        const maxY = Math.max(PADDING, vh - size.h - PADDING);
        return {
          x: Math.min(Math.max(p.x, PADDING), maxX),
          y: Math.min(Math.max(p.y, PADDING), maxY),
        };
      });
    };
    window.addEventListener("resize", onWinResize);
    return () => window.removeEventListener("resize", onWinResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, size.w, size.h]);

  const hasEquations = Array.isArray(equations) && equations.length > 0;

  // --- Drag (mouse)
  const onHeaderMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragData.current = {
      grabbing: true,
      offset: { x: e.clientX - rect.left, y: e.clientY - rect.top },
    };
    document.body.classList.add(Styles.noSelect);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (dragData.current.grabbing) {
      const { innerWidth: vw, innerHeight: vh } = window;
      const rawX = e.clientX - dragData.current.offset.x;
      const rawY = e.clientY - dragData.current.offset.y;
      const maxX = Math.max(PADDING, vw - size.w - PADDING);
      const maxY = Math.max(PADDING, vh - size.h - PADDING);
      setPos({
        x: Math.min(Math.max(rawX, PADDING), maxX),
        y: Math.min(Math.max(rawY, PADDING), maxY),
      });
    } else if (resizeData.current.resizing) {
      performResize({ x: e.clientX, y: e.clientY });
    }
  };

  const endMouse = () => {
    if (dragData.current.grabbing || resizeData.current.resizing) {
      dragData.current.grabbing = false;
      resizeData.current.resizing = false;
      document.body.classList.remove(Styles.noSelect);
    }
  };

  useEffect(() => {
    if (!show) return;
    const mm = (e: MouseEvent) => onMouseMove(e);
    const mu = () => endMouse();
    document.addEventListener("mousemove", mm);
    document.addEventListener("mouseup", mu);
    return () => {
      document.removeEventListener("mousemove", mm);
      document.removeEventListener("mouseup", mu);
      document.body.classList.remove(Styles.noSelect);
      dragData.current.grabbing = false;
      resizeData.current.resizing = false;
    };
  }, [show, size.w, size.h]);

  // --- Drag (touch)
  const onHeaderTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragData.current = {
      grabbing: true,
      offset: { x: t.clientX - rect.left, y: t.clientY - rect.top },
    };
    document.body.classList.add(Styles.noSelect);
  };

  const onTouchMove = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    if (dragData.current.grabbing) {
      const { innerWidth: vw, innerHeight: vh } = window;
      const rawX = t.clientX - dragData.current.offset.x;
      const rawY = t.clientY - dragData.current.offset.y;
      const maxX = Math.max(PADDING, vw - size.w - PADDING);
      const maxY = Math.max(PADDING, vh - size.h - PADDING);
      setPos({
        x: Math.min(Math.max(rawX, PADDING), maxX),
        y: Math.min(Math.max(rawY, PADDING), maxY),
      });
    } else if (resizeData.current.resizing) {
      performResize({ x: t.clientX, y: t.clientY });
      e.preventDefault();
    }
  };

  const endTouch = () => {
    if (dragData.current.grabbing || resizeData.current.resizing) {
      dragData.current.grabbing = false;
      resizeData.current.resizing = false;
      document.body.classList.remove(Styles.noSelect);
    }
  };

  useEffect(() => {
    if (!show) return;
    const tm = (e: TouchEvent) => onTouchMove(e);
    const te = () => endTouch();
    document.addEventListener("touchmove", tm, { passive: false });
    document.addEventListener("touchend", te);
    document.addEventListener("touchcancel", te);
    return () => {
      document.removeEventListener("touchmove", tm);
      document.removeEventListener("touchend", te);
      document.removeEventListener("touchcancel", te);
      document.body.classList.remove(Styles.noSelect);
      dragData.current.grabbing = false;
      resizeData.current.resizing = false;
    };
  }, [show, size.w, size.h]);

  // --- Resize logic
  const startResize = (dir: Dir, client: Point) => {
    resizeData.current = {
      resizing: true,
      dir,
      startMouse: client,
      startPos: { ...pos },
      startSize: { ...size },
    };
    document.body.classList.add(Styles.noSelect);
  };

  const onResizeMouseDown = (dir: Dir) => (e: React.MouseEvent) => {
    e.preventDefault();
    startResize(dir, { x: e.clientX, y: e.clientY });
  };
  const onResizeTouchStart = (dir: Dir) => (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    startResize(dir, { x: t.clientX, y: t.clientY });
  };

  const performResize = (mouse: Point) => {
    const { dir, startMouse, startPos, startSize } = resizeData.current;
    if (!dir) return;

    const dx = mouse.x - startMouse.x;
    const dy = mouse.y - startMouse.y;

    let newW = startSize.w;
    let newH = startSize.h;
    let newX = startPos.x;
    let newY = startPos.y;

    // Horizontal
    if (dir.includes("e")) newW = startSize.w + dx;
    if (dir.includes("w")) {
      newW = startSize.w - dx;
      newX = startPos.x + dx;
    }
    // Vertical
    if (dir.includes("s")) newH = startSize.h + dy;
    if (dir.includes("n")) {
      newH = startSize.h - dy;
      newY = startPos.y + dy;
    }

    // Clamp sizes
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxW = Math.max(MIN_W, vw - PADDING * 2);
    const maxH = Math.max(MIN_H, vh - PADDING * 2);

    newW = Math.min(Math.max(newW, MIN_W), maxW);
    newH = Math.min(Math.max(newH, MIN_H), maxH);

    // Adjust position so card stays within viewport
    const maxX = Math.max(PADDING, vw - newW - PADDING);
    const maxY = Math.max(PADDING, vh - newH - PADDING);

    newX = Math.min(Math.max(newX, PADDING), maxX);
    newY = Math.min(Math.max(newY, PADDING), maxY);

    setSize({ w: newW, h: newH });
    setPos({ x: newX, y: newY });
  };

  if (!show) return null;

  return (
    <div className={Styles.EquationModalOverlay}>
      <div
        ref={cardRef}
        className={`${Styles.EquationModalCard} ${Styles.draggableCard} ${Styles.resizableCard}`}
        role="dialog"
        aria-modal="true"
        style={{ left: pos.x, top: pos.y, width: size.w, height: size.h }}
      >
        {/* Resize Handles */}
        {(["n", "s", "e", "w", "ne", "nw", "se", "sw"] as Dir[]).map((d) => (
          <div
            key={d}
            className={`${Styles.resizeHandle} ${Styles["handle_" + d]}`}
            onMouseDown={onResizeMouseDown(d)}
            onTouchStart={onResizeTouchStart(d)}
            aria-label={`Resize ${d.toUpperCase()}`}
            role="separator"
            aria-orientation={
              ["n", "s"].includes(d) ? "horizontal" : "vertical"
            }
          />
        ))}

        <div
          className={`${Styles.EquationModalHeader} ${Styles.dragHandle}`}
          onMouseDown={onHeaderMouseDown}
          onTouchStart={onHeaderTouchStart}
          aria-grabbed={dragData.current.grabbing ? "true" : "false"}
        >
          <h5 className={Styles.EquationModalTitle}>
            Example Equations No.{currentIndex + 1}
          </h5>
          <button
            type="button"
            className={Styles.EquationModalCloseButton}
            aria-label="Close"
            onClick={onHide}
          >
            &times;
          </button>
        </div>

        {/* Body becomes scrollable if content exceeds height */}
        <div className={`${Styles.EquationModalBody} ${Styles.scrollBody}`}>
          {hasEquations ? (
            <div className={Styles.EquationModalContent}>
              <div
                className={Styles.EquationModalImageWrapper}
                style={{ overflow: "hidden" }}
              >
                <CroppedImageComponent query={equations[currentIndex]} />
              </div>
            </div>
          ) : (
            <div className={Styles.EquationModalEmpty}>
              No equations found for this paragraph.
            </div>
          )}
        </div>

        <div className={Styles.EquationModalFooter}>
          <div className={Styles.EquationModalNav}>
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasEquations || currentIndex <= 0}
              aria-label="Previous equation"
            >
              <FiChevronLeft />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasEquations || currentIndex >= equations.length - 1}
              aria-label="Next equation"
            >
              <FiChevronRight />
            </button>
          </div>
          <button
            type="button"
            className={Styles.EquationModalCloseAction}
            onClick={onHide}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
