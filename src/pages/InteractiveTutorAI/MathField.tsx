import { useCallback, useMemo, useState, type DetailedHTMLProps, type HTMLAttributes } from "react";
import "mathlive";
import "../../../node_modules/mathlive/mathlive-static.css";
import styles from "./styles.module.scss";

type MathFieldProps = {
  value: string;
  onChange?: (latex: string) => void;
  placeholder?: string;
};

declare global {
  interface Window {
    //@ts-ignore
    mathVirtualKeyboard?: {
      show: () => void;
      hide: () => void;
    };
  }
  namespace JSX {
    interface IntrinsicElements {
      "math-field": DetailedHTMLProps<HTMLAttributes<Element>, Element> & {
        virtualkeyboardmode?: string;
      };
    }
  }
}

const MathField = ({ value, onChange, placeholder }: MathFieldProps) => {
  const [ready, setReady] = useState(false);

  const handleRef = useCallback(
    (el: any) => {
      if (!el) {
        setReady(false);
        return;
      }

      if (typeof el.setOptions === "function") {
        el.setOptions({
          readOnly: false,
          virtualKeyboardMode: "manual",
          placeholder,
        });
      } else {
        el.virtualKeyboardMode = "manual";
        el.placeholder = placeholder ?? "";
      }

      const handleFocusIn = () => window.mathVirtualKeyboard?.show();
      const handleFocusOut = () => window.mathVirtualKeyboard?.hide();

      el.addEventListener("focusin", handleFocusIn);
      el.addEventListener("focusout", handleFocusOut);

      setReady(true);

      return () => {
        el.removeEventListener("focusin", handleFocusIn);
        el.removeEventListener("focusout", handleFocusOut);
      };
    },
    [placeholder]
  );

  const mathFieldValue = useMemo(() => value ?? "", [value]);

  return (
    <math-field
      ref={handleRef}
      className={styles.MathFieldElement}
      virtualkeyboardmode="manual"
      onInput={(event: any) => onChange?.(event.target?.value ?? "")}
    >
      {ready ? mathFieldValue : ""}
    </math-field>
  );
};

export default MathField;
