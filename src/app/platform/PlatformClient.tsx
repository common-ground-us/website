"use client";

import { useCallback, useEffect, useState } from "react";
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
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [chart, setChart] = useState<string | null>(null);
  const [readmeOpen, setReadmeOpen] = useState(false);
  const [editionOpen, setEditionOpen] = useState(false);

  // Read-me sticky: show on first visit unless dismissed previously. This is
  // deliberately post-mount (localStorage is client-only), so the static HTML
  // ships with the overlay closed and it opens after hydration.
  useEffect(() => {
    let skip = false;
    try {
      skip = localStorage.getItem("cg_readme_hidden") === "1";
    } catch {}
    if (!skip) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReadmeOpen(true);
    }
  }, []);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    track("platform_mode_change", { mode: m });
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

  const srcDoc = chart
    ? CHARTS[chart].replace('data-theme="light"', `data-theme="${theme}"`)
    : "";

  const wrapClass =
    "cg-platform" +
    (mode === "pres" ? " present" : "") +
    (mode === "snap" ? " snapshot" : "");

  return (
    <div className={wrapClass} data-theme={theme} onClick={onWrapClick}>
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
              Each section is a <b>Platform</b> plank — how we frame it, then the
              policies that carry it. For each policy: the party split, the data
              source, its tier, and its current status.
            </p>
            <p className="src">
              Platform bar: more than two-thirds support in <em>both</em> parties.
              Sources: Program for Public Consultation / Voice of the People (U.
              Maryland); legislative status from Congress. Compiled December 10, 2026.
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
                ▤ Presentation
              </button>
              <button
                className={"seg-btn" + (mode === "ana" ? " active" : "")}
                role="radio"
                aria-checked={mode === "ana"}
                onClick={() => setMode("ana")}
              >
                ▥ Analysis
              </button>
              <button
                className={"seg-btn" + (mode === "snap" ? " active" : "")}
                role="radio"
                aria-checked={mode === "snap"}
                onClick={() => setMode("snap")}
              >
                ▦ Snapshot
              </button>
            </div>
            <button
              className="toggle"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? "◑ Light" : "◐ Dark"}
            </button>
          </div>
        </div>

        <div className="key">
          <span className="pill plat">In Platform · &gt;⅔ both parties</span>
          <span className="pill maj">Bipartisan majority · Congress could add</span>
          <span className="pill excl">Excluded · not bipartisan</span>
          <span style={{ marginLeft: 6 }}></span>
          <span className="pill win">✓ Legislative win</span>
          <span style={{ color: "var(--muted)" }}>
            — Presentation mode hides the framing rows
          </span>
        </div>

        <div id="planks" dangerouslySetInnerHTML={{ __html: PLANKS_HTML }} />
        <div className="foot" id="foot" dangerouslySetInnerHTML={{ __html: FOOT_HTML }} />
        <div id="snapshot" dangerouslySetInnerHTML={{ __html: SNAPSHOT_HTML }} />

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
