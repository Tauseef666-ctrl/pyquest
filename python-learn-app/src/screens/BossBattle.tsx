import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BOSS_STAGE_DAMAGE,
  BOSS_UNLOCK_HP,
  getBossById,
  isBossUnlocked,
} from "../data/bosses";
import { GAME_RUBRIC, GAME_TEMPLATES } from "../data/gameMaker";
import { useAppStore } from "../store/appStore";
import Icon, { type IconName } from "../components/Icon";
import {
  Button,
  Card,
  Modal,
  Pill,
  ProgressBar,
} from "../components/ui";
import PythonRunner from "../components/Runner";
import ConfettiBurst from "../components/ConfettiBurst";
import {
  playErrorSound,
  playLevelUpSound,
  playSuccessSound,
  vibrate,
} from "../utils/feedback";

export default function BossBattle() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const boss = getBossById(id);
  const progress = useAppStore((s) => s.progress);
  const settings = useAppStore((s) => s.settings);
  const startBossAttempt = useAppStore((s) => s.startBossAttempt);
  const recordBossStage = useAppStore((s) => s.recordBossStage);

  const saved = boss ? progress.bosses[boss.id] : undefined;
  const savedStages = saved?.stagesDone ?? [];

  const initialStage = useMemo(() => {
    if (!boss) return 0;
    const next = boss.stages.findIndex((st) => !savedStages.includes(st.id));
    return next === -1 ? 0 : next;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boss?.id]);

  const [stageIndex, setStageIndex] = useState(initialStage);
  const [hp, setHp] = useState(BOSS_UNLOCK_HP);
  const [bossHp, setBossHp] = useState(100);
  const [defeated, setDefeated] = useState(false);
  const [defeatedOpen, setDefeatedOpen] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [code, setCode] = useState("");
  const [templateIdx, setTemplateIdx] = useState(0);
  const [rubric, setRubric] = useState<boolean[]>(() =>
    GAME_RUBRIC.map(() => false),
  );
  const [projectRan, setProjectRan] = useState(false);
  const [projectOutput, setProjectOutput] = useState("");
  const attemptLogged = useRef(false);

  const stage = boss?.stages[stageIndex];
  const isProject = stage?.kind === "project";

  useEffect(() => {
    if (!boss || attemptLogged.current) return;
    attemptLogged.current = true;
    startBossAttempt(boss.id);
  }, [boss, startBossAttempt]);

  useEffect(() => {
    if (!stage) return;
    if (stage.kind === "project") {
      const tpl =
        GAME_TEMPLATES.find((t) => t.label === saved?.template) ??
        GAME_TEMPLATES[templateIdx];
      setCode(saved?.projectCode ?? tpl.code);
    } else {
      setCode(stage.starterCode);
    }
    setShowHints(false);
    setProjectRan(false);
    setProjectOutput("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage?.id]);

  if (!boss || !stage) {
    return (
      <div className="boss-missing">
        <div className="empty-state">
          <div className="empty-icon">
            <Icon name="sword" size={26} />
          </div>
          <h3>Boss not found</h3>
          <p>That arena does not exist.</p>
          <Button icon="arrowLeft" onClick={() => navigate("/boss")}>
            Back to arena
          </Button>
        </div>
      </div>
    );
  }

  const unlocked = settings.freeRoam || isBossUnlocked(boss, progress);

  if (!unlocked) {
    return (
      <div className="boss-missing">
        <Card className="locked-card">
          <div className="locked-icon">
            <Icon name="lock" size={32} />
          </div>
          <span className="eyebrow">Boss locked</span>
          <h1>{boss.name} is still sealed</h1>
          <p className="muted">
            Complete every chapter in this block to challenge {boss.name}.
          </p>
          <div className="locked-actions">
            <Link to="/chapters" className="btn btn-primary btn-md">
              <Icon name="book" size={17} />
              <span>Open chapters</span>
            </Link>
            <Link to="/boss" className="btn btn-secondary btn-md">
              <Icon name="arrowLeft" size={17} />
              <span>Back to arena</span>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const stageDone = savedStages.includes(stage.id);
  const bossHpPct =
    boss.stages.length > 0
      ? Math.max(
          0,
          Math.round(
            ((boss.stages.length - stageIndex) / boss.stages.length) * 100,
          ),
        )
      : 0;

  function onCodeResult(
    result: { output: string; error: string | null },
    ok: boolean,
  ) {
    if (!boss || !stage) return;
    if (ok) {
      const res = recordBossStage(boss.id, stage.id, true);
      playSuccessSound();
      void vibrate(18);
      if (res.defeatedNow) {
        setDefeated(true);
        setBossHp(0);
        setDefeatedOpen(true);
        playLevelUpSound();
        void vibrate([30, 40, 30]);
      } else if (stageIndex + 1 >= boss.stages.length) {
        setDefeated(true);
        setBossHp(0);
        setDefeatedOpen(true);
      } else {
        setBossHp(
          Math.max(0, 100 - ((stageIndex + 1) / boss.stages.length) * 100),
        );
        setStageIndex((i) => i + 1);
      }
    } else {
      recordBossStage(boss.id, stage.id, false);
      setHp((h) => Math.max(0, h - BOSS_STAGE_DAMAGE));
      playErrorSound();
      void vibrate([20, 40, 20]);
    }
    void result;
  }

  function onProjectResult(result: { output: string; error: string | null }) {
    if (!boss || !stage) return;
    if (result.error) {
      setProjectRan(false);
      recordBossStage(boss.id, stage.id, false);
      setHp((h) => Math.max(0, h - BOSS_STAGE_DAMAGE));
      playErrorSound();
      void vibrate([20, 40, 20]);
      return;
    }
    setProjectRan(true);
    setProjectOutput(result.output);
    playSuccessSound();
  }

  function submitProject() {
    if (!boss || !stage) return;
    if (!projectRan || !rubric.every(Boolean)) return;
    const res = recordBossStage(boss.id, stage.id, true, {
      code,
      template: GAME_TEMPLATES[templateIdx].label,
    });
    setDefeated(true);
    setBossHp(0);
    setDefeatedOpen(true);
    setBossHp(0);
    playLevelUpSound();
    void vibrate([30, 40, 30]);
    void res;
  }

  function retryBattle() {
    setHp(BOSS_UNLOCK_HP);
    setBossHp(100);
    setDefeated(false);
    setDefeatedOpen(false);
    setStageIndex(initialStage);
    if (boss) startBossAttempt(boss.id);
  }

  const alive = hp > 0 && !defeated;
  const rubricDone = rubric.filter(Boolean).length;

  return (
    <div className={`boss-battle ${alive ? "" : "battle-over"}`}>
      <ConfettiBurst active={defeatedOpen} />

      <header className="battle-head">
        <Link to="/boss" className="back-link">
          <Icon name="arrowLeft" size={15} /> Boss arena
        </Link>
        <div className="battle-head-top">
          <div className="battle-boss-id">
            <motion.span
              className={`battle-boss-emblem ${alive ? "" : "emblem-fallen"}`}
              animate={reduce || !alive ? undefined : { y: [0, -6, 0] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon name={boss.icon as IconName} size={38} />
            </motion.span>
            <div>
              <span className="eyebrow">
                Boss {boss.order} · Stage {stageIndex + 1} of{" "}
                {boss.stages.length}
              </span>
              <h1>{boss.name}</h1>
              <p className="muted small">{boss.epithet}</p>
            </div>
          </div>
          <div className="battle-bars">
            <div className="battle-bar">
              <div className="battle-bar-head">
                <span>
                  <Icon name="heart" size={14} /> Your HP
                </span>
                <strong>
                  {hp} / {BOSS_UNLOCK_HP}
                </strong>
              </div>
              <ProgressBar
                value={hp}
                max={BOSS_UNLOCK_HP}
                tone={hp > 50 ? "success" : hp > 25 ? "yellow" : "danger"}
                height={9}
              />
            </div>
            <div className="battle-bar">
              <div className="battle-bar-head">
                <span>
                  <Icon name="sword" size={14} /> {boss.name}
                </span>
                <strong>{Math.round(bossHpPct)}%</strong>
              </div>
              <ProgressBar
                value={bossHpPct}
                max={100}
                tone="danger"
                height={9}
              />
            </div>
          </div>
        </div>

        <div className="battle-stages" aria-label="Boss stages">
          {boss.stages.map((st, i) => {
            const done = savedStages.includes(st.id);
            const current = i === stageIndex;
            return (
              <button
                key={st.id}
                type="button"
                className={`battle-stage-dot ${done ? "done" : ""} ${
                  current ? "current" : ""
                }`}
                onClick={() => {
                  if (done || settings.freeRoam) setStageIndex(i);
                }}
                disabled={!done && !current && !settings.freeRoam}
                title={st.title}
                aria-label={`Stage ${i + 1}: ${st.title}${done ? " (done)" : ""}`}
              >
                {done ? <Icon name="check" size={13} /> : <span>{i + 1}</span>}
              </button>
            );
          })}
        </div>
      </header>

      <AnimatePresence mode="wait">
        {hp <= 0 && !defeated ? (
          <motion.div
            key="defeat"
            className="battle-result card battle-defeat"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="battle-result-icon defeat-icon">
              <Icon name="alert" size={30} />
            </div>
            <h2>You were knocked out</h2>
            <p className="muted">
              {boss.name} dealt {BOSS_UNLOCK_HP} damage. Study the hints, then
              try again — completed stages stay cleared.
            </p>
            <div className="battle-result-actions">
              <Button icon="repeat" onClick={retryBattle}>
                Retry battle
              </Button>
              <Link to="/boss" className="btn btn-secondary btn-md">
                <Icon name="arrowLeft" size={17} />
                <span>Back to arena</span>
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={stage.id}
            className="battle-stage card"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <header className="battle-stage-head">
              <div>
                <span className="eyebrow">
                  Stage {stageIndex + 1} · +{stage.xp} XP
                </span>
                <h2>{stage.title}</h2>
                <p className="battle-brief">{stage.brief}</p>
              </div>
              {stageDone && (
                <Pill tone="success" icon="check">
                  Cleared
                </Pill>
              )}
            </header>

            {isProject ? (
              <div className="battle-project">
                <div className="project-templates">
                  <span className="eyebrow">Choose a starting template</span>
                  <div className="chip-scroll">
                    {GAME_TEMPLATES.map((t, i) => (
                      <button
                        key={t.label}
                        type="button"
                        className={`chip ${i === templateIdx ? "chip-active" : ""}`}
                        onClick={() => {
                          setTemplateIdx(i);
                          setCode(t.code);
                          setProjectRan(false);
                        }}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <p className="muted small">
                    {GAME_TEMPLATES[templateIdx].blurb}
                  </p>
                </div>

                <PythonRunner
                  key={`project-${templateIdx}`}
                  code={code}
                  onChange={setCode}
                  minHeight="320px"
                  runLabel="Run your game"
                  ariaLabel="Game Maker project editor"
                  onResult={(res) => onProjectResult(res)}
                />

                {projectRan && (
                  <div className="project-ran">
                    <Icon name="check" size={15} /> Project ran without errors
                    {projectOutput
                      ? ` · ${projectOutput.split("\n").length} line${
                          projectOutput.split("\n").length === 1 ? "" : "s"
                        } of output`
                      : ""}
                  </div>
                )}

                <div className="rubric-box">
                  <div className="rubric-head">
                    <h3>Boss rubric</h3>
                    <Pill
                      tone={
                        rubricDone === GAME_RUBRIC.length
                          ? "success"
                          : "neutral"
                      }
                    >
                      {rubricDone}/{GAME_RUBRIC.length} checked
                    </Pill>
                  </div>
                  <div className="rubric-list">
                    {GAME_RUBRIC.map((item, i) => (
                      <label key={item} className="rubric-item">
                        <input
                          type="checkbox"
                          checked={rubric[i]}
                          onChange={(e) =>
                            setRubric((r) =>
                              r.map((v, idx) =>
                                idx === i ? e.target.checked : v,
                              ),
                            )
                          }
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                  <div className="battle-stage-actions">
                    <Button
                      variant="yellow"
                      icon="trophy"
                      disabled={!projectRan || rubricDone < GAME_RUBRIC.length}
                      onClick={submitProject}
                    >
                      Submit project &amp; defeat {boss.name}
                    </Button>
                    {!projectRan && (
                      <span className="muted small">
                        Run your project without errors, then check every rubric
                        line.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <PythonRunner
                  key={stage.id}
                  code={code}
                  onChange={setCode}
                  expectedOutput={stage.expectedOutput}
                  showExpected={true}
                  minHeight="240px"
                  runLabel="Attack!"
                  ariaLabel={`Boss stage: ${stage.title}`}
                  onResult={(res, ok) => onCodeResult(res, ok)}
                />
                <div className="battle-stage-actions">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon="bulb"
                    onClick={() => setShowHints((v) => !v)}
                    aria-expanded={showHints}
                  >
                    {showHints ? "Hide hints" : "Show hints"}
                  </Button>
                  <span className="muted small">
                    Wrong answers cost {BOSS_STAGE_DAMAGE} HP. Match the
                    expected output to strike.
                  </span>
                </div>
                {showHints && (
                  <div className="hint-box">
                    {stage.hints.map((h, i) => (
                      <p key={i}>
                        <strong>Hint {i + 1}:</strong> {h}
                      </p>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Modal
        open={defeatedOpen}
        onClose={() => setDefeatedOpen(false)}
        title="Victory!"
        maxWidth={460}
      >
        <div className="battle-victory">
          <motion.div
            className="victory-badge"
            initial={reduce ? false : { scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
          >
            <Icon name="trophy" size={38} />
          </motion.div>
          <h3>{boss.name} defeated!</h3>
          <p className="muted">
            You earned +{boss.rewardXP} XP and the{" "}
            <strong>{boss.name} Slayer</strong> badge.
          </p>
          <div className="battle-victory-actions">
            <Link to="/boss" className="btn btn-secondary btn-md">
              <Icon name="sword" size={17} />
              <span>Boss arena</span>
            </Link>
            <Link to="/chapters" className="btn btn-primary btn-md">
              <Icon name="book" size={17} />
              <span>Continue quest</span>
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
}
