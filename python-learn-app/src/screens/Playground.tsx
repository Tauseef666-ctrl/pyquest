import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "../store/appStore";
import Icon from "../components/Icon";
import { Button, Pill } from "../components/ui";
import PythonRunner from "../components/Runner";

interface Template {
  label: string;
  description: string;
  code: string;
}

const TEMPLATES: Template[] = [
  {
    label: "Hello, Python",
    description: "Print, variables and an f-string.",
    code: `name = "Friend"\nfor i in range(3):\n    print(f"Hello, {name}! ({i + 1})")\n`,
  },
  {
    label: "Input echo",
    description: "Read from stdin with input().",
    code: `name = input("Your name: ")\nage = int(input("Your age: "))\nprint(f"Hi {name}, next year you will be {age + 1}.")\n`,
  },
  {
    label: "Lists & functions",
    description: "A small transform pipeline.",
    code: `def squared_evens(numbers):\n    return [n * n for n in numbers if n % 2 == 0]\n\nprint(squared_evens([1, 2, 3, 4, 5, 6]))\n`,
  },
  {
    label: "SQLite demo",
    description: "Real sqlite3 bundled offline.",
    code: `import sqlite3\n\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE scores (name TEXT, score INTEGER)")\nconn.executemany(\n    "INSERT INTO scores VALUES (?, ?)",\n    [("Ada", 95), ("Linus", 88), ("Grace", 99)],\n)\nfor row in conn.execute("SELECT name, score FROM scores ORDER BY score DESC"):\n    print(row)\nconn.close()\n`,
  },
];

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Playground() {
  const snippets = useAppStore((s) => s.snippets);
  const activeSnippetId = useAppStore((s) => s.activeSnippetId);
  const history = useAppStore((s) => s.history);
  const createSnippet = useAppStore((s) => s.createSnippet);
  const updateSnippet = useAppStore((s) => s.updateSnippet);
  const deleteSnippet = useAppStore((s) => s.deleteSnippet);
  const setActiveSnippet = useAppStore((s) => s.setActiveSnippet);
  const addHistory = useAppStore((s) => s.addHistory);

  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const active =
    snippets.find((s) => s.id === activeSnippetId) ?? snippets[0] ?? null;

  useEffect(() => {
    if (!active && snippets.length === 0) {
      createSnippet();
    }
  }, [active, snippets.length, createSnippet]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return snippets;
    return snippets.filter(
      (s) =>
        s.title.toLowerCase().includes(q) || s.code.toLowerCase().includes(q),
    );
  }, [snippets, search]);

  function exportPy() {
    if (!active) return;
    const blob = new Blob([active.code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(active.title || "snippet").replace(/[^\w-]+/g, "_")}.py`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function copyCode() {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  }

  function applyTemplate(t: Template) {
    if (!active) {
      createSnippet({ title: t.label, code: t.code });
    } else {
      updateSnippet(active.id, { title: t.label, code: t.code, stdin: "" });
    }
    setShowTemplates(false);
  }

  return (
    <div className="playground-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Workspace</span>
          <h1>My Python</h1>
          <p className="muted">
            Write, run and save real Python right in your pocket — no server
            needed.
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone="accent" icon="save">
            {snippets.length} snippet{snippets.length === 1 ? "" : "s"}
          </Pill>
          <Pill tone="neutral" icon="cloudOff">
            100% offline
          </Pill>
        </div>
      </header>

      <div className="playground-layout">
        <aside className="snippets-panel card" aria-label="Saved snippets">
          <div className="snippets-head">
            <h2>
              <Icon name="folder" size={16} /> Snippets
            </h2>
            <Button
              size="sm"
              icon="plus"
              onClick={() => createSnippet()}
              aria-label="New snippet"
            >
              New
            </Button>
          </div>
          <div className="search-box search-sm">
            <Icon name="search" size={15} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search snippets"
              aria-label="Search snippets"
            />
          </div>

          <div className="template-wrap">
            <Button
              variant="secondary"
              size="sm"
              icon="wand"
              onClick={() => setShowTemplates((v) => !v)}
              aria-expanded={showTemplates}
            >
              Starter templates
            </Button>
            <AnimatePresence>
              {showTemplates && (
                <motion.div
                  className="template-menu"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      className="template-item"
                      onClick={() => applyTemplate(t)}
                    >
                      <strong>{t.label}</strong>
                      <span>{t.description}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ul className="snippet-list">
            {filtered.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={`snippet-item ${s.id === active?.id ? "active" : ""}`}
                  onClick={() => setActiveSnippet(s.id)}
                >
                  <Icon name="file" size={15} />
                  <span className="snippet-item-text">
                    <strong>{s.title || "Untitled snippet"}</strong>
                    <small>
                      {s.code.split("\n").length} lines ·{" "}
                      {formatTime(s.updatedAt)}
                    </small>
                  </span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="snippet-empty">
                {search ? "No snippets match." : "No snippets yet."}
              </li>
            )}
          </ul>
        </aside>

        <main className="editor-panel">
          {active ? (
            <>
              <div className="editor-toolbar card">
                <input
                  className="snippet-title-input"
                  value={active.title}
                  onChange={(e) =>
                    updateSnippet(active.id, { title: e.target.value })
                  }
                  placeholder="Snippet title"
                  aria-label="Snippet title"
                />
                <div className="editor-toolbar-actions">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={copied ? "check" : "copy"}
                    onClick={() => void copyCode()}
                  >
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon="download"
                    onClick={exportPy}
                  >
                    Export .py
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon="trash"
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Delete snippet"
                  />
                </div>
              </div>

              <div className="card editor-card">
                <PythonRunner
                  key={active.id}
                  code={active.code}
                  onChange={(code) => updateSnippet(active.id, { code })}
                  stdin={active.stdin}
                  onStdinChange={(stdin) => updateSnippet(active.id, { stdin })}
                  minHeight="340px"
                  runLabel="Run"
                  ariaLabel="Python workspace editor"
                  onResult={(res) => {
                    addHistory({
                      title: active.title || "Untitled snippet",
                      code: active.code,
                      stdin: active.stdin,
                      output: res.output,
                      error: res.error,
                      durationMs: res.durationMs,
                      at: Date.now(),
                    });
                  }}
                />
              </div>

              <section className="history-panel card">
                <button
                  type="button"
                  className="history-toggle"
                  onClick={() => setHistoryOpen((v) => !v)}
                  aria-expanded={historyOpen}
                >
                  <span>
                    <Icon name="clock" size={16} /> Run history (
                    {history.length})
                  </span>
                  <Icon
                    name={historyOpen ? "chevronDown" : "chevronRight"}
                    size={16}
                  />
                </button>
                {historyOpen && (
                  <div className="history-list">
                    {history.length === 0 && (
                      <p className="muted small">
                        Runs you execute in this workspace appear here.
                      </p>
                    )}
                    {history.map((h) => (
                      <div key={h.id} className="history-item">
                        <div className="history-item-head">
                          <strong>{h.title}</strong>
                          <span className="muted small">
                            {formatTime(h.at)} · {h.durationMs} ms
                          </span>
                        </div>
                        {h.output && (
                          <pre className="history-output">{h.output}</pre>
                        )}
                        {h.error && (
                          <pre className="history-output history-error">
                            {h.error}
                          </pre>
                        )}
                        <div className="history-item-actions">
                          <Button
                            size="sm"
                            variant="secondary"
                            icon="reset"
                            onClick={() => {
                              updateSnippet(active.id, {
                                code: h.code,
                                stdin: h.stdin,
                              });
                              setHistoryOpen(false);
                            }}
                          >
                            Restore code
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            icon="copy"
                            onClick={() => {
                              const text = h.error
                                ? `${h.output}\n${h.error}`.trim()
                                : h.output;
                              void navigator.clipboard?.writeText(text);
                            }}
                          >
                            Copy output
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="card editor-card">
              <div className="empty-state">
                <div className="empty-icon">
                  <Icon name="code" size={26} />
                </div>
                <h3>No snippet selected</h3>
                <p>Create a new snippet to start coding.</p>
                <Button icon="plus" onClick={() => createSnippet()}>
                  New snippet
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {confirmDelete && active && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmDelete(false)}
          >
            <motion.div
              className="modal-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Delete snippet"
              style={{ maxWidth: 420 }}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-head">
                <h3>Delete snippet?</h3>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setConfirmDelete(false)}
                  aria-label="Close"
                >
                  <Icon name="x" size={18} />
                </button>
              </div>
              <div className="modal-body">
                <p className="muted">
                  “{active.title || "Untitled snippet"}” will be removed from
                  this device. This cannot be undone.
                </p>
                <div className="modal-actions">
                  <Button
                    variant="secondary"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    icon="trash"
                    onClick={() => {
                      deleteSnippet(active.id);
                      setConfirmDelete(false);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
