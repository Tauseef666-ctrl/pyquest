import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FLASHCARDS } from "../data/flashcards";
import { searchGlossary } from "../data/glossary";
import { chapterTitleOf } from "../data/practice";
import type { BookmarkSection } from "../data/types";
import { flashcardDueCount, useAppStore } from "../store/appStore";
import { getDateKey } from "../utils/date";
import Icon, { type IconName } from "../components/Icon";
import { Button, EmptyState, Pill } from "../components/ui";
import { playSuccessSound, vibrate } from "../utils/feedback";

type StudyTab = "flashcards" | "glossary" | "notes" | "bookmarks";

const TABS: { id: StudyTab; label: string; icon: IconName }[] = [
  { id: "flashcards", label: "Flashcards", icon: "layers" },
  { id: "glossary", label: "Glossary", icon: "book" },
  { id: "notes", label: "Notes", icon: "note" },
  { id: "bookmarks", label: "Bookmarks", icon: "bookmark" },
];

const SECTION_TAB: Record<BookmarkSection, string> = {
  theory: "learn",
  example: "examples",
  challenge: "code",
  quiz: "quiz",
  funTask: "fun",
};

/* --------------------------------------------------------------- Flashcards */

function FlashcardsTab() {
  const progress = useAppStore((s) => s.progress);
  const reviewFlashcard = useAppStore((s) => s.reviewFlashcard);
  const reduce = useReducedMotion();
  const today = getDateKey();
  const [dueOnly, setDueOnly] = useState(true);
  const [chapterFilter, setChapterFilter] = useState("all");
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const due = flashcardDueCount(progress, today);

  const pool = useMemo(() => {
    return FLASHCARDS.filter((card) => {
      if (chapterFilter !== "all" && card.chapterId !== chapterFilter) {
        return false;
      }
      if (!dueOnly) return true;
      const fp = progress.flashcards[card.id];
      return !fp || !fp.due || fp.due <= today;
    });
  }, [chapterFilter, dueOnly, progress.flashcards, today]);

  const [index, setIndex] = useState(0);
  const card = pool[index % Math.max(1, pool.length)];
  const totalCards = FLASHCARDS.length;

  const chapters = useMemo(
    () => Array.from(new Set(FLASHCARDS.map((c) => c.chapterId))),
    [],
  );

  function grade(quality: 0 | 1 | 2 | 3) {
    if (!card) return;
    reviewFlashcard(card.id, quality);
    setReviewedCount((c) => c + 1);
    if (quality >= 2) {
      playSuccessSound();
      void vibrate(8);
    }
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  function skip() {
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  return (
    <div className="study-panel">
      <div className="study-stats-row">
        <Pill tone={due > 0 ? "accent" : "success"} icon="repeat">
          {due} card{due === 1 ? "" : "s"} due today
        </Pill>
        <Pill tone="neutral" icon="brain">
          {totalCards} cards in deck
        </Pill>
        {reviewedCount > 0 && (
          <Pill tone="success" icon="check">
            {reviewedCount} reviewed this session
          </Pill>
        )}
      </div>

      <div className="study-filters">
        <div className="chip-scroll" aria-label="Filter flashcards by chapter">
          <button
            type="button"
            className={`chip ${chapterFilter === "all" ? "chip-active" : ""}`}
            onClick={() => {
              setChapterFilter("all");
              setIndex(0);
              setFlipped(false);
            }}
          >
            All chapters
          </button>
          {chapters.map((id) => (
            <button
              key={id}
              type="button"
              className={`chip ${chapterFilter === id ? "chip-active" : ""}`}
              onClick={() => {
                setChapterFilter(id);
                setIndex(0);
                setFlipped(false);
              }}
            >
              {chapterTitleOf(id)}
            </button>
          ))}
        </div>
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={dueOnly}
            onChange={(e) => {
              setDueOnly(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
          />
          <span>Due cards only</span>
        </label>
      </div>

      {!card ? (
        <EmptyState
          icon="check"
          title={dueOnly ? "You're all caught up!" : "No cards in this chapter"}
          description={
            dueOnly
              ? "No flashcards are due right now. Switch off “Due cards only” to keep reviewing, or come back tomorrow."
              : "Pick another chapter to study its cards."
          }
          action={
            dueOnly ? (
              <Button
                variant="secondary"
                icon="layers"
                onClick={() => {
                  setDueOnly(false);
                  setIndex(0);
                }}
              >
                Review all cards
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="flashcard-wrap">
          <div className="flashcard-meta">
            <Pill tone="accent" icon="book">
              {chapterTitleOf(card.chapterId)}
            </Pill>
            <span className="muted small">
              Card {(index % pool.length) + 1} of {pool.length} · {card.topic}
            </span>
          </div>

          <button
            type="button"
            className="flashcard-scene"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? "Hide answer" : "Reveal answer"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {flipped ? (
                <motion.div
                  key="back"
                  className="flashcard-face flashcard-back"
                  initial={reduce ? false : { rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="eyebrow">Answer</span>
                  <p>{card.back}</p>
                  <span className="flashcard-hint">
                    <Icon name="refresh" size={13} /> Tap to show question
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="front"
                  className="flashcard-face flashcard-front"
                  initial={reduce ? false : { rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="eyebrow">Question</span>
                  <p>{card.front}</p>
                  <span className="flashcard-hint">
                    <Icon name="eye" size={13} /> Tap to reveal the answer
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <div className="flashcard-controls">
            {!flipped ? (
              <Button icon="eye" onClick={() => setFlipped(true)}>
                Show answer
              </Button>
            ) : (
              <>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => grade(0)}
                  title="Show again soon"
                >
                  Again
                </Button>
                <Button variant="secondary" size="sm" onClick={() => grade(1)}>
                  Hard
                </Button>
                <Button variant="primary" size="sm" onClick={() => grade(2)}>
                  Good
                </Button>
                <Button variant="yellow" size="sm" onClick={() => grade(3)}>
                  Easy
                </Button>
              </>
            )}
            <Button variant="ghost" size="sm" icon="arrowRight" onClick={skip}>
              Skip
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- Glossary */

function GlossaryTab() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchGlossary(query), [query]);
  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>();
    for (const term of results) {
      const list = map.get(term.topic) ?? [];
      list.push(term);
      map.set(term.topic, list);
    }
    return Array.from(map.entries());
  }, [results]);

  return (
    <div className="study-panel">
      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Python terms, definitions…"
          aria-label="Search glossary"
        />
        {query && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <Icon name="x" size={16} />
          </button>
        )}
      </div>
      <p className="muted small">
        {results.length} term{results.length === 1 ? "" : "s"}
        {query.trim() ? ` matching “${query.trim()}”` : " in the glossary"}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon="search"
          title="No matching terms"
          description="Try a shorter keyword, or browse all terms."
        />
      ) : (
        <div className="glossary-groups">
          {grouped.map(([topic, terms]) => (
            <section key={topic} className="glossary-group">
              <h3>{topic}</h3>
              <div className="glossary-grid">
                {terms.map((t) => (
                  <article key={t.term} className="glossary-card card">
                    <h4>{t.term}</h4>
                    <p>{t.definition}</p>
                    <Link
                      to={`/chapter/${t.chapterId}`}
                      className="inline-link small"
                    >
                      {chapterTitleOf(t.chapterId)}{" "}
                      <Icon name="arrowRight" size={13} />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------- Notes */

function NotesTab() {
  const notes = useAppStore((s) => s.progress.notes);
  const updateNote = useAppStore((s) => s.updateNote);
  const deleteNote = useAppStore((s) => s.deleteNote);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");

  const filtered = notes.filter(
    (n) =>
      !query.trim() ||
      n.text.toLowerCase().includes(query.trim().toLowerCase()) ||
      chapterTitleOf(n.chapterId)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  if (notes.length === 0) {
    return (
      <EmptyState
        icon="note"
        title="No notes yet"
        description="Add notes while reading a chapter's recap — they'll show up here for quick revision."
        action={
          <Link to="/chapters" className="btn btn-primary btn-md">
            <Icon name="book" size={17} />
            <span>Open chapters</span>
          </Link>
        }
      />
    );
  }

  return (
    <div className="study-panel">
      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your notes"
          aria-label="Search notes"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="search"
          title="No notes match"
          description="Try a different keyword."
        />
      ) : (
        <div className="notes-list">
          {filtered.map((n) => (
            <article key={n.id} className="note-card card">
              <div className="note-card-head">
                <Link
                  to={`/chapter/${n.chapterId}?tab=recap`}
                  className="inline-link small"
                >
                  {chapterTitleOf(n.chapterId)}
                </Link>
                <div className="note-card-actions">
                  {editingId === n.id ? (
                    <>
                      <Button
                        size="sm"
                        icon="check"
                        onClick={() => {
                          if (draft.trim()) updateNote(n.id, draft);
                          setEditingId(null);
                        }}
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => {
                          setEditingId(n.id);
                          setDraft(n.text);
                        }}
                        aria-label="Edit note"
                      >
                        <Icon name="edit" size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => deleteNote(n.id)}
                        aria-label="Delete note"
                      >
                        <Icon name="trash" size={15} />
                      </button>
                    </>
                  )}
                </div>
              </div>
              {editingId === n.id ? (
                <textarea
                  className="text-area"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={4}
                  aria-label="Edit note text"
                />
              ) : (
                <p className="note-card-text">{n.text}</p>
              )}
              <span className="muted small">
                Updated {new Date(n.updatedAt).toLocaleDateString()}
              </span>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- Bookmarks */

function BookmarksTab() {
  const bookmarks = useAppStore((s) => s.progress.bookmarks);
  const removeBookmark = useAppStore((s) => s.removeBookmark);

  if (bookmarks.length === 0) {
    return (
      <EmptyState
        icon="bookmark"
        title="No bookmarks yet"
        description="Tap “Bookmark” on theory pages, examples, challenges, quizzes or fun tasks to save them here."
        action={
          <Link to="/chapters" className="btn btn-primary btn-md">
            <Icon name="book" size={17} />
            <span>Browse chapters</span>
          </Link>
        }
      />
    );
  }

  return (
    <div className="bookmarks-list">
      {bookmarks.map((b) => {
        const tab = SECTION_TAB[b.section];
        const query = tab === "learn" ? "" : `?tab=${tab}`;
        return (
          <article key={b.id} className="bookmark-card card">
            <span className="bookmark-icon">
              <Icon name="bookmark" size={17} />
            </span>
            <div className="bookmark-body">
              <span className="eyebrow">
                {b.section} · {chapterTitleOf(b.chapterId)}
              </span>
              <h3>{b.title}</h3>
            </div>
            <div className="bookmark-actions">
              <Link
                to={`/chapter/${b.chapterId}${query}`}
                className="btn btn-secondary btn-sm"
              >
                <Icon name="arrowRight" size={15} />
                <span>Open</span>
              </Link>
              <button
                type="button"
                className="icon-btn"
                onClick={() => removeBookmark(b.id)}
                aria-label={`Remove bookmark ${b.title}`}
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------- Screen */

export default function Study() {
  const [params, setParams] = useSearchParams();
  const progress = useAppStore((s) => s.progress);
  const tabParam = params.get("tab") as StudyTab | null;
  const tab: StudyTab = TABS.some((t) => t.id === tabParam)
    ? (tabParam as StudyTab)
    : "flashcards";
  const due = flashcardDueCount(progress);

  function setTab(next: StudyTab) {
    const p = new URLSearchParams(params);
    if (next === "flashcards") p.delete("tab");
    else p.set("tab", next);
    setParams(p, { replace: true });
  }

  const counts: Record<StudyTab, number> = {
    flashcards: due,
    glossary: 0,
    notes: progress.notes.length,
    bookmarks: progress.bookmarks.length,
  };

  return (
    <div className="study-screen">
      <header className="page-head">
        <div>
          <span className="eyebrow">Study hub</span>
          <h1>Remember everything</h1>
          <p className="muted">
            Spaced-repetition flashcards, a searchable glossary, your notes and
            bookmarks — all stored offline on this device.
          </p>
        </div>
        <div className="page-head-stats">
          <Pill tone={due > 0 ? "accent" : "success"} icon="repeat">
            {due} due today
          </Pill>
          <Pill tone="neutral" icon="note">
            {progress.notes.length} notes
          </Pill>
          <Pill tone="neutral" icon="bookmark">
            {progress.bookmarks.length} bookmarks
          </Pill>
        </div>
      </header>

      <nav
        className="tab-bar study-tabs"
        role="tablist"
        aria-label="Study tools"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`tab-btn ${tab === t.id ? "tab-active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {tab === t.id && (
              <motion.span
                layoutId="study-tab"
                className="tab-active-bg"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon name={t.icon} size={15} />
            <span>{t.label}</span>
            {counts[t.id] > 0 && (
              <span className="tab-count">{counts[t.id]}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="study-body">
        {tab === "flashcards" && <FlashcardsTab />}
        {tab === "glossary" && <GlossaryTab />}
        {tab === "notes" && <NotesTab />}
        {tab === "bookmarks" && <BookmarksTab />}
      </div>

    </div>
  );
}
