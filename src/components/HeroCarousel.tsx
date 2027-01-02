"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { track } from "@/lib/track";

type Slide = {
  eyebrow?: string;
  headline: string;
  line?: string;
  img: string;
  alt: string;
  href: string;
  credit?: string; // AI-generated illustrations carry a visible credit (slide 1 only)
};

/**
 * Home hero slide module (v4 — Set A content, Dec 2026).
 * Each slide: optional eyebrow, headline + supporting line as page text, then a
 * Research chart image (which carries its own source line), then a
 * "See the evidence →" link to the plank it belongs to. Slides sit in a white
 * card on the navy hero; prev · dots · next · pause/play sit below the card.
 * Auto-rotation stops the moment a visitor taps an arrow or dot (WCAG 2.2.2).
 * Sets B and C are still in draft; everyone sees Set A for now, and slide
 * events are tagged with the visitor's actual set.
 */
const SLIDES: Slide[] = [
  {
    headline: "Americans agree on more than you think.",
    line: "88 federal policies have the support of more than two-thirds of both Republicans and Democrats.",
    img: "/images/slides/slide1-agreement.webp",
    alt: "Two neighbors lean over a kitchen table, talking across a printed page that reads '88 policies we both support.' Source: Program for Public Consultation, University of Maryland, 2026. Illustration generated with AI.",
    href: "/platform/",
  },
  {
    headline: "We misjudge each other.",
    line: "Democrats think fewer than half of Republicans want more done to keep guns from dangerous people. Nearly two in three do. Republicans think fewer than half of Democrats support the right to bear arms. Two in three do.",
    img: "/images/slides/slide2-perception.png",
    alt: "Two pairs of horizontal bars. Republicans who want government to do more to keep guns from dangerous people: Democrats guessed 47%, actually 65%. Democrats who say law-abiding citizens have the right to bear arms: Republicans guessed 44%, actually 68%. A dotted line marks half.",
    href: "/platform/#plank-gun-safety",
  },
  {
    eyebrow: "Who is being served?",
    headline: "When groups have competing preferences, who wins?",
    line: "The average citizen's independent influence on federal policy is near zero.",
    img: "/images/slides/slide3-gilens.png",
    alt: "Horizontal bar chart of four groups' independent influence on whether a federal policy changed, 1981–2002: economic elites 0.78, business interest groups 0.43, mass-based interest groups 0.24, average citizens 0.05, labeled \u201c\u2248 zero\u201d and highlighted. The citizens' estimate is not statistically different from zero.",
    href: "/platform/#plank-government-performance",
  },
  {
    eyebrow: "Who is being served?",
    headline: "We pay nearly twice as much for health care as peer democracies, and live 3.7 years less.",
    img: "/images/slides/slide4-health.png",
    alt: "Scatter plot of health spending per person against life expectancy for twelve wealthy countries. Eleven peers cluster between $5,400 and $9,800 and 81 to 84.5 years; the United States sits alone at $14,775 and 79.0 years, nearly twice the peer spending and 3.7 fewer years. Flags mark the US, Canada, the UK and Japan.",
    href: "/platform/#plank-healthcare",
  },
  {
    eyebrow: "Who is being served?",
    headline: "Taxes owed but never paid, and gains that escape income tax entirely.",
    line: "$606 billion a year goes unpaid, more than half of it by the top 10%. Another $72.5 billion is never collected because gains are erased at death.",
    img: "/images/slides/slide5-tax.png",
    alt: "Left, a single stacked bar: $606 billion in taxes owed but not paid each year, with about $320 billion from the top 10% and about $170 billion from the top 1% highlighted. Right, $72.5 billion a year not collected because capital gains are erased when assets pass at death; a bar shows that the top 1% of households 55 and older hold about 44% of their age group's unrealized gains.",
    href: "/platform/#plank-an-honest-system",
  },
  {
    headline: "Change is possible.",
    line: "78% of Republicans and 75% of Democrats want to ban stock trading by members of Congress. The House passed a ban, 296\u2013126; the Senate never voted, and both chambers\u2019 new majorities call it a first-month priority.",
    img: "/images/slides/slide6-stock.png",
    alt: "A vertical timeline with five steps: December 2025, a rank-and-file petition to force a vote; July 2026, the House passes a first version 232\u2013198 and a Senate cloture vote fails 53\u201347 on September 30; December 9, 2026, the House passes the ban 296\u2013126, checked; December 10 and 16, the Senate blocks fast passage; January 2027, the next Congress. Caption: 76% support the ban, 78% of Republicans and 75% of Democrats.",
    href: "/platform/#plank-government-performance",
  },
];

const INTERVAL_MS = 7000;

export default function HeroCarousel({ set = "A" }: { set?: "A" | "B" | "C" }) {
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  // Explicit stop: set when a visitor taps an arrow/dot, or the pause button.
  const [stopped, setStopped] = useState(false);
  // Index of the chart shown full-screen (tap to enlarge), or null when closed.
  const [zoom, setZoom] = useState<number | null>(null);
  const reducedMotion = useRef(false);

  const count = SLIDES.length;
  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );
  // A manual move also halts auto-rotation (QA #3 / WCAG 2.2.2).
  // Fire a per-slide nav event (slide number + visitor set) on arrow/dot use;
  // skip no-op taps on the current dot. Auto-rotation is intentionally untracked
  // to keep event volume tied to real intent.
  const manualGo = useCallback(
    (next: number) => {
      setStopped(true);
      const target = ((next % count) + count) % count;
      if (target !== index) track("home_slide_nav", { slide: target + 1, set });
      go(next);
    },
    [go, count, index, set]
  );

  useEffect(() => {
    reducedMotion.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (stopped || hoverPaused || reducedMotion.current || count <= 1) return;
    const t = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, stopped, hoverPaused, count, go]);

  // Close the enlarged-chart overlay on Escape.
  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [zoom]);

  const rotating = !stopped && !hoverPaused && !reducedMotion.current;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Common Ground highlights"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      {/* White slide card on the navy hero */}
      <div className="bg-white text-[#1a2a4a] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.22)] px-5 py-3.5 sm:px-6 sm:py-5 max-w-[860px] mx-auto">
        <div className="min-w-0" aria-live="polite">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.headline}
              hidden={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              {/* Desktop: text and chart share the width 50/50, vertically centered.
                  The charts are landscape (3:2), so a half-width chart stays short and
                  the buttons below clear the fold. Mobile: stack. */}
              <div className="sm:grid sm:grid-cols-2 sm:gap-5 sm:items-center">
                <div className="min-w-0">
                  {slide.eyebrow && (
                    <p className="font-sans italic text-[13px] text-[#5a6472] mb-1.5">
                      {slide.eyebrow}
                    </p>
                  )}
                  <p className="font-display text-[18px] sm:text-[24px] leading-[1.14] tracking-[-0.4px] font-extrabold text-[#1a2a4a] [text-wrap:balance]">
                    {slide.headline}
                  </p>
                  {slide.line && (
                    <p className="font-sans text-[12.5px] sm:text-[14px] leading-[1.45] text-[#5a6472] mt-1.5 sm:mt-2 [text-wrap:pretty]">
                      {slide.line}
                    </p>
                  )}
                </div>
                <div className="min-w-0 mt-2 sm:mt-0">
                  <button
                    type="button"
                    onClick={() => setZoom(i)}
                    aria-label={`Enlarge chart: ${slide.headline}`}
                    className="block w-full cursor-zoom-in rounded-lg focus-visible:outline-[#b22234]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.img}
                      alt={slide.alt}
                      width={1800}
                      height={1200}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="block w-full h-auto mx-auto rounded-lg"
                    />
                    <span className="sm:hidden mt-1 flex items-center justify-center gap-1 text-[11px] font-semibold text-[#5a6472]">
                      <span aria-hidden="true">⤢</span> Tap chart to enlarge
                    </span>
                  </button>
                  {slide.credit && (
                    <p className="font-sans text-[11px] leading-snug text-[#5A6472] mt-1.5 text-center sm:text-right">
                      {slide.credit}
                    </p>
                  )}
                </div>
              </div>
              <a
                href={slide.href}
                onClick={() => track("home_slide_cta", { slide: i + 1, set })}
                className="inline-flex items-center gap-1.5 mt-2.5 sm:mt-3 font-display font-bold text-[14px] text-[#1a2a4a] hover:text-[#b22234] transition-colors focus-visible:outline-[#b22234]"
              >
                See the evidence <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Controls — below the card, on the navy: prev · dots · next · pause/play */}
      <div className="flex items-center gap-2 mt-3 max-w-[860px] mx-auto">
        <button
          type="button"
          onClick={() => manualGo(index - 1)}
          aria-label="Previous slide"
          className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-white/55 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        <div className="flex items-center gap-1.5">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.headline}
              type="button"
              onClick={() => manualGo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              style={{ minWidth: 0, minHeight: 0 }}
              className="group flex items-center justify-center w-6 h-6 focus-visible:outline-white"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-white" : "w-1.5 bg-white/30 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => manualGo(index + 1)}
          aria-label="Next slide"
          className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-white/55 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Pause / Play — persistent control */}
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          aria-label={stopped ? "Resume automatic slide rotation" : "Pause automatic slide rotation"}
          aria-pressed={stopped}
          className="shrink-0 ml-1 flex items-center justify-center w-8 h-8 rounded-full text-white/55 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
        >
          {!stopped ? (
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <rect x="5" y="4" width="3.5" height="12" rx="1" />
              <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M6 4.5v11a1 1 0 001.5.87l9-5.5a1 1 0 000-1.74l-9-5.5A1 1 0 006 4.5z" />
            </svg>
          )}
        </button>
      </div>

      {zoom !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${SLIDES[zoom].headline} — chart`}
          onClick={() => setZoom(null)}
          className="fixed inset-0 z-[60] bg-[#0b1220]/95 flex flex-col"
          style={{ paddingTop: "env(safe-area-inset-top,0px)" }}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-white shrink-0">
            <span className="text-[13px] font-semibold text-white/80 line-clamp-2">
              {SLIDES[zoom].headline}
            </span>
            <button
              type="button"
              onClick={() => setZoom(null)}
              aria-label="Close enlarged chart"
              className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white focus-visible:outline-white"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          </div>
          <div
            className="flex-1 overflow-auto px-3 pb-3 flex items-start sm:items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SLIDES[zoom].img}
              alt={SLIDES[zoom].alt}
              className="block max-w-none w-[158vw] sm:w-auto sm:max-w-[94vw] sm:max-h-[84vh] h-auto rounded-lg bg-white"
            />
          </div>
          <p className="shrink-0 text-center text-[11px] text-white/55 pb-3 px-4">
            Pinch to zoom, or scroll to read · tap outside to close
          </p>
        </div>
      )}
    </div>
  );
}
