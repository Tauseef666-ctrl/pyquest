import { useRef, useEffect } from "react";
import { EditorView, keymap, lineNumbers } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { closeBrackets } from "@codemirror/autocomplete";
import { highlightSelectionMatches } from "@codemirror/search";

interface CodeEditorProps {
  code: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  minHeight?: string;
  ariaLabel?: string;
  onRun?: () => void;
}

export default function CodeEditor({
  code,
  onChange,
  readOnly = false,
  minHeight = "200px",
  ariaLabel = "Python code editor",
  onRun,
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onRunRef = useRef(onRun);
  onRunRef.current = onRun;

  useEffect(() => {
    if (!containerRef.current) return;

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged && onChange) {
        onChange(update.state.doc.toString());
      }
    });

    const state = EditorState.create({
      doc: code,
      extensions: [
        python(),
        oneDark,
        lineNumbers(),
        highlightSelectionMatches(),
        closeBrackets(),
        history(),
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              onRunRef.current?.();
              return true;
            },
          },
          ...defaultKeymap,
          ...historyKeymap,
        ]),
        EditorView.editable.of(!readOnly),
        EditorState.readOnly.of(readOnly),
        EditorView.contentAttributes.of({
          "aria-label": ariaLabel,
          spellcheck: "false",
        }),
        updateListener,
        EditorView.theme({
          "&": {
            fontFamily: "var(--font-mono)",
            fontSize: "14px",
            minHeight,
            backgroundColor: "transparent",
          },
          ".cm-scroller": { fontFamily: "var(--font-mono)" },
          ".cm-content": { caretColor: "var(--accent)" },
          ".cm-cursor": { borderLeftColor: "var(--accent)" },
          ".cm-gutters": {
            backgroundColor: "transparent",
            borderRight: "1px solid var(--border)",
          },
          ".cm-selectionBackground": {
            backgroundColor:
              "color-mix(in srgb, var(--accent) 22%, transparent) !important",
          },
          "&.cm-focused .cm-selectionBackground": {
            backgroundColor:
              "color-mix(in srgb, var(--accent) 26%, transparent) !important",
          },
        }),
        EditorView.darkTheme.of(true),
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== code) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: code },
      });
    }
  }, [code]);

  return (
    <div ref={containerRef} className="code-editor" style={{ minHeight }} />
  );
}
