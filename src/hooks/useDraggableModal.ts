import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

export function useDraggableModal(opts: {
  enabled: boolean;
  modalClass: string; // e.g. "tutor-booker-modal"
  handleRef: React.RefObject<HTMLElement>;
  minPadding?: number; // default 8
}) {
  const { enabled, modalClass, handleRef, minPadding = 8 } = opts;
  const drag = useRef<{ grabbing: boolean; offset: Point }>({
    grabbing: false,
    offset: { x: 0, y: 0 },
  });
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });

  // center on open
  useEffect(() => {
    if (!enabled) return;
    const modalEl = document.querySelector<HTMLElement>(`.${modalClass}`);
    if (!modalEl) return;

    // force positioning so we can move it
    modalEl.style.position = "fixed";
    modalEl.style.inset = "unset"; // in case your CSS sets inset
    modalEl.style.margin = "0"; // avoid Bootstrap centering margins
    const id = requestAnimationFrame(() => {
      const rect = modalEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = Math.max(minPadding, Math.round((vw - rect.width) / 2));
      const y = Math.max(minPadding, Math.round((vh - rect.height) / 2));
      setPos({ x, y });
      modalEl.style.left = `${x}px`;
      modalEl.style.top = `${y}px`;
    });
    return () => cancelAnimationFrame(id);
  }, [enabled, modalClass, minPadding]);

  // keep in view on window resize
  useEffect(() => {
    if (!enabled) return;
    const onWinResize = () => {
      const modalEl = document.querySelector<HTMLElement>(`.${modalClass}`);
      if (!modalEl) return;
      const rect = modalEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxX = Math.max(minPadding, vw - rect.width - minPadding);
      const maxY = Math.max(minPadding, vh - rect.height - minPadding);
      const nx = Math.min(Math.max(pos.x, minPadding), maxX);
      const ny = Math.min(Math.max(pos.y, minPadding), maxY);
      setPos({ x: nx, y: ny });
      modalEl.style.left = `${nx}px`;
      modalEl.style.top = `${ny}px`;
    };
    window.addEventListener("resize", onWinResize);
    return () => window.removeEventListener("resize", onWinResize);
  }, [enabled, modalClass, pos.x, pos.y, minPadding]);

  // drag start
  useEffect(() => {
    if (!enabled) return;
    const handle = handleRef.current;
    if (!handle) return;

    const onMouseDown = (e: MouseEvent) => {
      e.preventDefault();
      const modalEl = document.querySelector<HTMLElement>(`.${modalClass}`);
      if (!modalEl) return;
      const rect = modalEl.getBoundingClientRect();
      drag.current = {
        grabbing: true,
        offset: { x: e.clientX - rect.left, y: e.clientY - rect.top },
      };
      document.body.classList.add("noSelect");
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const modalEl = document.querySelector<HTMLElement>(`.${modalClass}`);
      if (!modalEl) return;
      const rect = modalEl.getBoundingClientRect();
      drag.current = {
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
      drag.current.grabbing = false;
    };
  }, [enabled, modalClass, handleRef]);

  // drag move/end
  useEffect(() => {
    if (!enabled) return;

    const onMove = (clientX: number, clientY: number) => {
      const modalEl = document.querySelector<HTMLElement>(`.${modalClass}`);
      if (!modalEl) return;
      const rect = modalEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const rawX = clientX - drag.current.offset.x;
      const rawY = clientY - drag.current.offset.y;

      const maxX = Math.max(minPadding, vw - rect.width - minPadding);
      const maxY = Math.max(minPadding, vh - rect.height - minPadding);

      const nx = Math.min(Math.max(rawX, minPadding), maxX);
      const ny = Math.min(Math.max(rawY, minPadding), maxY);

      setPos({ x: nx, y: ny });
      modalEl.style.left = `${nx}px`;
      modalEl.style.top = `${ny}px`;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!drag.current.grabbing) return;
      onMove(e.clientX, e.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!drag.current.grabbing) return;
      const t = e.touches[0];
      if (!t) return;
      onMove(t.clientX, t.clientY);
      e.preventDefault();
    };

    const end = () => {
      if (!drag.current.grabbing) return;
      drag.current.grabbing = false;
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
  }, [enabled, modalClass, minPadding]);

  return { pos }; // exposed if you want to read it
}
