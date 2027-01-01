"use client";

import { useCallback, useEffect, useState } from "react";
import type { MouseEvent as RMouseEvent, KeyboardEvent as RKeyboardEvent } from "react";
import "./platform.css";
import { CHARTS } from "./platformCharts";
import { planksHTML, footHTML, snapshotHTML } from "./platformRender";

type Mode = "pres" | "ana" | "snap";

// Built once at module load — pure data → HTML, so it is server-prerendered
// into the static export (crawlable for SEO) rather than injected on the client.
const PLANKS_HTML = planksHTML();
const FOOT_HTML = footHTML();
const SNAPSHOT_HTML = snapshotHTML();

// Discourse forum paused (too little traffic). Hide the forum hook until a
// new forum app is chosen (2026-10-26).
const DISCUSS_ENABLED = false;

function track(event: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export default function PlatformClient() {
  const [mode, setModeState] = useState<Mode>("pres");
  // Dark mode removed (Dec 2026) — the page is light only.
  const [chart, setChart] = useState<string | null>(null);
  const [readmeOpen, setReadmeOpen] = useState(false);
  const [editionOpen, setEditionOpen] = useState(false);

  // Read-me sticky: disabled (Dec 2026) — a visitor arriving from a plank link
  // should land on that plank, not a gate, so the overlay no longer auto-opens.
  // The markup stays in place for a possible future manual trigger.

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    track("platform_mode_change", { mode: m });
  }, []);

  // Snapshot doubles as a table of contents: tapping a plank heading switches to
  // Presentation and scrolls to that plank. Delegated, since the snapshot markup
  // is static HTML. Double rAF lets the planks render before we scroll.
  const jumpToPlank = useCallback((id: string) => {
    setModeState("pres");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }),
    );
  }, []);
  const onSnapClick = useCallback(
    (e: RMouseEvent<HTMLDivElement>) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-jump]");
      if (el?.dataset.jump) jumpToPlank(el.dataset.jump);
    },
    [jumpToPlank],
  );
  const onSnapKey = useCallback(
    (e: RKeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-jump]");
      if (el?.dataset.jump) {
        e.preventDefault();
        jumpToPlank(el.dataset.jump);
      }
    },
    [jumpToPlank],
  );

  // On phones, open in Snapshot — the one-page overview that lets you get your
  // bearings — rather than the long Presentation scroll. (Analysis is also
  // disabled on phones; it's a desktop detail view.) Set without firing a
  // mode-change event, since this is an automatic default, not a user choice.
  useEffect(() => {
    try {
      if (window.matchMedia("(max-width: 640px)").matches) setModeState("snap");
    } catch {
      /* no-op */
    }
  }, []);

  const openChart = useCallback(
    (href: string) => {
      if (!CHARTS[href]) return false;
      setChart(href);
      track("platform_chart_open", { chart_id: href });
      return true;
    },
    [],
  );
  const closeChart = useCallback(() => setChart(null), []);

  const dismissReadme = useCallback((dontShowAgain: boolean) => {
    if (dontShowAgain) {
      try {
        localStorage.setItem("cg_readme_hidden", "1");
      } catch {}
    }
    setReadmeOpen(false);
  }, []);

  // Escape closes whichever overlay is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (chart) closeChart();
      else if (editionOpen) setEditionOpen(false);
      else if (readmeOpen) setReadmeOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [chart, readmeOpen, editionOpen, closeChart]);

  // Delegate chart-link clicks coming from the injected plank HTML.
  const onWrapClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      const link = target.closest?.(".chartlink") as HTMLElement | null;
      if (!link) return;
      const href = link.getAttribute("data-chart");
      if (href && openChart(href)) e.preventDefault();
    },
    [openChart],
  );

  const [rmDont, setRmDont] = useState(false);

  const srcDoc = chart ? CHARTS[chart] : "";

  const wrapClass =
    "cg-platform" +
    (mode === "pres" ? " present" : "") +
    (mode === "snap" ? " snapshot" : "");

  return (
    <div className={wrapClass} data-theme="light" onClick={onWrapClick}>
      <div className="wrap">
        <div className="topbar">
          <div>
            <p className="kicker">
              Common Ground · Edition 1 ·{" "}
              <button
                type="button"
                className="edlink"
                aria-haspopup="dialog"
                aria-expanded={editionOpen}
                onClick={() => setEditionOpen(true)}
              >
                What&apos;s an edition?
              </button>
            </p>
            <h1>The Common Ground Platform</h1>
            <p className="sub">
              <b>What do Republicans and Democrats agree on?</b> More than
              we&apos;re told. Researchers at the University of Maryland&apos;s
              Program for Public Consultation found 88 federal policies backed by
              more than two-thirds of both parties. We&apos;ve taken policies with
              that kind of support, from their work and other leading research, and
              organized them into nine planks, each on an issue Americans care
              about. Every plank starts with the problem it addresses.
            </p>
            <p className="src">
              Our criteria: every policy on the Platform has the support of more
              than two-thirds of both Republicans and Democrats, and respects
              individual constitutional rights.{" "}
              <a href="/governance/platform-rationale/">
                How we chose each policy, and what we left out →
              </a>{" "}
              Sources: Program for Public Consultation / Voice of the People
              (University of Maryland) and others, cited in each plank; legislative
              status from Congress. Published January 4, 2027.
            </p>
            {DISCUSS_ENABLED && (
              <p className="discuss-hook">
                <a
                  href="https://common-ground-us.discourse.group/c/platform-planks/6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 Discuss the Planks on the forum →
                </a>
              </p>
            )}
          </div>
          <div className="controls">
            <div className="segmented" role="radiogroup" aria-label="View mode">
              <button
                className={"seg-btn" + (mode === "pres" ? " active" : "")}
                role="radio"
                aria-checked={mode === "pres"}
                onClick={() => setMode("pres")}
              >
                <span className="seg-name">▤ Presentation</span>
                <span className="seg-desc">the story</span>
              </button>
              <button
                className={"seg-btn" + (mode === "ana" ? " active" : "")}
                role="radio"
                aria-checked={mode === "ana"}
                data-seg="ana"
                onClick={() => setMode("ana")}
              >
                <span className="seg-name">▥ Analysis</span>
                <span className="seg-desc">all the numbers</span>
                <span className="seg-smhint">desktop only</span>
              </button>
              <button
                className={"seg-btn" + (mode === "snap" ? " active" : "")}
                role="radio"
                aria-checked={mode === "snap"}
                onClick={() => setMode("snap")}
              >
                <span className="seg-name">▦ Snapshot</span>
                <span className="seg-desc">one page</span>
              </button>
            </div>
          </div>
        </div>

        <div className="key">
          <span className="pill plat">In Platform · &gt;⅔ both parties</span>
          <span className="pill maj">Bipartisan majority · Congress could add</span>
          <span className="pill excl">Not on the Platform</span>
          <span style={{ marginLeft: 6 }}></span>
          <span className="pill win">✓ Legislative win</span>
          <span style={{ color: "var(--muted)" }}>
            — Presentation mode hides the framing rows
          </span>
        </div>

        <div id="planks" dangerouslySetInnerHTML={{ __html: PLANKS_HTML }} />
        <div className="foot" id="foot" dangerouslySetInnerHTML={{ __html: FOOT_HTML }} />
        <div
          id="snapshot"
          onClick={onSnapClick}
          onKeyDown={onSnapKey}
          dangerouslySetInnerHTML={{ __html: SNAPSHOT_HTML }}
        />

        <div className="standcta">
          <p className="standcta-lead">
            Agreement that stays private changes nothing.
          </p>
          <a className="standcta-btn" href="/get-involved/">
            Stand Up and Be Counted <span aria-hidden="true">→</span>
          </a>
        </div>

        <div
          id="chartModal"
          className={"cmodal" + (chart ? " open" : "")}
          aria-hidden={chart ? "false" : "true"}
        >
          <div className="cmback" onClick={closeChart}></div>
          <div className="cmbox">
            <div className="cmbar">
              <button className="cmclose" aria-label="Close chart" onClick={closeChart}>
                ✕
              </button>
            </div>
            <iframe className="cmframe" title="Diagnostic chart" srcDoc={srcDoc} />
          </div>
        </div>

        <div
          id="editionPanel"
          className={"edmodal" + (editionOpen ? " open" : "")}
          aria-hidden={editionOpen ? "false" : "true"}
        >
          <div className="edback" onClick={() => setEditionOpen(false)}></div>
          <div
            className="edbox"
            role="dialog"
            aria-modal="true"
            aria-label="What's an edition?"
          >
            <button
              className="edclose"
              aria-label="Close"
              onClick={() => setEditionOpen(false)}
            >
              ✕
            </button>
            <h2>What&apos;s an edition?</h2>
            <p>
              The Common Ground Platform is published in numbered editions, like a
              reference work. <b>Edition 1</b> is the Platform as it stood on
              December 10, 2026: every policy, figure and source on this page.
            </p>
            <p>We keep each edition as a permanent public record, for two reasons:</p>
            <ul>
              <li>
                <b>Transparency.</b> Anyone can see exactly what we said and when,
                and what changed from one edition to the next.
              </li>
              <li>
                <b>Research.</b> Researchers, journalists and citizens can cite a
                fixed version and come back to it years from now.
              </li>
            </ul>
            <p>
              Small corrections are listed in the changelog. Larger updates become
              the next edition.
            </p>
            <p className="edlog">
              Changelog — Edition 1, December 10, 2026: first edition.
            </p>
          </div>
        </div>

        <div
          id="readme"
          className={"rmodal" + (readmeOpen ? " open" : "")}
          aria-hidden={readmeOpen ? "false" : "true"}
        >
          <div className="rmback" onClick={() => setReadmeOpen(false)}></div>
          <div className="rmsticky" role="dialog" aria-label="Read me first">
            <h2>📌 Read me first</h2>
            <div className="rmbody">
            <p>
              Welcome to the <b>Common Ground Platform</b> — the policies where a
              supermajority of <b>both</b> parties actually agree.
            </p>
            <ul>
              <li>
                <b>Nine planks</b>, each carrying its own policies.
              </li>
              <li>
                <b>Each plank names the problem it seeks to address — and measures it.</b> Open “<b>▸ the
                problem, measured</b>” to see the chart.
              </li>
              <li>
                <b>Three ways to view it:</b> it opens in <b>Presentation</b>;
                there&apos;s also a <b>Snapshot</b> one-pager and a fuller{" "}
                <b>Analysis</b> view — switch at the top.
              </li>
              <li>
                <b>Best on a big screen</b> — a phone will feel cramped.
              </li>
              <li>
                <b>Policy Status is still being built.</b> The policies and how we
                frame them are finished; the <b>Policy Status</b> column is early and
                partly illustrative.
              </li>
            </ul>
            </div>
            <div className="rmfoot">
              <label className="rmchk">
                <input
                  type="checkbox"
                  checked={rmDont}
                  onChange={(e) => setRmDont(e.target.checked)}
                />{" "}
                Don&apos;t show this again
              </label>
              <button className="rmbtn" onClick={() => dismissReadme(rmDont)}>
                Got it
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
