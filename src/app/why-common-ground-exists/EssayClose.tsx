"use client";

import { useEffect, useRef } from "react";

/**
 * The essay's animated strike-through close (Visual's CG_Strikethrough_Web_v2).
 *
 * Three things that must survive, per Visual's handover:
 *  1. The no-JavaScript state is already correct — the base CSS carries a real
 *     line-through and the call to action is visible. `.cg-close--anim` is added
 *     only after the script confirms it can run.
 *  2. The prefers-reduced-motion block (in essay.css) is not optional.
 *  3. The resize handler redraws the strokes when line breaks change.
 * The script draws one hand-drawn stroke per rendered line of each struck
 * phrase; nothing here is load-bearing for meaning, only for the gesture.
 */
export default function EssayClose() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const wobble = (w: number, h: number): string => {
      const y = h * 0.6;
      const n = Math.max(3, Math.round(w / 90));
      let d = "M 1 " + (y + 1.2).toFixed(1);
      for (let i = 1; i <= n; i++) {
        const x = 1 + ((w - 2) * i) / n;
        const cy = y + Math.sin(i * 1.9) * 1.6 - i * 0.3;
        d +=
          " Q " +
          (x - (w - 2) / n / 2).toFixed(1) +
          " " +
          (cy - 1.7).toFixed(1) +
          " " +
          x.toFixed(1) +
          " " +
          cy.toFixed(1);
      }
      return d;
    };

    const draw = () => {
      root.querySelectorAll(".cg-strike__ink").forEach((n) => n.remove());
      root.querySelectorAll<HTMLElement>(".cg-strike").forEach((el) => {
        const host = el.closest("p");
        if (!host) return;
        const hb = host.getBoundingClientRect();
        Array.prototype.forEach.call(el.getClientRects(), (r: DOMRect) => {
          if (r.width < 4) return;
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("class", "cg-strike__ink");
          svg.setAttribute("aria-hidden", "true");
          svg.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
          svg.setAttribute("width", String(r.width));
          svg.setAttribute("height", String(r.height));
          svg.style.left = r.left - hb.left + "px";
          svg.style.top = r.top - hb.top + "px";
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", wobble(r.width, r.height));
          svg.appendChild(path);
          host.appendChild(svg);
          path.style.setProperty("--len", String(path.getTotalLength()));
        });
        el.classList.add("is-drawn");
      });
    };

    draw();
    root.classList.add("cg-close--anim");

    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        root.classList.remove("is-in");
        draw();
        requestAnimationFrame(() => root.classList.add("is-in"));
      }, 150);
    };
    window.addEventListener("resize", onResize);

    // Add `is-in` only after a painted frame in the start state, so the
    // transition actually runs even when the section is already in view at
    // mount (e.g. a reload scrolled to the bottom). Double rAF guarantees the
    // browser paints `cg-close--anim`'s opacity:0 / dashoffset state first.
    const play = () =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => root.classList.add("is-in")),
      );

    // threshold:0 fires as soon as any part is visible, which works no matter
    // how tall the section is (0.45 never triggered on sections taller than
    // ~2x the viewport) and fires even when the close is already on screen at
    // load (a reload scrolled to the bottom). Plays once, then stops listening
    // — no reset path, so a transient "not intersecting" tick during load
    // settling can't interrupt the animation mid-play.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            io.unobserve(root);
            play();
          }
        });
      },
      { threshold: 0 },
    );
    io.observe(root);

    return () => {
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  return (
    <section className="cg-close" aria-label="Closing" ref={ref}>
      <p data-seq="1">
        We&rsquo;ve been told{" "}
        <span className="cg-strike">we&rsquo;re too divided for democracy to work.</span>{" "}
        <span className="cg-answer">We share far more common ground than that.</span>
      </p>
      <p data-seq="2">
        And some of us have come to feel{" "}
        <span className="cg-strike">that&rsquo;s just the way it is.</span>{" "}
        <span className="cg-answer">Not if enough of us stand on what we already share.</span>
      </p>
      <p className="cg-close__lead">
        Stand with the Americans who already share this common ground.
      </p>
      <div className="cg-close__cta">
        <a className="cg-btn" href="/get-involved/">
          Stand up and be counted
          <svg width="19" height="14" viewBox="0 0 16 12" fill="none" aria-hidden="true">
            <path
              d="M9.8 1l4.5 5-4.5 5M13.6 6H1"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <a className="cg-quiet" href="/platform/">
          See the Common Ground Platform &rarr;
        </a>
      </div>
    </section>
  );
}
