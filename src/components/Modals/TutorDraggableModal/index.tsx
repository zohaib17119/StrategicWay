import { useEffect, useId, useRef } from "react";
import Modal from "react-bootstrap/Modal";
import "./style.css";

interface TutorModalProps {
  show: boolean;
  setShow: (value: boolean) => void;
  Component: any;
  header?: string;
  backdrop?: boolean | "static";
  fullScreen?: true | string;
  customClasses?: string;
  size?: "w-600" | "w-800" | "w-500";
  allowBodyScroll?: boolean;
  enableDrag?: boolean;
  /** Min padding from viewport edges when dragging */
  dragPadding?: number;
  /** Optional: CSS selector used as the drag handle (defaults to .modal-header) */
  dragHandleSelector?: string;
}

const sanitizeId = (value: string) => value.replace(/[:]/g, "");

type Point = { x: number; y: number };

function TutorDraggableModal({
  show,
  setShow,
  Component,
  header,
  backdrop = false,
  fullScreen = "sm-down",
  customClasses = "",
  size = "w-500",
  allowBodyScroll = true,
  enableDrag = true,
  dragPadding = 8,
  dragHandleSelector,
}: TutorModalProps) {
  const generatedId = sanitizeId(useId());
  const dialogClassName = `tutor-draggable-modal-dialog-${generatedId}`;

  // Drag state refs
  const draggingRef = useRef(false);
  const primedForDragRef = useRef(false); // after pointerdown, before threshold passed
  const pointerIdRef = useRef<number | null>(null);
  const pointerOffsetRef = useRef<Point>({ x: 0, y: 0 }); // pointer - dialog.left/top at start
  const startPointerRef = useRef<Point>({ x: 0, y: 0 }); // where pointerdown happened
  const posRef = useRef<Point>({ x: 0, y: 0 }); // current dialog left/top

  // For body scroll restoration
  const previousOverflowRef = useRef<string | null>(null);
  const previousPaddingRef = useRef<string | null>(null);

  // ---- Allow body scroll logic (same semantics you had) ----
  useEffect(() => {
    if (!allowBodyScroll) return;
    if (show) {
      if (previousOverflowRef.current === null) {
        previousOverflowRef.current = document.body.style.overflow || "";
      }
      if (previousPaddingRef.current === null) {
        previousPaddingRef.current = document.body.style.paddingRight || "";
      }
      document.body.style.overflow = "auto";
      document.body.style.paddingRight = previousPaddingRef.current || "";
    } else if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      document.body.style.paddingRight = previousPaddingRef.current || "";
      previousOverflowRef.current = null;
      previousPaddingRef.current = null;
    }
    return () => {
      if (previousOverflowRef.current !== null) {
        document.body.style.overflow = previousOverflowRef.current;
        document.body.style.paddingRight = previousPaddingRef.current || "";
        previousOverflowRef.current = null;
        previousPaddingRef.current = null;
      }
    };
  }, [allowBodyScroll, show]);

  // ---- Reset position when hidden ----
  useEffect(() => {
    if (show) return;
    posRef.current = { x: 0, y: 0 };
    const dialog = document.querySelector<HTMLDivElement>(
      `.${dialogClassName}`
    );
    if (dialog) {
      dialog.style.left = "";
      dialog.style.top = "";
      dialog.style.position = "";
      dialog.style.margin = "";
      dialog.style.inset = "";
      dialog.style.transform = ""; // in case bootstrap applied anything
    }
  }, [dialogClassName, show]);

  // ---- Attach draggable behavior when shown ----
  useEffect(() => {
    if (!enableDrag || !show) return;

    let raf: number | null = null;
    let detach: (() => void) | null = null;
    let cancelled = false;

    const ATTACH = () => {
      if (cancelled) return;

      const dialog = document.querySelector<HTMLDivElement>(
        `.${dialogClassName}`
      );
      if (!dialog) {
        raf = window.requestAnimationFrame(ATTACH);
        return;
      }

      // Prepare dialog for fixed positioning
      dialog.style.position = "fixed";
      dialog.style.inset = "unset";
      dialog.style.margin = "0";
      dialog.style.transform = "none"; 

      // Center once on open
      const rect = dialog.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = Math.max(dragPadding, Math.round((vw - rect.width) / 2));
      const y = Math.max(dragPadding, Math.round((vh - rect.height) / 2));
      posRef.current = { x, y };
      dialog.style.left = `${x}px`;
      dialog.style.top = `${y}px`;

      // Pick a drag handle (header by default)
      const root = dialog.closest(".modal") || dialog.parentElement || dialog;
      const handle =
        (root?.querySelector(
          dragHandleSelector || ".modal-header"
        ) as HTMLElement | null) || dialog;

      handle.classList.add("tutor-modal-draggable-handle");

const getClamp = (dlg: HTMLElement) => {
  const r = dlg.getBoundingClientRect();
  const vw2 = window.innerWidth;
  const vh2 = window.innerHeight;

  // X: keep fully inside viewport
  const minX = dragPadding;
  const maxX = Math.max(dragPadding, vw2 - r.width - dragPadding);

  let minY: number;
  let maxY: number;

  if (r.height <= vh2 - 2 * dragPadding) {
    // Dialog fits in viewport -> keep whole thing visible
    // e.g. top from padding down to (vh - height - padding)
    minY = dragPadding;
    maxY = vh2 - r.height - dragPadding;
  } else {
    // Dialog taller than viewport -> allow it to go above/below,
    // but keep at least some part onscreen.
    // top can go as high as dragPadding,
    // and as low as vh - height - dragPadding (possibly negative)
    minY = vh2 - r.height - dragPadding; // can be negative
    maxY = dragPadding;
  }

  return {
    clampX: (nx: number) => Math.min(Math.max(nx, minX), maxX),
    clampY: (ny: number) => Math.min(Math.max(ny, minY), maxY),
  };
};


      const DRAG_THRESHOLD = 4; // px until we consider it a drag

      const isInteractiveTarget = (el: HTMLElement) =>
        !!el.closest(
          ".btn-close,[data-bs-dismiss='modal'],button,a,input,textarea,select,[role='button'],[data-drag-exclude]"
        );

      const onPointerDown = (e: PointerEvent) => {
        // Only react to primary button (or touch/pen)
        if (
          e.button !== 0 &&
          e.pointerType !== "touch" &&
          e.pointerType !== "pen"
        )
          return;

        const target = e.target as HTMLElement;
        if (isInteractiveTarget(target)) {
          // Let clicks on close button/controls go through
          return;
        }

        pointerIdRef.current = e.pointerId;
        primedForDragRef.current = true;
        draggingRef.current = false;

        startPointerRef.current = { x: e.clientX, y: e.clientY };

        // record pointer offset relative to dialog's current left/top
        const rectNow = dialog.getBoundingClientRect();
        pointerOffsetRef.current = {
          x: e.clientX - posRef.current.x,
          y: e.clientY - posRef.current.y,
        };

        // DO NOT preventDefault here so clicks can still fire if no drag happens.
        try {
          handle.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (pointerIdRef.current !== e.pointerId) return;

        // If we haven't started a drag yet, check threshold
        if (primedForDragRef.current && !draggingRef.current) {
          const dx = e.clientX - startPointerRef.current.x;
          const dy = e.clientY - startPointerRef.current.y;
          if (
            Math.abs(dx) >= DRAG_THRESHOLD ||
            Math.abs(dy) >= DRAG_THRESHOLD
          ) {
            draggingRef.current = true;
            document.body.classList.add("noSelect");
          } else {
            return;
          }
        }

        if (!draggingRef.current) return;

        const rawX = e.clientX - pointerOffsetRef.current.x;
        const rawY = e.clientY - pointerOffsetRef.current.y;

        const { clampX, clampY } = getClamp(dialog);
        const nx = clampX(rawX);
        const ny = clampY(rawY);
        posRef.current = { x: nx, y: ny };
        dialog.style.left = `${nx}px`;
        dialog.style.top = `${ny}px`;

        // While dragging, avoid scrolling on touch
        if (e.pointerType === "touch") {
          e.preventDefault?.();
        }
      };

      const endDrag = (e?: PointerEvent) => {
        primedForDragRef.current = false;
        if (!draggingRef.current) {
          // Not actually dragging -> let click proceed (close button works)
          return;
        }
        draggingRef.current = false;
        if (pointerIdRef.current !== null) {
          try {
            handle.releasePointerCapture(pointerIdRef.current);
          } catch {
            /* ignore */
          }
        }
        pointerIdRef.current = null;
        document.body.classList.remove("noSelect");
      };

      // Keep in-bounds on window resize
      const onWindowResize = () => {
        const { clampX, clampY } = getClamp(dialog);
        const nx = clampX(posRef.current.x);
        const ny = clampY(posRef.current.y);
        posRef.current = { x: nx, y: ny };
        dialog.style.left = `${nx}px`;
        dialog.style.top = `${ny}px`;
      };

      handle.addEventListener("pointerdown", onPointerDown);
      handle.addEventListener("pointermove", onPointerMove);
      handle.addEventListener("pointerup", endDrag);
      handle.addEventListener("pointercancel", endDrag);
      window.addEventListener("resize", onWindowResize);

      detach = () => {
        primedForDragRef.current = false;
        draggingRef.current = false;
        pointerIdRef.current = null;
        handle.classList.remove("tutor-modal-draggable-handle");
        handle.removeEventListener("pointerdown", onPointerDown);
        handle.removeEventListener("pointermove", onPointerMove);
        handle.removeEventListener("pointerup", endDrag);
        handle.removeEventListener("pointercancel", endDrag);
        window.removeEventListener("resize", onWindowResize);
        document.body.classList.remove("noSelect");
      };
    };

    raf = window.requestAnimationFrame(ATTACH);

    return () => {
      cancelled = true;
      if (raf !== null) window.cancelAnimationFrame(raf);
      if (detach) detach();
    };
  }, [dialogClassName, enableDrag, show, dragPadding, dragHandleSelector]);

  return (
<Modal
  show={show}
  onHide={() => setShow(false)}
  backdrop={backdrop}
  aria-labelledby="tutor-draggable-modal"
  fullscreen={fullScreen}
  className={`${customClasses} ${size}`}
  dialogClassName={dialogClassName}
  enforceFocus={false}
>
      {header ? (
        <Modal.Header closeButton>
          <Modal.Title id="tutor-draggable-modal">{header}</Modal.Title>
        </Modal.Header>
      ) : null}
      <Modal.Body>{Component}</Modal.Body>
    </Modal>
  );
}

export default TutorDraggableModal;
