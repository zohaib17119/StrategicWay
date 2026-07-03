import { useCallback, useEffect, useId, useRef, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import Styles from "./styles.module.scss";

export type RequirementItem = {
  label: string;
  met: boolean;
};

type FieldRequirementsHintProps = {
  title: string;
  items: RequirementItem[];
  hasIssue: boolean;
  a11yLabel: string;
};

const FieldRequirementsHint = ({ title, items, hasIssue, a11yLabel }: FieldRequirementsHintProps) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const triggerClass = [
    Styles.trigger,
    hasIssue && Styles.triggerIssue,
    open && !hasIssue && Styles.triggerOpen,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={Styles.wrap} ref={wrapRef}>
      <button
        type="button"
        className={triggerClass}
        aria-label={a11yLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <IoInformationCircleOutline size={22} aria-hidden />
      </button>
      {open && (
        <div id={panelId} className={Styles.panel} role="region" aria-label={title}>
          <p className={Styles.panelTitle}>{title}</p>
          <ul className={Styles.list}>
            {items.map((item) => (
              <li
                key={item.label}
                className={`${Styles.item} ${item.met ? Styles.itemMet : Styles.itemUnmet}`}
              >
                <span className={Styles.icon} aria-hidden>
                  {item.met ? (
                    <FaCheck color="var(--primary)" size={12} />
                  ) : (
                    <FaTimes color="var(--red)" size={12} />
                  )}
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FieldRequirementsHint;
