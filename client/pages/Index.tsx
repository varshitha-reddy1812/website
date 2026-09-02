import {
  useState,
  useRef,
  useEffect,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Heart, PenLine, ArrowRight } from "lucide-react";
import { SkyBackground } from "@/components/SkyBackground";
import { CryBabyGirl } from "@/components/characters/CryBabyGirl";
import { HappyDance } from "@/components/characters/HappyDance";
import { HuggingCouple } from "@/components/characters/HuggingCouple";
import { KissingCheerGirl } from "@/components/characters/KissingCheerGirl";
import { PleaseCallGirl } from "@/components/characters/PleaseCallGirl";
import { COLORS } from "@/constants/colors";
import { NOTE_LINE_ONE, NOTE_LINE_TWO } from "@/constants/copy";
import { useMobile } from "@/hooks/useMobile";
import type { MissPhase, Stage } from "@/types";
import "@/styles/letter.css";

export default function Index() {
  const [stage, setStage] = useState<Stage>("envelope");
  const [opening, setOpening] = useState(false);

  const [callDate, setCallDate] = useState("");
  const [callTime, setCallTime] = useState("");
  const [error, setError] = useState("");

  const [missPhase, setMissPhase] = useState<MissPhase>("ask");
  const [missPercent, setMissPercent] = useState(0);
  const [barExtended, setBarExtended] = useState(false);
  const [isInfinite, setIsInfinite] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hintText, setHintText] = useState("slide to tell me how much");
  const [noNudge, setNoNudge] = useState("");

  const trackRef = useRef<HTMLDivElement>(null);
  const baseWidthRef = useRef(0);
  const dragActive = useRef(false);
  const cheerTimerRef = useRef<number | null>(null);

  const isMobile = useMobile();

  const extendExtra = isMobile
    ? 0
    : isInfinite
      ? 28
      : barExtended
        ? Math.min(28, ((missPercent - 100) / 400) * 28)
        : 0;

  const fillWidth = isInfinite ? 100 : missPercent <= 100 ? missPercent : 100;
  const thumbPct = isInfinite ? 100 : Math.min(100, Math.max(0, missPercent));

  function goToCheerSoon(delayMs = 700) {
    if (cheerTimerRef.current != null) return;
    cheerTimerRef.current = window.setTimeout(() => {
      cheerTimerRef.current = null;
      setMissPhase("cheer");
    }, delayMs);
  }

  function percentFromClientX(clientX: number) {
    const base = baseWidthRef.current;
    if (!base) return 0;
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const raw = (x / base) * 100;

    if (raw <= 100) {
      return Math.max(0, Math.min(100, raw));
    }

    const overshoot = raw - 100;
    return 100 + overshoot * overshoot * 0.4 + overshoot * 5;
  }

  function applyPercent(value: number) {
    if (value > 100 && !barExtended) {
      setBarExtended(true);
      setHintText("wait… you can go further??");
      goToCheerSoon(700);
    }

    if (value >= 520) {
      setIsInfinite(true);
      setMissPercent(999999);
      setHintText("okay. it's infinite.");
      if (cheerTimerRef.current != null) {
        window.clearTimeout(cheerTimerRef.current);
        cheerTimerRef.current = null;
      }
      setMissPhase("cheer");
      return;
    }

    setIsInfinite(false);
    if (value <= 100) {
      setBarExtended(false);
    }
    setMissPercent(Math.floor(value));

    if (value > 100 && value < 520) {
      setHintText("keep going… there's no ceiling");
    } else if (value >= 95 && value <= 100) {
      setHintText("hmm… try pulling a little past 100%");
    } else if (value > 40) {
      setHintText("mmm higher…");
    } else if (value > 0) {
      setHintText("slide to tell me how much");
    }
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (missPhase !== "howmuch") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragActive.current = true;
    setDragging(true);

    const el = trackRef.current;
    if (el) {
      const parent = el.parentElement;
      const parentWidth = parent?.clientWidth ?? el.clientWidth;
      baseWidthRef.current = parentWidth;
    }

    applyPercent(percentFromClientX(e.clientX));
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragActive.current) return;
    applyPercent(percentFromClientX(e.clientX));
  }

  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragActive.current) return;
    dragActive.current = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  }

  useEffect(() => {
    if (missPhase === "howmuch") {
      setMissPercent(0);
      setBarExtended(false);
      setIsInfinite(false);
      setHintText("slide to tell me how much");
      baseWidthRef.current = 0;
      if (cheerTimerRef.current != null) {
        window.clearTimeout(cheerTimerRef.current);
        cheerTimerRef.current = null;
      }
    }
  }, [missPhase]);

  useEffect(() => {
    return () => {
      if (cheerTimerRef.current != null) {
        window.clearTimeout(cheerTimerRef.current);
      }
    };
  }, []);

  function handleOpenEnvelope() {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      setStage("letter");
    }, 900);
  }

  function goToSchedule() {
    setStage("schedule");
  }

  function handleMissYes() {
    setNoNudge("");
    setMissPhase("howmuch");
  }

  function handleMissNo() {
    setNoNudge("hmm… try again 🥺 you know the answer~");
  }

  function formatDate(d: string) {
    if (!d) return "";
    const dt = new Date(d + "T00:00:00");
    return dt.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }

  function formatTime(t: string) {
    if (!t) return "";
    const [h, m] = t.split(":");
    const dt = new Date();
    dt.setHours(Number(h), Number(m));
    return dt.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function handlePickTime() {
    if (!callDate || !callTime) {
      setError("Pick a date and time first, baby.");
      return;
    }
    setError("");
    setStage("sent");
  }

  return (
    <div className="page">
      <SkyBackground />

      <div className="content">
        <div className="step-dots">
          <div className={`dot ${stage === "envelope" ? "active" : ""}`} />
          <div className={`dot ${stage === "letter" ? "active" : ""}`} />
          <div className={`dot ${stage === "schedule" ? "active" : ""}`} />
          <div className={`dot ${stage === "sent" ? "active" : ""}`} />
        </div>

        {stage === "envelope" && (
          <>
            <h1 className="headline">good morning baby!!!!!!</h1>
            <div className="hug-stack">
              <HuggingCouple />
              <div className="envelope-wrap">
                <div className="envelope-scene">
                  <div
                    className={`envelope ${opening ? "opening" : ""}`}
                    onClick={handleOpenEnvelope}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpenEnvelope();
                      }
                    }}
                    aria-label="Open the envelope"
                  >
                    <div className="env-flap" />
                    <div className="seal">
                      <Heart size={20} color="#fff" fill="#fff" />
                    </div>
                    <div className="env-body" />
                  </div>
                </div>
              </div>
            </div>
            <div className="hint">tap the envelope to open it</div>
          </>
        )}

        {stage === "letter" && (
          <div className="letter-card">
            <div className="miss-line">
              <p>{NOTE_LINE_ONE}</p>
              <CryBabyGirl />
            </div>
            <p className="note-rest">{NOTE_LINE_TWO}</p>

            <div className="miss-box">
              {missPhase === "ask" && (
                <>
                  <p className="miss-q">do you miss me??</p>
                  <div className="choice-row">
                    <button
                      type="button"
                      className="choice-btn yes"
                      onClick={handleMissYes}
                    >
                      yes!!
                    </button>
                    <button
                      type="button"
                      className="choice-btn"
                      onClick={handleMissNo}
                    >
                      no
                    </button>
                  </div>
                  {noNudge && <p className="no-nudge">{noNudge}</p>}
                </>
              )}

              {missPhase === "howmuch" && (
                <div className="howmuch-wrap">
                  <p className="howmuch-label">how much do you miss me?</p>
                  <div
                    className={`miss-slider-shell ${dragging ? "dragging" : ""}`}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    role="slider"
                    aria-valuemin={0}
                    aria-valuemax={isInfinite ? undefined : 100}
                    aria-valuenow={isInfinite ? undefined : missPercent}
                    aria-valuetext={
                      isInfinite ? "infinity percent" : `${missPercent} percent`
                    }
                    aria-label="How much do you miss me"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (isInfinite) return;
                      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                        e.preventDefault();
                        applyPercent(
                          Math.min(600, missPercent + (e.shiftKey ? 25 : 5)),
                        );
                      } else if (
                        e.key === "ArrowLeft" ||
                        e.key === "ArrowDown"
                      ) {
                        e.preventDefault();
                        applyPercent(
                          Math.max(0, missPercent - (e.shiftKey ? 25 : 5)),
                        );
                      }
                    }}
                  >
                    <div
                      ref={trackRef}
                      className={`miss-meter ${barExtended ? "extended" : ""} ${isInfinite ? "infinite" : ""}`}
                      style={{
                        width: `calc(100% + ${extendExtra}%)`,
                      }}
                      aria-hidden="true"
                    >
                      <div
                        className={`cap-label ${barExtended || isInfinite ? "hide" : ""}`}
                      >
                        100%
                      </div>
                      <div
                        className="miss-meter-fill"
                        style={{
                          width: `${Math.max(fillWidth > 0 ? 3 : 0, fillWidth)}%`,
                        }}
                      />
                      <div
                        className={`miss-thumb ${dragging ? "dragging" : ""} ${isInfinite ? "infinite" : ""}`}
                        style={{ left: `${thumbPct}%` }}
                      >
                        <Heart size={12} color="#b5385a" fill="#b5385a" />
                      </div>
                    </div>
                    <div
                      className={`extend-hint ${barExtended || isInfinite ? "show" : ""}`}
                    >
                      {isInfinite
                        ? "∞  the bar broke… forever"
                        : "oh wait — this bar keeps going →"}
                    </div>
                  </div>
                  <div className={`miss-percent ${isInfinite ? "infinite" : ""}`}>
                    <span>
                      {isInfinite ? "∞" : `${missPercent.toLocaleString()}%`}
                    </span>{" "}
                    {isInfinite
                      ? "— no limit"
                      : missPercent > 100
                        ? "…and still climbing"
                        : missPercent >= 100
                          ? "— try going past it"
                          : ""}
                  </div>
                  <div className="miss-hint">{hintText}</div>
                  {(missPercent > 0 || isInfinite) && (
                    <button
                      type="button"
                      className="cute-btn confirm-miss"
                      onClick={() => setMissPhase("cheer")}
                    >
                      {isInfinite ? "that's forever" : "that's how much"}{" "}
                      <Heart size={14} fill="currentColor" />
                    </button>
                  )}
                </div>
              )}

              {missPhase === "cheer" && (
                <div className="cheer-wrap">
                  <KissingCheerGirl />
                  <p className="yay-text">yayyyyyyyyyy</p>
                  <p className="love-chant">
                    love you love you love you love you
                  </p>
                  <div className="miss-percent" style={{ marginTop: "0.35rem" }}>
                    love meter:{" "}
                    <span>
                      {isInfinite || missPercent > 100
                        ? "∞%"
                        : `${missPercent.toLocaleString()}%`}
                    </span>
                  </div>
                  <button
                    className="cute-btn"
                    style={{ marginTop: "0.75rem" }}
                    onClick={goToSchedule}
                  >
                    continue <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {stage === "schedule" && (
          <div className="letter-card">
            <PleaseCallGirl />

            <div className="field-row">
              <div className="field">
                <label>date</label>
                <input
                  type="date"
                  value={callDate}
                  onChange={(e) => setCallDate(e.target.value)}
                />
              </div>
              <div className="field">
                <label>time</label>
                <input
                  type="time"
                  value={callTime}
                  onChange={(e) => setCallTime(e.target.value)}
                />
              </div>
            </div>

            {error && <div className="error-text">{error}</div>}

            <button className="cute-btn full" onClick={handlePickTime}>
              that's the date <ArrowRight size={16} />
            </button>
          </div>
        )}

        {stage === "sent" && (
          <div className="letter-card sent-card">
            <HappyDance />
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "1.45rem",
                color: COLORS.plum,
                margin: "0.85rem 0 0.35rem",
              }}
            >
              yayyy it's a date!!
            </div>
            <p
              style={{
                color: "#6b5b7a",
                fontSize: "0.95rem",
                lineHeight: 1.6,
              }}
            >
              See you on {formatDate(callDate)} at {formatTime(callTime)}. I'll
              be dancing until then~
            </p>
            <button
              className="cute-btn"
              style={{ marginTop: "0.9rem" }}
              onClick={() => {
                setMissPhase("ask");
                setMissPercent(0);
                setBarExtended(false);
                setIsInfinite(false);
                setHintText("slide to tell me how much");
                setNoNudge("");
                setStage("letter");
              }}
            >
              <PenLine size={16} /> back to the letter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
