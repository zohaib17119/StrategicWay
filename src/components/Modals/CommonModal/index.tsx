import Modal from "react-bootstrap/Modal";
import React, { useEffect, useRef, useState } from "react";
import "./style.css";

interface ICommonModal {
  show: boolean;
  setShow: (param: boolean) => void;
  Component: React.ReactNode;
  header?: string;
  backdrop?: boolean | "static";
  fullScreen?: true | string;
  customClasses?: string;
  size?: "w-600" | "w-800" | "w-500" | "fullscreen";
  completeProfileModal?: boolean;

  /** Enable dragging the modal dialog */
  draggable?: boolean;
  /** CSS selector for a drag handle inside the modal content (defaults to .modal-header or [data-drag-handle]) */
  dragHandleSelector?: string;
  /** Min padding to keep dialog within viewport while dragging */
  dragPadding?: number;

  /** If true, don't lock document scroll when modal is open */
  allowBodyScroll?: boolean;
}

type Point = { x: number; y: number };

function CommonModal({
  completeProfileModal = false,
  show,
  setShow,
  Component,
  header,
  backdrop = true,
  fullScreen = "sm-down",
  customClasses = "",
  size = "w-500",

  draggable = false,
  dragHandleSelector,
  dragPadding = 8,
  allowBodyScroll = false,
}: ICommonModal) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ grabbing: boolean; offset: Point }>({
    grabbing: false,
    offset: { x: 0, y: 0 },
  });
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });

  // Control document scroll when modal shown
  useEffect(() => {
    if (!show) return;
    const prevOverflow = document.body.style.overflow;
    if (!allowBodyScroll) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [show, allowBodyScroll]);

  // On show, capture dialog and center it once (safe selector, no customClasses required)
  useEffect(() => {
    if (!show || !draggable) return;

    const dialog = document.querySelector<HTMLDivElement>(
      ".modal.show .rb-draggable-dialog"
    );
    if (!dialog) return;

    dialogRef.current = dialog;

    // Make it positionable
    dialog.style.position = "fixed";
    dialog.style.inset = "unset";
    dialog.style.margin = "0";
    dialog.classList.add("rb-draggable-dialog");

    const id = requestAnimationFrame(() => {
      const rect = dialog.getBoundingClientRect();
      // lock current width so Bootstrap doesn't recalc on move
      if (rect.width) dialog.style.width = `${rect.width}px`;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = Math.max(dragPadding, Math.round((vw - rect.width) / 2));
      const y = Math.max(dragPadding, Math.round((vh - rect.height) / 2));
      setPos({ x, y });
      dialog.style.left = `${x}px`;
      dialog.style.top = `${y}px`;
    });

    return () => {
      cancelAnimationFrame(id);
    };
  }, [show, draggable, dragPadding]);

  // Keep inside viewport on resize
  useEffect(() => {
    if (!show || !draggable) return;
    const onResize = () => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const rect = dialog.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxX = Math.max(dragPadding, vw - rect.width - dragPadding);
      const maxY = Math.max(dragPadding, vh - rect.height - dragPadding);
      const nx = Math.min(Math.max(pos.x, dragPadding), maxX);
      const ny = Math.min(Math.max(pos.y, dragPadding), maxY);
      setPos({ x: nx, y: ny });
      dialog.style.left = `${nx}px`;
      dialog.style.top = `${ny}px`;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [show, draggable, pos.x, pos.y, dragPadding]);

  // Bind drag start on handle
  useEffect(() => {
    if (!show || !draggable) return;

    const dialog = document.querySelector<HTMLDivElement>(
      ".modal.show .rb-draggable-dialog"
    );
    if (!dialog) return;
    dialogRef.current = dialog;

    // Find a handle inside THIS modal: default to header or [data-drag-handle]
    const root = dialog.closest<HTMLElement>(".modal");
    const handle =
      root?.querySelector<HTMLElement>(
        dragHandleSelector || ".modal-header, [data-drag-handle]"
      ) || dialog;

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // let interactive things (incl. close button) work normally
      if (
        target.closest(
          ".btn-close,[data-bs-dismiss='modal'],button,a,input,textarea,select,[role='button'],[data-drag-exclude]"
        )
      ) {
        return;
      }

      const rect = dialog.getBoundingClientRect();
      dragRef.current = {
        grabbing: true,
        offset: { x: e.clientX - rect.left, y: e.clientY - rect.top },
      };
      // only prevent default if we actually start dragging
      e.preventDefault();
      document.body.classList.add("noSelect");
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const target = e.target as HTMLElement;

      if (
        target.closest(
          ".btn-close,[data-bs-dismiss='modal'],button,a,input,textarea,select,[role='button'],[data-drag-exclude]"
        )
      ) {
        return;
      }

      const rect = dialog.getBoundingClientRect();
      dragRef.current = {
        grabbing: true,
        offset: { x: t.clientX - rect.left, y: t.clientY - rect.top },
      };
      document.body.classList.add("noSelect");
    };

    handle.addEventListener("mousedown", onMouseDown);
    handle.addEventListener("touchstart", onTouchStart);

    return () => {
      handle.removeEventListener("mousedown", onMouseDown);
      handle.removeEventListener("touchstart", onTouchStart);
      document.body.classList.remove("noSelect");
      dragRef.current.grabbing = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, draggable, dragHandleSelector]);

  // Drag move/end listeners
  useEffect(() => {
    if (!show || !draggable) return;

    const onMove = (clientX: number, clientY: number) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const rect = dialog.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rawX = clientX - dragRef.current.offset.x;
      const rawY = clientY - dragRef.current.offset.y;

      const maxX = Math.max(dragPadding, vw - rect.width - dragPadding);
      const maxY = Math.max(dragPadding, vh - rect.height - dragPadding);

      const nx = Math.min(Math.max(rawX, dragPadding), maxX);
      const ny = Math.min(Math.max(rawY, dragPadding), maxY);

      setPos({ x: nx, y: ny });
      dialog.style.left = `${nx}px`;
      dialog.style.top = `${ny}px`;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.grabbing) return;
      onMove(e.clientX, e.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current.grabbing) return;
      const t = e.touches[0];
      if (!t) return;
      onMove(t.clientX, t.clientY);
      e.preventDefault();
    };

    const end = () => {
      if (!dragRef.current.grabbing) return;
      dragRef.current.grabbing = false;
      document.body.classList.remove("noSelect");
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", end);
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("touchend", end);
    document.addEventListener("touchcancel", end);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", end);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", end);
      document.removeEventListener("touchcancel", end);
      document.body.classList.remove("noSelect");
    };
  }, [show, draggable, dragPadding]);

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      backdrop={backdrop}
      aria-labelledby="contained-modal-title-vcenter"
      centered
      fullscreen={fullScreen}
      className={`${customClasses} ${size} ${
        completeProfileModal ? "custom-dark-backdrop" : ""
      }`}
      contentClassName={completeProfileModal ? "no-padding-content" : ""}
      // <- key: stable class to query the dialog reliably
      dialogClassName={draggable ? "rb-draggable-dialog" : undefined}
    >
      {!!header && (
        <Modal.Header
          closeButton
          className={`${completeProfileModal ? "no-modal-padding" : ""} ${
            draggable ? "dragHandle" : ""
          }`}
          // You may also add data-drag-handle on any inner element (e.g., title wrapper)
        >
          <Modal.Title id="contained-modal-title-vcenter">{header}</Modal.Title>
        </Modal.Header>
      )}

      <Modal.Body
        className={completeProfileModal ? "no-modal-body-padding" : ""}
      >
        {Component}
      </Modal.Body>
    </Modal>
  );
}

export default CommonModal;
