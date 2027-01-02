"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { track } from "@/lib/track";

type Chart = {
  png: string;
  plank: string;
  chip: string;
  title: string;
  caption: string;
  slug: string;
};

// The nine "problem, measured" lead charts — one per plank. Captions are the
// approved gallery copy (teal US highlight, sourced).
const CHARTS: Chart[] = [
  { png: "gov-alignment", plank: "Government Performance", chip: "Gov Performance", title: "Whose preferences become policy?", caption: "Across 1,779 policy questions, average citizens had little independent influence on federal law.", slug: "government-performance" },
  { png: "election-cost-per-voter", plank: "Money in Politics", chip: "Money in Politics", title: "The cost of our elections", caption: "US elections cost about $60 per eligible voter; Britain, France and Canada each spent less than $4.", slug: "money-in-politics" },
  { png: "value-gap", plank: "Healthcare", chip: "Healthcare", title: "The health value gap", caption: "We pay nearly twice as much per person as peers and live 3.7 years less. Not all of the life-expectancy gap comes from health care; all of the spending gap does.", slug: "healthcare" },
  { png: "immigration-backlog", plank: "Immigration & Border", chip: "Immigration", title: "The immigration court backlog", caption: "Just under 3 million cases are pending, the average waiting roughly 940 days.", slug: "immigration-and-border" },
  { png: "topshare-1", plank: "An Honest System", chip: "Honest System", title: "Income concentration", caption: "The top 1% receive 20.7% of US income — the highest share among wealthy democracies. That's a design choice we are making.", slug: "an-honest-system" },
  { png: "floor-vs-gdp", plank: "Opportunity & Self-Reliance", chip: "Opportunity", title: "How high is the floor?", caption: "The US is richer than all but two peers, but its poorest tenth are no better off than Britain's.", slug: "opportunity-and-self-reliance" },
  { png: "mass-shootings", plank: "Gun Safety", chip: "Gun Safety", title: "Public mass shootings", caption: "The US has a third of the developed world's people and three-quarters of its public mass shootings.", slug: "gun-safety" },
  { png: "who-draws-districts", plank: "Secure & Fair Elections", chip: "Elections", title: "Who decides redistricting?", caption: "Of 42 democracies that elect legislators by district, the US is one of only two (with Micronesia) that let the states draw the lines.", slug: "secure-and-fair-elections" },
  { png: "energy-intensity", plank: "Environment & Energy", chip: "Environment", title: "Energy per dollar of output", caption: "The US uses about 70% more energy per dollar of output than Germany, and twice as much as the UK.", slug: "environment-and-energy" },
];

const STAND_UP = "/get-involved/";

export default function GalleryClient() {
  const [filter, setFilter] = useState<string>("*");
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const openChart = (i: number) => {
    setOpen(i);
    track("gallery_chart_open", { plank: CHARTS[i].slug });
  };

  const chips = ["*", ...CHARTS.map((c) => c.plank)];

  return (
    <>
      {/* Header band */}
      <section className="bg-[#1a2a4a] text-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-7 pb-7">
          <p className="text-[11px] uppercase tracking-[1.6px] font-bold text-[#e7c877] mb-2">
            The problem, measured
          </p>
          <h1 className="font-display font-extrabold leading-tight text-[clamp(24px,5vw,34px)] text-white">
            How is our government doing?
          </h1>
          <p className="text-[#c7cfdc] text-[15px] mt-2 max-w-[640px]">
            Nine charts, one per plank — each measuring how the United States is
            performing, with its source. Expand any chart, or jump to the plank
            that addresses it.
          </p>
        </div>
      </section>

      {/* Filter chips */}
      <div className="bg-[#f5f6f8] border-b border-[#e2e8f0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`text-[12.5px] font-semibold rounded-full px-3 py-1.5 border transition-colors ${
                  active
                    ? "bg-[#1a2a4a] text-white border-[#1a2a4a]"
                    : "bg-white text-[#1a2a4a] border-[#e2e8f0] hover:border-[#1a2a4a]"
                }`}
              >
                {c === "*" ? "All 9 planks" : CHARTS.find((x) => x.plank === c)?.chip ?? c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <section className="bg-[#f5f6f8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {CHARTS.map((c, i) =>
              filter === "*" || filter === c.plank ? (
                <li
                  key={c.slug}
                  className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden flex flex-col shadow-sm"
                >
                  <div className="flex items-center gap-2.5 px-4 pt-3.5 pb-3 border-b border-[#e2e8f0]">
                    <span className="w-3 h-3 rounded-full bg-[#8a92a0] shrink-0" aria-hidden="true" />
                    <span className="font-display font-extrabold text-[18px] text-[#1a2a4a]">
                      {c.plank}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openChart(i)}
                    aria-label={`Expand chart: ${c.title}`}
                    className="block text-left p-2.5 hover:bg-[#fafbfc] focus-visible:outline-[#b22234]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/charts/${c.png}.png`}
                      alt={`${c.title} — chart for ${c.plank}`}
                      loading="lazy"
                      className="block w-full h-auto rounded"
                    />
                  </button>
                  <div className="px-4 pb-4 pt-1 flex flex-col gap-1.5 flex-1">
                    <div className="font-bold text-[14.5px] text-[#1a2a4a] leading-snug">
                      {c.title}
                    </div>
                    <p className="text-[12.5px] text-[#5a6472] leading-snug m-0">
                      {c.caption}
                    </p>
                    <div className="mt-auto pt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openChart(i)}
                        className="text-[12.5px] font-bold text-[#0f766e] hover:underline"
                      >
                        ▸ Expand chart
                      </button>
                      <Link
                        href={`/platform/#plank-${c.slug}`}
                        onClick={() => track("gallery_see_plank", { plank: c.slug })}
                        className="ml-auto text-[12.5px] font-semibold text-[#5a6472] hover:text-[#1a2a4a] no-underline"
                      >
                        See the plank →
                      </Link>
                    </div>
                  </div>
                </li>
              ) : null
            )}
          </ul>
        </div>
      </section>

      {/* Closing Stand Up band */}
      <section className="bg-[#1a2a4a] text-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 text-center flex flex-col items-center gap-4">
          <p className="font-display font-extrabold text-[clamp(18px,3.5vw,22px)] m-0">
            If these are worth fixing, say so.
          </p>
          <Link
            href={STAND_UP}
            onClick={() => track("stand_up", { origin: "gallery_footer" })}
            className="inline-block bg-[#b22234] text-white font-display font-bold text-[15px] rounded-lg px-6 py-3 hover:bg-[#9a1d2d] transition-colors no-underline"
          >
            Stand up and be counted →
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={CHARTS[open].plank}
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[rgba(12,14,20,0.72)]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-[1000px] w-[96vw] max-h-[92vh] overflow-auto p-3.5"
          >
            <div className="flex items-center gap-3 mb-2.5">
              <span className="font-display font-extrabold text-[15px] text-[#1a2a4a]">
                {CHARTS[open].plank}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="ml-auto w-8 h-8 rounded-full border border-[#e2e8f0] text-[#5a6472] hover:bg-[#f5f6f8]"
              >
                ✕
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/charts/${CHARTS[open].png}.png`}
              alt={`${CHARTS[open].title} — chart for ${CHARTS[open].plank}`}
              className="block w-full h-auto rounded-md"
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <p className="text-[13px] text-[#5a6472] m-0 flex-1 min-w-0">
                {CHARTS[open].caption}
              </p>
              <Link
                href={`/platform/#plank-${CHARTS[open].slug}`}
                onClick={() => track("gallery_see_plank", { plank: CHARTS[open].slug })}
                className="text-[13px] font-semibold text-[#0f766e] hover:underline whitespace-nowrap"
              >
                See the plank →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
