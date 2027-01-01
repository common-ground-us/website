"use client";

import { useEffect, useState } from "react";

/**
 * Signer count on the thank-you page (package item 8) — BUILT, but gated.
 *
 * Keith's rule (Jan 1, 2027): don't show any count until it's meaningful.
 *  - The national count appears only once it passes NATIONAL_MIN (1,000).
 *  - A signer's state is named only once that state has at least STATE_MIN (25)
 *    signers; below that it's national-only. No small-state figures, ever.
 * Same reasoning as the hidden Declaration List: a number that's too small
 * undersells the movement and risks exposing how few have signed in a place.
 *
 * These thresholds are the flag: with today's counts the component renders
 * nothing, and it switches on by itself when the deployed counts file (built by
 * Analytics' build-signer-master.mjs) crosses them. Counts only — no names.
 */
const NATIONAL_MIN = 1000;
const STATE_MIN = 25;

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "the District of Columbia",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
  WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

export default function SignerCount() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/signers-public.json", { cache: "no-store" });
        if (!res.ok) return;
        const data: { national?: number; states?: Record<string, number> } =
          await res.json();
        const national = data.national;
        if (typeof national !== "number" || national < NATIONAL_MIN) return;

        const nat = national.toLocaleString();
        const code = (new URLSearchParams(window.location.search).get("state") || "")
          .trim()
          .toUpperCase();
        const stateCount = code && data.states ? data.states[code] : undefined;
        const stateName = STATE_NAMES[code];

        if (typeof stateCount === "number" && stateCount >= STATE_MIN && stateName) {
          setText(
            `You've been counted — one of ${nat} people who have signed across the country, including ${stateCount.toLocaleString()} in ${stateName}.`,
          );
        } else {
          setText(
            `You've been counted — one of ${nat} people who have signed across the country.`,
          );
        }
      } catch {
        /* file not deployed yet / offline / below threshold — show nothing */
      }
    })();
  }, []);

  if (!text) return null;
  return <p className="quiet quiet-static">{text}</p>;
}
