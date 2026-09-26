"use client";

import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Expand, LoaderCircle, LockKeyhole, Pause, Play, RotateCcw, ScanLine, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { backgrounds, chapterInfo, chapters, intro, revisits, secret, storyQuestions, vault, type Scene } from "@/content/story";
import { chapterPrerequisite, champions, completionChanges, digitOrder, isChapterUnlocked, type Champion, type GameState, type TapTarget } from "@/lib/game";
import styles from "./Novel.module.css";

type View = "opening" | "intro" | "hub" | Champion | "vault" | "zilean" | "ending";
type Position = { view: View; index: number; revisit: boolean };
type PortalEntry = { chapter: Champion; revisit: boolean };
// The expanded edition changes scene indices; preserve game progress, not stale line offsets.
const storageKey = "purrtal-story-position-v4";
const storyFor = (view: View, revisit = false): Scene[] => view === "intro" ? intro : view === "vault" ? vault : view === "zilean" ? secret : champions.includes(view as Champion) ? (revisit ? revisits : chapters)[view as Champion] : [];
const allRestored = (state: GameState) => champions.every(c => state.completed[c]);
const zileanQuestionIndex = secret.findIndex(scene => scene.question === "zileanYuumiCount");

function readPosition(state: GameState): Position {
  const fallback: Position = { view: state.finished ? "ending" : state.secretUnlocked ? "zilean" : allRestored(state) ? "hub" : "opening", index: 0, revisit: false };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null") as Position | null;
    if (!saved || !["opening", "intro", "hub", ...champions, "vault", "zilean", "ending"].includes(saved.view)) return fallback;
    if (saved.view === "zilean" && !state.secretUnlocked) return fallback;
    if (saved.view === "ending" && !state.finished) return fallback;
    if (saved.view === "vault" && !allRestored(state)) return fallback;
    if (champions.includes(saved.view as Champion) && !isChapterUnlocked(state.completed, saved.view as Champion)) return { view: "hub", index: 0, revisit: false };
    const revisit = !!saved.revisit && champions.includes(saved.view as Champion) && state.completed[saved.view as Champion];
    const length = storyFor(saved.view, revisit).length;
    const savedIndex = saved.view === "zilean" && zileanQuestionIndex >= 0 && saved.index > zileanQuestionIndex && !state.zileanAnswered ? zileanQuestionIndex : saved.index;
    return { view: saved.view, index: Math.max(0, Math.min(Number.isInteger(savedIndex) ? savedIndex : 0, Math.max(0, length - 1))), revisit };
  } catch { return fallback; }
}
function PortalMark({ className }: { className?: string }) {
  return <svg className={className} width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true"><path d="M4 31V14a11 11 0 0 1 22 0v17M1 31h28M9 27V15a6 6 0 0 1 12 0v12" stroke="currentColor" strokeWidth="1.2"/><path d="m15 10 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4L9.5 15.5l4-1.5z" fill="currentColor"/></svg>;
}

export function Novel() {
  const [game, setGame] = useState<GameState | null>(null);
  const previous = useRef<GameState | null>(null);
  const [position, setPosition] = useState<Position>({ view: "opening", index: 0, revisit: false });
  const [error, setError] = useState("");
  const [notification, setNotification] = useState<TapTarget | null>(null);
  const [debug, setDebug] = useState(false);
  const [debugError, setDebugError] = useState("");
  const [busy, setBusy] = useState(false);
  const [still, setStill] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [journal, setJournal] = useState(false);
  const [entering, setEntering] = useState<PortalEntry | null>(null);
  const [answer, setAnswer] = useState("");
  const [answerError, setAnswerError] = useState("");
  const reduced = useReducedMotion();
  const noMotion = mounted && (still || !!reduced);
  const inFlight = useRef(false);
  const { view, index } = position;
  const scenes = storyFor(view, position.revisit);
  const scene = scenes[index];
  const waiting = !!(scene?.gate && !game?.completed[scene.gate]);
  const complete = game ? champions.filter(c => game.completed[c]).length : 0;
  const go = useCallback((view: View, index = 0, revisit = false) => { setPosition({ view, index, revisit }); setJournal(false); }, []);

  const receive = useCallback((next: GameState) => {
    const before = previous.current;
    if (!before) setPosition(readPosition(next));
    else {
      const changes = completionChanges(before, next);
      if (changes.length) setNotification(changes.includes("zilean") ? "zilean" : changes[0]);
      if (changes.includes("zilean")) setJournal(false);
      const reset = champions.some(c => before.completed[c] && !next.completed[c]);
      if (reset) { setPosition({ view: "opening", index: 0, revisit: false }); setNotification(null); setAnswer(""); setAnswerError(""); }
    }
    previous.current = next; setGame(next); setError("");
  }, []);
  const refresh = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const response = await fetch("/api/state", { cache: "no-store", signal: AbortSignal.timeout(8000) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      receive(data);
    } catch (e) { setError(e instanceof Error && e.name !== "TimeoutError" ? e.message : "The connection is taking a little longer. Retrying…"); }
    finally { inFlight.current = false; }
  }, [receive]);

  useEffect(() => {
    setMounted(true);
    void refresh();
    const timer = setInterval(() => { if (!document.hidden) void refresh(); }, 2000);
    const visible = () => { if (!document.hidden) void refresh(); };
    document.addEventListener("visibilitychange", visible);
    setDebug(new URLSearchParams(window.location.search).get("debug") === "1");
    try { setStill(localStorage.getItem("purrtal-still") === "true"); } catch {}
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", visible); };
  }, [refresh]);
  useEffect(() => { if (game) try { localStorage.setItem(storageKey, JSON.stringify(position)); } catch {} }, [position, game]);
  useEffect(() => {
    if (!notification) return;
    const id = setTimeout(() => setNotification(null), reduced || still ? 2000 : 3400);
    return () => clearTimeout(id);
  }, [notification, reduced, still]);
  useEffect(() => {
    if (notification !== "zilean") return;
    const timer = setTimeout(() => go("zilean"), still || reduced ? 0 : 1600);
    return () => clearTimeout(timer);
  }, [notification, still, reduced, go]);
  useEffect(() => {
    const next = scenes[index + 1];
    if (next && next.background !== scene?.background) { const img = new Image(); img.src = next.background; }
  }, [scenes, index, scene?.background]);
  useEffect(() => {
    if (!entering) return;
    const image = new Image();
    image.src = (entering.revisit ? revisits : chapters)[entering.chapter][0].background;
    const timer = setTimeout(() => { go(entering.chapter, 0, entering.revisit); setEntering(null); }, noMotion ? 420 : 1600);
    return () => clearTimeout(timer);
  }, [entering, noMotion, go]);

  function enterPortal(chapter: Champion) {
    if (entering || !game || !isChapterUnlocked(game.completed, chapter)) return;
    setJournal(false);
    setEntering({ chapter, revisit: game.completed[chapter] });
  }

  async function advance() {
    if (waiting || busy || !game) return;
    if (index < scenes.length - 1) { setPosition({ ...position, index: index + 1 }); return; }
    if (view === "zilean") {
      setBusy(true);
      try {
        const response = await fetch("/api/finish", { method: "POST" });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        receive(result); go("ending");
      } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
    } else if (view === "intro") enterPortal("yuumi");
    else if (view !== "vault") go("hub");
  }
  async function runDebug(action: string) {
    setBusy(true); setDebugError("");
    try {
      const response = await fetch("/api/debug", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.error);
      receive(data);
      if (action === "reset") { go("opening"); setNotification(null); setAnswer(""); setAnswerError(""); }
    } catch (e) { setDebugError((e as Error).message); } finally { setBusy(false); }
  }
  async function submitZileanAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !answer.trim()) return;
    setBusy(true); setAnswerError("");
    try {
      const response = await fetch("/api/answer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answer }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      receive(result);
      setPosition({ ...position, index: Math.min(index + 1, scenes.length - 1) });
    } catch (e) { setAnswerError((e as Error).message); } finally { setBusy(false); }
  }
  function toggleMotion() { const value = !still; setStill(value); try { localStorage.setItem("purrtal-still", String(value)); } catch {} }
  async function fullscreen() {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
    catch { setError("Fullscreen is unavailable in this browser. You can keep playing here."); }
  }

  const background = scene?.background ?? (view === "hub" ? backgrounds.hub : view === "ending" ? backgrounds.ending : backgrounds.opening);
  const title = view === "intro" ? "A little unexpected company" : view === "zilean" ? "The Last Purrtal" : view === "vault" ? "Three paths. One lock." : champions.includes(view as Champion) ? chapterInfo[view as Champion].title : "";
  const showCode = view === "vault" && index === vault.length - 1;
  const question = scene?.question ? storyQuestions[scene.question] : null;
  const unansweredQuestion = !!question && !game?.zileanAnswered;
  return <MotionConfig reducedMotion={noMotion ? "always" : "user"}>
    <main className={`${styles.world} ${noMotion ? styles.still : ""}`} data-view={view} data-rift={notification === "zilean" && !noMotion}>
      <AnimatePresence initial={false}>
        <motion.div className={styles.backdrop} key={background} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: noMotion ? 0 : 1 }}>
          {/* Supplied artwork is already optimized; native images avoid an extra runtime image request. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={background} alt={view === "ending" ? "Yuumi sits alone on a glowing balcony, reading a card beside an open envelope." : ""} fetchPriority="high" />
        </motion.div>
      </AnimatePresence>
      {view !== "ending" && <div className={styles.vignette} />}
      {view !== "ending" && <div className={styles.frame} aria-hidden="true" />}
      <AnimatePresence>
        {entering && <motion.section
          className={`${styles.portalTransition} ${styles[`${entering.chapter}Transition`]}`}
          data-portal-transition={entering.chapter}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: noMotion ? .12 : .28 }}
        >
          <div className={styles.transitionField} aria-hidden="true">
            <span className={`${styles.transitionVeil} ${styles.veilLeft}`} />
            <span className={`${styles.transitionVeil} ${styles.veilRight}`} />
            <div className={styles.transitionSparkles}>{Array.from({ length: 32 }, (_, i) => <i key={i} style={{ "--x": `${(i * 37) % 101}%`, "--y": `${(i * 61) % 97}%`, "--delay": `${(i % 8) * -.11}s`, "--size": `${4 + (i % 4) * 2}px` } as React.CSSProperties} />)}</div>
            <div className={styles.transitionOrbit}>{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
            <div className={styles.transitionAperture}><span className={styles.transitionDust}>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--i": i, "--radius": `${30 + i * 5}px`, "--dust-delay": `${i * -.06}s` } as React.CSSProperties} />)}</span></div>
          </div>
          <p>{entering.chapter === "yuumi" ? "Following Yuumi through the scattered stars…" : entering.chapter === "morgana" ? "Passing beyond Morgana’s veil…" : "Crossing into Lux’s living light…"}</p>
        </motion.section>}
      </AnimatePresence>
      {view !== "ending" && <header className={styles.header}>
        <div className={styles.tools}>
          {scene && view !== "intro" && <button className={styles.tool} onClick={() => go("hub")} aria-label="Return to the hub" title="Return to the hub"><ArrowLeft size={18} /></button>}
          {view !== "opening" && <button className={styles.tool} onClick={() => setJournal(!journal)} aria-label={journal ? "Close collected digits" : "View collected digits"} title="Collected digits" aria-expanded={journal}><BookOpen size={18} /></button>}
          <button className={styles.tool} onClick={toggleMotion} aria-label={still ? "Enable gentle motion" : "Pause decorative motion"} aria-pressed={still}>{still ? <Play size={16} /> : <Pause size={16} />}</button>
          <button className={`${styles.tool} ${styles.fullscreen}`} onClick={fullscreen} aria-label="Toggle fullscreen"><Expand size={17} /></button>
        </div>
      </header>}

      {view !== "ending" && error && <div role="alert" className={styles.error}><span>{error}</span><button onClick={() => { setError(""); void refresh(); }}>Retry</button></div>}

      {view === "opening" && <section className={styles.opening}>
        <div className={styles.openingOrnament} aria-hidden="true"><span /><Sparkles size={22} /><span /></div>
        <h1>Purrtal <span>Box</span></h1>
        <button className={styles.begin} onClick={() => go("intro")} disabled={!game}><span>{game ? "Begin the story" : "Finding your world…"}</span>{game ? <ArrowRight size={19} /> : <LoaderCircle size={18} className={styles.spinner} />}</button>
      </section>}

      {view === "hub" && <>
        <div className={styles.hubHeading}><h1>Follow the Purrtals</h1></div>
        <nav className={styles.portals} aria-label="Choose a chapter">
          {champions.map(c => {
            const unlocked = !!game && isChapterUnlocked(game.completed, c);
            const prerequisite = chapterPrerequisite[c];
            return <button key={c} className={`${styles.portal} ${game?.completed[c] ? styles.restored : ""} ${!unlocked ? styles.locked : ""}`} onClick={() => enterPortal(c)} disabled={!unlocked || !!entering} style={{ "--portal-color": chapterInfo[c].color } as React.CSSProperties} aria-label={unlocked ? `Enter ${chapterInfo[c].name}'s portal${game?.completed[c] ? ", restored" : ""}` : `${chapterInfo[c].name}'s portal, locked until ${prerequisite ? chapterInfo[prerequisite].name : "the previous path"} is restored`}>
            <span className={styles.portalHalo} aria-hidden="true" />
            <span className={styles.portalName}>{chapterInfo[c].name}</span><span className={styles.portalTitle}>{chapterInfo[c].title}</span>
            <span className={styles.portalAction}>{game?.completed[c] ? <><Check size={14} /> Restored · {game.digits[c]}</> : unlocked ? <>Enter the Purrtal <ChevronRight size={14} /></> : <><LockKeyhole size={13} /> Restore {prerequisite ? chapterInfo[prerequisite].name : "the previous path"} first</>}</span>
          </button>})}
        </nav>
        <div className={styles.hubFooter}>
          {game?.mode === "preview" && complete > 0 && <span className={styles.sampleNote}>Sample digits</span>}
          {complete === 3 && <button className={styles.smallAction} onClick={() => go("vault")}>View the vault code <ArrowRight size={16} /></button>}
          {game?.secretUnlocked && <button className={styles.smallAction} onClick={() => go("zilean")}>The Last Purrtal <ArrowRight size={16} /></button>}
        </div>
      </>}

      {scene && <>
        <h1 className={styles.srOnly}>{title}</h1>
        <AnimatePresence initial={false} mode="wait">
          {scene.sprite && <motion.img key={scene.sprite} src={scene.sprite} alt="" aria-hidden="true" className={`${styles.character} ${scene.speaker === "yuumi" ? styles.cat : ""}`} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: noMotion ? 0 : .4 }} />}
        </AnimatePresence>
        <section className={styles.dialogue} aria-label="Story dialogue">
          <div className={styles.speaker}>{scene.speaker === "narrator" ? <PortalMark /> : <><span className={styles.speakerLine} />{scene.speaker}<span className={styles.speakerLine} /></>}</div>
          <div className={styles.dialogueText} onClick={() => { if (!showCode && !unansweredQuestion) void advance(); }}>
            <p key={`${view}-${index}`} className={styles.words} aria-live="polite" aria-atomic="true">{scene.text}</p>
            {scene.digit && <span className={styles.revealedDigit} aria-label={`Revealed digit: ${game?.digits[scene.digit] ?? "pending"}`}>{game?.digits[scene.digit] ?? "—"}</span>}
          </div>
          {question && (unansweredQuestion ? <form className={styles.answerForm} onSubmit={submitZileanAnswer}>
            <label htmlFor="zilean-yuumi-count">{question.label}</label>
            <div className={styles.answerControls}>
              <input id="zilean-yuumi-count" name="yuumiCount" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off" autoFocus value={answer} onChange={event => { setAnswer(event.target.value.replace(/\D/g, "").slice(0, 4)); setAnswerError(""); }} placeholder={question.placeholder} aria-invalid={!!answerError} aria-describedby={answerError ? "zilean-answer-error" : undefined} />
              <button type="submit" disabled={busy || !answer.trim()}>{busy ? "Checking…" : question.submitLabel}<ArrowRight size={17} /></button>
            </div>
            {answerError && <p id="zilean-answer-error" className={styles.answerError} role="alert">{answerError}</p>}
          </form> : <p className={styles.answerAccepted}><Check size={16} /> The count is remembered.</p>)}
          {showCode && <><div className={styles.vaultDigits}>{digitOrder.map(c => <div key={c}><strong>{game?.digits[c] ?? "—"}</strong><span>{chapterInfo[c].name}</span></div>)}</div><p className={styles.vaultInstruction}>Open the vault in your box. See what it kept for you.</p></>}
          <div className={styles.dialogueFooter}>
            <button className={styles.previous} onClick={() => setPosition({ ...position, index: index - 1 })} disabled={index === 0} aria-label="Previous dialogue"><ArrowLeft size={16} /></button>
            {waiting ? <span className={styles.waiting} role="status"><ScanLine size={18} /><span>Find the hidden tag. Tap it with your phone.</span></span> : showCode || unansweredQuestion ? null : <button className={styles.continue} onClick={() => void advance()} disabled={busy}>{busy ? "Saving…" : index === scenes.length - 1 ? view === "intro" ? "Enter Yuumi’s Purrtal" : view === "zilean" ? "Finish the story" : "Return to the Purrtals" : "Continue"}<ArrowRight size={17} /></button>}
          </div>
        </section>
      </>}

      {view !== "ending" && journal && <aside className={styles.journal} aria-label="Collected digits"><div className={styles.journalTitle}><h2>Your discoveries</h2><button className={styles.tool} onClick={() => setJournal(false)} aria-label="Close discoveries"><X size={18} /></button></div>{digitOrder.map(c => <div className={styles.journalRow} key={c}><span>{chapterInfo[c].name}</span><strong>{game?.completed[c] ? game.digits[c] : "—"}</strong></div>)}{complete === 3 && <button className={styles.smallAction} onClick={() => go("vault")}>Open the way <ArrowRight size={16} /></button>}</aside>}

      {view !== "ending" && notification && notification !== "zilean" && <div className={`${styles.restorationMagic} ${styles[`${notification}Restoration`]}`} data-restoration={notification} aria-hidden="true">
        <div className={styles.restorationWash} />
        <div className={styles.restorationCore}><span /><span /></div>
        <div className={styles.restorationSweep}>{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
        <div className={styles.restorationSparkles}>{Array.from({ length: 42 }, (_, i) => <i key={i} style={{ "--x": `${(i * 43) % 101}%`, "--y": `${(i * 67) % 97}%`, "--delay": `${(i % 10) * -.08}s`, "--size": `${3 + (i % 5) * 2}px` } as React.CSSProperties} />)}</div>
      </div>}
      <AnimatePresence>{view !== "ending" && notification && <motion.div className={`${styles.notification} ${notification === "zilean" ? styles.timeReveal : ""}`} role="status" key={notification} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Sparkles size={24} /><span>{notification === "zilean" ? "Something moved between worlds." : `${chapterInfo[notification].name}’s Purrtal is restored.`}</span></motion.div>}</AnimatePresence>
      {view !== "ending" && notification === "zilean" && !noMotion && <div className={styles.clockRift} aria-hidden="true"><div className={styles.clockOuter} /><div className={styles.clockInner} /><div className={styles.clockHand} /><Sparkles size={34} /></div>}

      {view !== "ending" && debug && game?.mode === "preview" && <aside className={styles.debug} aria-label="Preview tools"><div><strong>Preview tools</strong><button onClick={() => setDebug(false)} aria-label="Close preview tools"><X size={15} /></button></div><p>Sample code only. Simulate a physical scan.</p><div className={styles.debugButtons}>{champions.map(c => <button key={c} onClick={() => void runDebug(c)} disabled={busy || !isChapterUnlocked(game.completed, c)}>Tap {c}</button>)}<button onClick={() => void runDebug("zilean")} disabled={busy || !allRestored(game)}>Tap zilean</button><button onClick={() => void runDebug("all")} disabled={busy}>Restore three</button><button onClick={() => void runDebug("reset")} disabled={busy}><RotateCcw size={12} /> Reset</button></div>{debugError && <p role="alert">{debugError}</p>}</aside>}
    </main>
  </MotionConfig>;
}
