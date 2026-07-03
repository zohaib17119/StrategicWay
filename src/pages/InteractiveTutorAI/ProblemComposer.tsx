import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import styles from "./styles.module.scss";
import MathField from "./MathField";
import Button from "src/components/common/Button";

type Segment =
  | { id: string; type: "text"; value: string }
  | { id: string; type: "equation"; latex: string };

type ProblemComposerProps = {
  onChange?: (payload: { serialized: string; segments: Segment[] }) => void;
  disabled?: boolean;
  value?: string; // Initial value to set in the editor
};

const uuid = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const serializeSegments = (segments: Segment[]) =>
  segments
    .map((segment) =>
      segment.type === "text" ? segment.value : ` $$${segment.latex}$$ `
    )
    .join("");

const ProblemComposer = ({ onChange, disabled = false, value }: ProblemComposerProps) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const selectionRef = useRef<Range | null>(null);
  const [equationPanel, setEquationPanel] = useState<{ visible: boolean; latex: string }>({
    visible: false,
    latex: "",
  });
  const [showTipsModal, setShowTipsModal] = useState(false);
  const [segments, setSegments] = useState<Segment[]>([]);
  const valueInitializedRef = useRef(false);
  const previousValueRef = useRef<string | undefined>(undefined);

  const updateSelection = useCallback(() => {
    if (typeof window === "undefined") return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const editor = editorRef.current;
    if (!editor) return;
    const anchor = selection.anchorNode;
    if (anchor && editor.contains(anchor)) {
      selectionRef.current = selection.getRangeAt(0);
    }
  }, []);

  const emitChange = useCallback(
    (nextSegments: Segment[]) => {
      const serialized = serializeSegments(nextSegments);
      // Update previousValueRef when content changes from user input
      // Only update if it's different to avoid loops
      if (previousValueRef.current !== serialized) {
        previousValueRef.current = serialized;
        setSegments(nextSegments);
        onChange?.({ serialized, segments: nextSegments });
      }
    },
    [onChange]
  );

  const syncFromDom = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const nextSegments: Segment[] = [];

    const appendText = (text: string) => {
      if (!text) return;
      const normalized = text.replace(/\u00A0/g, " ");
      const last = nextSegments[nextSegments.length - 1];
      if (last && last.type === "text") {
        last.value += normalized;
      } else {
        nextSegments.push({ id: uuid(), type: "text", value: normalized });
      }
    };

    const walk = (node: ChildNode) => {
      if (node.nodeType === Node.TEXT_NODE) {
        appendText(node.textContent ?? "");
        return;
      }

      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const element = node as HTMLElement;

      if (element.dataset.equation === "true") {
        nextSegments.push({ id: element.dataset.id ?? uuid(), type: "equation", latex: element.dataset.latex ?? "" });
        return;
      }

      if (element.tagName === "BR") {
        appendText("\n");
        return;
      }

      Array.from(element.childNodes).forEach(walk);
      if (["DIV", "P"].includes(element.tagName)) {
        appendText("\n");
      }
    };

    Array.from(editor.childNodes).forEach(walk);
    emitChange(nextSegments);
  }, [emitChange]);

  // Initialize editor content from value prop (only when value changes externally)
  useEffect(() => {
    if (value !== undefined && editorRef.current) {
      const currentContent = editorRef.current.textContent?.trim() || '';
      const valueTrimmed = value.trim();
      
      // Check if value actually changed from outside (not from user typing)
      const valueChanged = previousValueRef.current !== value;
      
      // Always update if value changed externally, regardless of current content
      // This ensures session selection properly updates the editor
      if (valueChanged) {
        if (valueTrimmed) {
          // This is an external change (session selection), update the editor
          console.log('[ProblemComposer] Updating editor with new value:', valueTrimmed.substring(0, 50));
          editorRef.current.textContent = value;
          previousValueRef.current = value;
          valueInitializedRef.current = true;
          
           setTimeout(() => {
              detectAndConvertEquations();
           }, 0);
          
          // Directly update segments without calling syncFromDom to avoid infinite loop
          // Create a simple text segment for the value
          const textSegment: Segment = { id: uuid(), type: "text", value: value };
          setSegments([textSegment]);
          // Don't call onChange here to avoid triggering parent state update loop
        } else {
          // Value is empty - clear the editor
          editorRef.current.textContent = '';
          previousValueRef.current = value;
          valueInitializedRef.current = true;
          setSegments([]);
        }
      } else if (previousValueRef.current === undefined && value && valueTrimmed) {
        // Initial load
        console.log('[ProblemComposer] Initial load with value:', valueTrimmed.substring(0, 50));
        editorRef.current.textContent = value;
        previousValueRef.current = value;
        valueInitializedRef.current = true;
        const textSegment: Segment = { id: uuid(), type: "text", value: value };
        setSegments([textSegment]);
      }
    } else if (value === undefined || value === '') {
      // If value is cleared, reset the editor
      if (editorRef.current && editorRef.current.textContent?.trim()) {
        editorRef.current.textContent = '';
        previousValueRef.current = undefined;
        setSegments([]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]); // Only depend on value to prevent loops

  // Initial sync from DOM (only once on mount)
  useEffect(() => {
    if (editorRef.current && !valueInitializedRef.current) {
      syncFromDom();
    }
  }, []); // Only run once on mount

  const insertEquationAtCursor = useCallback(
    (latex: string) => {
      if (typeof window === "undefined") return;
      const editor = editorRef.current;
      if (!editor) return;
      editor.focus();
      let range = selectionRef.current;
      if (!range) {
        range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
      }

      const badge = document.createElement("span");
      badge.dataset.equation = "true";
      badge.dataset.latex = latex;
      badge.dataset.id = uuid();
      badge.className = styles.EquationBadge;
      badge.contentEditable = "false";
      badge.innerHTML = katex.renderToString(latex || "\\;", { throwOnError: false });

      range.deleteContents();
      range.insertNode(badge);
      range.setStartAfter(badge);
      range.setEndAfter(badge);

      const spacer = document.createTextNode(" ");
      range.insertNode(spacer);
      range.setStartAfter(spacer);
      range.setEndAfter(spacer);

      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);

      editor.normalize();
      syncFromDom();
    },
    [syncFromDom]
  );

  const handleEquationSave = () => {
    if (!equationPanel.latex.trim()) {
      return;
    }
    insertEquationAtCursor(equationPanel.latex.trim());
    setEquationPanel({ visible: false, latex: "" });
  };

  const composerPlaceholder = useMemo(() => {
    if (segments.length) return undefined;
    return "Describe the problem or add a math equation.";
  }, [segments.length]);

  // Function to detect and convert equation patterns to badges
  const detectAndConvertEquations = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;

    // Get all text nodes in the editor (excluding those inside equation badges)
    const walker = document.createTreeWalker(
      editor,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // Skip text nodes that are inside equation badges
          let parent = node.parentElement;
          while (parent && parent !== editor) {
            if (parent.dataset.equation === "true") {
              return NodeFilter.FILTER_REJECT;
            }
            parent = parent.parentElement;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes: Text[] = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) {
        textNodes.push(node as Text);
      }
    }

    // Process each text node for equation patterns
    textNodes.forEach((textNode) => {
      const text = textNode.textContent || '';
      if (!text) return;
      
      // Pattern 1: $$...$$ (display math)
      const displayMathPattern = /\$\$([^$]+)\$\$/g;
      // Pattern 2: $...$ (inline math) - but be careful not to match currency
      const inlineMathPattern = /(?<!\$)\$([^$\n]+)\$(?!\$)/g;
      // Pattern 3: [math]...[/math] (custom pattern)
      const customMathPattern = /\[math\]([^\]]+)\[\/math\]/gi;
      
      let match;
      const matches: Array<{ start: number; end: number; latex: string; pattern: string }> = [];

      // Find all matches
      while ((match = displayMathPattern.exec(text)) !== null) {
        matches.push({
          start: match.index,
          end: match.index + match[0].length,
          latex: match[1].trim(),
          pattern: match[0],
        });
      }
      
      // Reset regex
      displayMathPattern.lastIndex = 0;
      
      while ((match = inlineMathPattern.exec(text)) !== null) {
        const isPartOfDisplay = matches.some(
          (m) => match.index >= m.start && match.index < m.end
        );
        if (!isPartOfDisplay) {
          matches.push({
            start: match.index,
            end: match.index + match[0].length,
            latex: match[1].trim(),
            pattern: match[0],
          });
        }
      }
      
      // Reset regex
      inlineMathPattern.lastIndex = 0;
      
      while ((match = customMathPattern.exec(text)) !== null) {
        matches.push({
          start: match.index,
          end: match.index + match[0].length,
          latex: match[1].trim(),
          pattern: match[0],
        });
      }

      // Sort matches by start position (reverse order to process from end to start)
      matches.sort((a, b) => b.start - a.start);

      // Replace matches with equation badges (from end to start to preserve indices)
      matches.forEach((match) => {
        // Verify text node still exists and has the expected content
        if (!textNode.parentNode || textNode.textContent === null) return;
        
        // Re-check the text content in case it changed
        const currentText = textNode.textContent;
        if (match.start >= currentText.length || match.end > currentText.length) {
          return; // Skip if indices are out of bounds
        }
        
        // Verify the pattern still matches at this position
        const actualPattern = currentText.substring(match.start, match.end);
        if (actualPattern !== match.pattern) {
          return; // Skip if pattern doesn't match anymore
        }
        
        // Create range for the exact match position in the text node
        const range = document.createRange();
        range.setStart(textNode, match.start);
        range.setEnd(textNode, match.end);
        
        // Create equation badge
        const badge = document.createElement("span");
        badge.dataset.equation = "true";
        badge.dataset.latex = match.latex;
        badge.dataset.id = uuid();
        badge.className = styles.EquationBadge;
        badge.contentEditable = "false";
        
        try {
          badge.innerHTML = katex.renderToString(match.latex || "\\;", { throwOnError: false });
        } catch (error) {
          // If LaTeX is invalid, just show the text
          badge.textContent = match.latex;
        }

        // Check if we need spaces around
        const needsSpaceBefore = match.start > 0 && currentText[match.start - 1] !== ' ';
        const needsSpaceAfter = match.end < currentText.length && currentText[match.end] !== ' ';

        // Delete the matched text first
        range.deleteContents();
        
        // Insert space before if needed
        if (needsSpaceBefore) {
          const beforeSpace = document.createTextNode(" ");
          range.insertNode(beforeSpace);
          range.setStartAfter(beforeSpace);
        }
        
        // Insert badge at the exact position
        range.insertNode(badge);
        
        // Insert space after if needed
        if (needsSpaceAfter) {
          const afterSpace = document.createTextNode(" ");
          range.setStartAfter(badge);
          range.insertNode(afterSpace);
        }
      });
    });

    // Normalize and sync after conversion
    editor.normalize();
    syncFromDom();
  }, [syncFromDom]);

  const handleEditorInput = useCallback(() => {
    // Detect and convert equation patterns first
    detectAndConvertEquations();
    updateSelection();
  }, [detectAndConvertEquations, updateSelection]);

  // Handle paste events to detect equations
  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    // Let default paste happen first
    setTimeout(() => {
      detectAndConvertEquations();
    }, 0);
  }, [detectAndConvertEquations]);

  return (
    <div className={styles.ProblemComposer}>
      <div className={styles.ComposerHelper}>
        <div className={styles.ComposerHelperHeader}>
          <p className={styles.ComposerHelperTitle}>Quick equation tips:</p>
          <Button
            label="View more tips"
            size="small"
            color="outlined"
            onClick={() => setShowTipsModal(true)}
            customClasses={styles.ViewMoreTipsButton}
          />
        </div>
        <ul className={styles.ComposerHelperList}>
          <li>Type <code>{"$$x^2 + 5 = 10$$"}</code> for display math</li>
          <li>Type <code>{"$x = 5$"}</code> for inline math</li>
          <li>Type <code>{"[math]x^2 + 5 = 10[/math]"}</code> for custom format</li>
          <li>Or use the "Add equation" button below</li>
        </ul>
      </div>

      {showTipsModal && (
        <div className={styles.TipsModalOverlay} onClick={() => setShowTipsModal(false)}>
          <div className={styles.TipsModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.TipsModalHeader}>
              <h3 className={styles.TipsModalTitle}>Equation Tips & Common Symbols</h3>
              <button
                type="button"
                className={styles.TipsModalClose}
                onClick={() => setShowTipsModal(false)}
              >
                ×
              </button>
            </div>
            <div className={styles.TipsModalContent}>
              <section className={styles.TipsSection}>
                <h4 className={styles.TipsSectionTitle}>Quick Formats</h4>
                <ul className={styles.TipsSectionList}>
                  <li><strong>Display Math:</strong> <code>{"$$x^2 + 5 = 10$$"}</code> - For centered equations</li>
                  <li><strong>Inline Math:</strong> <code>{"$x = 5$"}</code> - For equations in text</li>
                  <li><strong>Custom Format:</strong> <code>{"[math]x^2 + 5 = 10[/math]"}</code> - Alternative format</li>
                </ul>
              </section>

              <section className={styles.TipsSection}>
                <h4 className={styles.TipsSectionTitle}>Common Symbols</h4>
                <div className={styles.SymbolsGrid}>
                  <div className={styles.SymbolItem}>
                    <code>^</code>
                    <span>Power/Exponent</span>
                    <small>Example: <code>x^2</code> = x squared</small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>_</code>
                    <span>Subscript</span>
                    <small>Example: <code>x_1</code> = x sub 1</small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\sqrt"}</code>
                    <span>Square Root</span>
                    <small>Example: <code>{"\\sqrt{x}"}</code> = √x</small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\sqrt[n]"}</code>
                    <span>Nth Root</span>
                    <small>Example: <code>{"\\sqrt[3]{x}"}</code> = cube root</small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\frac"}</code>
                    <span>Fraction</span>
                    <small>Example: <code>{"\\frac{a}{b}"}</code> = a/b</small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\sum"}</code>
                    <span>Summation</span>
                    <small>Example: <code>{"\\sum_{i=1}^{n}"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\int"}</code>
                    <span>Integral</span>
                    <small>Example: <code>{"\\int_{a}^{b}"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\lim"}</code>
                    <span>Limit</span>
                    <small>Example: <code>{"\\lim_{x \\to 0}"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\pm"}</code>
                    <span>Plus/Minus</span>
                    <small>Example: <code>{"x = \\pm 5"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\times"}</code>
                    <span>Multiplication</span>
                    <small>Example: <code>{"a \\times b"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\div"}</code>
                    <span>Division</span>
                    <small>Example: <code>{"a \\div b"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\leq"}</code>
                    <span>Less or Equal</span>
                    <small>Example: <code>{"x \\leq 5"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\geq"}</code>
                    <span>Greater or Equal</span>
                    <small>Example: <code>{"x \\geq 5"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\neq"}</code>
                    <span>Not Equal</span>
                    <small>Example: <code>{"x \\neq 0"}</code></small>
                  </div>
                  <div className={styles.SymbolItem}>
                    <code>{"\\approx"}</code>
                    <span>Approximately</span>
                    <small>Example: <code>{"x \\approx 3.14"}</code></small>
                  </div>
                </div>
              </section>

              <section className={styles.TipsSection}>
                <h4 className={styles.TipsSectionTitle}>Tips</h4>
                <ul className={styles.TipsSectionList}>
                  <li>You can type equations directly in the text field using the patterns above</li>
                  <li>Equations are automatically converted to badges when you type the patterns</li>
                  <li>Use the "Add equation" button for a visual equation editor</li>
                  <li>Spaces around equations are automatically added for better readability</li>
                  <li>You can copy-paste LaTeX equations and they'll be converted automatically</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
      <div
        className={styles.ComposerEditor}
        contentEditable={!disabled}
        role="textbox"
        aria-multiline="true"
        data-placeholder={composerPlaceholder ?? ""}
        ref={editorRef}
        onInput={handleEditorInput}
        onPaste={handlePaste}
        style={disabled ? { pointerEvents: 'none', opacity: 0.6 } : undefined}
        onKeyUp={updateSelection}
        onMouseUp={updateSelection}
        onBlur={updateSelection}
        suppressContentEditableWarning
      />

      <div className={styles.ComposerActions}>
        <Button
          label="Add equation"
          size="small"
          color="outlined"
          disable={disabled}
          onClick={() => {
            updateSelection();
            setEquationPanel({ visible: true, latex: "" });
          }}
        />
      </div>

      {equationPanel.visible ? (
        <div className={styles.EquationComposer}>
          <MathField
            value={equationPanel.latex}
            onChange={(latex) => setEquationPanel((prev) => ({ ...prev, latex }))}
            placeholder="Enter equation"
          />
          <div className={styles.EquationComposerActions}>
            <Button
              label="Cancel"
              size="small"
              color="outlined"
              onClick={() => setEquationPanel({ visible: false, latex: "" })}
            />
            <Button label="Insert equation" size="small" color="primary" onClick={handleEquationSave} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ProblemComposer;
