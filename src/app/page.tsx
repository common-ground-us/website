"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/HeroCarousel";
import PolicyCard from "@/components/PolicyCard";
import type { Policy } from "@/lib/types";
import { track } from "@/lib/track";

/** Horizontally-scrollable tab strip with prev/next arrow buttons */
function CategoryTabs({
  categories,
  allPolicies,
  categoryFilter,
  setCategoryFilter,
}: {
  categories: string[];
  allPolicies: Policy[];
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
    };
  }, [categories]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -240 : 240, behavior: "smooth" });
  };

  return (
    <div className="relative flex items-stretch">
      {/* Left arrow */}
      <button
        onClick={() => scroll("left")}
        aria-label="Scroll tabs left"
        className={`shrink-0 flex items-center justify-center w-9 bg-white border-r border-[#e2e8f0] text-[#5A6472] hover:text-[#1a2a4a] hover:bg-[#f5f6f8] transition-all ${
          canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Scrollable tab list */}
      <div
        ref={scrollRef}
        role="tablist"
        aria-label="Filter by category"
        className="flex overflow-x-auto scrollbar-hide -mb-px flex-1 min-w-0"
      >
        <button
          role="tab"
          aria-selected={categoryFilter === ""}
          onClick={() => setCategoryFilter("")}
          className={`shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b22234] ${
            categoryFilter === ""
              ? "border-[#1a2a4a] text-[#1a2a4a]"
              : "border-transparent text-[#5A6472] hover:text-[#1a2a4a] hover:border-[#e2e8f0]"
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const count = allPolicies.filter((p) => p.issueArea === cat).length;
          const isActive = categoryFilter === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              onClick={() => setCategoryFilter(isActive ? "" : cat)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b22234] ${
                isActive
                  ? "border-[#1a2a4a] text-[#1a2a4a]"
                  : "border-transparent text-[#5A6472] hover:text-[#1a2a4a] hover:border-[#e2e8f0]"
              }`}
            >
              {cat}
              <span
                className={`text-xs rounded-full px-1.5 py-0.5 tabular-nums leading-none ${
                  isActive ? "bg-[#1a2a4a] text-white" : "bg-[#f5f6f8] text-[#5A6472]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right arrow */}
      <button
        onClick={() => scroll("right")}
        aria-label="Scroll tabs right"
        className={`shrink-0 flex items-center justify-center w-9 bg-white border-l border-[#e2e8f0] text-[#5A6472] hover:text-[#1a2a4a] hover:bg-[#f5f6f8] transition-all ${
          canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}

type SortKey =
  | "support-desc"
  | "support-asc"
  | "name-asc"
  | "name-desc"
  | "date-desc"
  | "date-asc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "support-desc", label: "Support: High → Low" },
  { value: "support-asc",  label: "Support: Low → High" },
  { value: "name-asc",     label: "Name: A → Z" },
  { value: "name-desc",    label: "Name: Z → A" },
];

function applySorting(policies: Policy[], sort: SortKey): Policy[] {
  return [...policies].sort((a, b) => {
    switch (sort) {
      case "support-desc":
        return (b.natSupport ?? -1) - (a.natSupport ?? -1);
      case "support-asc":
        return (a.natSupport ?? 101) - (b.natSupport ?? 101);
      case "name-asc":
        return a.policyTitle.localeCompare(b.policyTitle);
      case "name-desc":
        return b.policyTitle.localeCompare(a.policyTitle);
      case "date-desc":
        return (b.surveys[0]?.date ?? "").localeCompare(a.surveys[0]?.date ?? "");
      case "date-asc":
        return (a.surveys[0]?.date ?? "").localeCompare(b.surveys[0]?.date ?? "");
      default:
        return 0;
    }
  });
}

function HomeSearch() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const initialSort = (searchParams.get("sort") as SortKey) || "support-desc";

  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [sortKey, setSortKey] = useState<SortKey>(initialSort);
  const [allPolicies, setAllPolicies] = useState<Policy[]>([]);
  const [results, setResults] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync filter state to URL so it persists on back navigation. Start from the
  // CURRENT query string and only touch the three filter keys, so attribution
  // params (utm_*, src, fbclid, …) that a tagged link lands with are preserved
  // rather than wiped — otherwise GA4 loses the source for every short link
  // (/fb, /x, /ig, …) and ad that lands on the home page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (query) params.set("q", query);
    else params.delete("q");
    if (categoryFilter) params.set("category", categoryFilter);
    else params.delete("category");
    if (sortKey && sortKey !== "support-desc") params.set("sort", sortKey);
    else params.delete("sort");
    const search = params.toString();
    const newUrl = search ? `/?${search}` : "/";
    window.history.replaceState(null, "", newUrl);
  }, [query, categoryFilter, sortKey]);

  // Load all policies on mount
  useEffect(() => {
    import("../../data/policies.json").then((mod) => {
      const policies = (mod.default as Policy[]).filter(
        (p) => p.natSupport !== null
      );
      setAllPolicies(policies);
      setLoading(false);
    });
  }, []);

  const categories = Array.from(
    new Set(allPolicies.map((p) => p.issueArea).filter(Boolean))
  ).sort();

  const runSearch = useCallback(
    async (q: string, cat: string, policies: Policy[]) => {
      let filtered = policies;

      if (cat) {
        filtered = filtered.filter((p) => p.issueArea === cat);
      }

      if (!q.trim()) {
        setResults(filtered);
        return;
      }

      const { searchPolicies } = await import("@/lib/search");
      const searchResults = await searchPolicies(q);
      const searchIds = new Set(searchResults.map((p) => p.id));
      setResults(filtered.filter((p) => searchIds.has(p.id)));
    },
    []
  );

  // Debounced search
  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      runSearch(query, categoryFilter, allPolicies);
      // Normalise the search term before it becomes a GA4 custom dimension:
      // lowercase + trim + cap length, so free-text queries don't blow past
      // GA's cardinality limits (per Analytics, Dec 2026).
      const q = query.trim().toLowerCase().slice(0, 100);
      if (q) track("lookup_search", { q });
    }, 250);
    return () => clearTimeout(timer);
  }, [query, categoryFilter, allPolicies, loading, runSearch]);

  const sortedResults = applySorting(results, sortKey);

  return (
    <>
      {/* Search header — moved below the Platform band; light panel */}
      <section id="lookup" className="scroll-mt-4 bg-white border-t border-[#e2e8f0] pt-7 pb-5 sm:pt-9 sm:pb-6">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-[#1a2a4a] text-[22px] sm:text-[26px] leading-tight">
              Policy Search
            </h2>
            <p className="mt-1 mb-3 text-[14px] sm:text-[15px] text-[#5a6472]">
              Arrived from a search? Find a specific policy.
            </p>
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5A6472]"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try &quot;tax&quot;, &quot;medicare&quot;, &quot;energy&quot;…"
                aria-label="Search policies"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white border border-[#cfd6e0] text-[#1a2a4a] placeholder-[#5A6472] text-base focus:outline-none focus:ring-2 focus:ring-[#b22234]"
              />
            </div>
          </div>
        </section>

        {/* Category tabs */}
        {!loading && (
          <div className="bg-white border-b border-[#e2e8f0] sticky top-0 z-10 shadow-sm">
            <div className="max-w-[1200px] mx-auto">
              <CategoryTabs
                categories={categories}
                allPolicies={allPolicies}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
              />
            </div>
          </div>
        )}

        {/* Results */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
          {loading ? (
            <p className="text-[#5A6472]">Loading policies…</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <p className="text-sm text-[#5A6472]" aria-live="polite">
                  {results.length === 0
                    ? "No policies found."
                    : `${results.length} polic${results.length === 1 ? "y" : "ies"} found`}
                  {(query || categoryFilter) && (
                    <button
                      onClick={() => {
                        setQuery("");
                        setCategoryFilter("");
                      }}
                      className="ml-3 text-[#b22234] underline hover:no-underline"
                    >
                      Clear filters
                    </button>
                  )}
                </p>
                {results.length > 1 && (
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="sort-select"
                      className="text-sm text-[#5A6472] whitespace-nowrap"
                    >
                      Sort by
                    </label>
                    <select
                      id="sort-select"
                      value={sortKey}
                      onChange={(e) => setSortKey(e.target.value as SortKey)}
                      className="text-sm border border-[#e2e8f0] rounded-md px-2.5 py-1.5 text-[#1a2a4a] bg-white focus:outline-none focus:ring-2 focus:ring-[#b22234] cursor-pointer"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {results.length === 0 ? (
                <div className="py-16 text-center text-[#5A6472]">
                  <p className="text-lg font-medium mb-2">No results found</p>
                  <p className="text-sm">Try a different search term or category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {sortedResults.map((policy) => (
                    <PolicyCard key={policy.id} policy={policy} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        {/* Closing band — below the lookup */}
        <section className="border-t border-[#e2e8f0] bg-[#f5f6f8]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col items-start gap-5">
            <p className="text-[#4a5568] leading-relaxed">
              Policy Search is one way in. Coming in 2027:
              Congress&apos;s Report Card, measuring how Congress responds to
              the Platform.{" "}
              <Link
                href="/roadmap/"
                className="text-[#0f766e] underline hover:no-underline"
              >
                See the full Roadmap →
              </Link>
            </p>
            <Link
              href="/get-involved/"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#1a2a4a] text-white font-semibold rounded-lg hover:bg-[#2a3f6e] transition-colors"
            >
              Stand Up for Democracy
            </Link>
          </div>
        </section>
    </>
  );
}

/**
 * Home hero (v3): navy "statement" hero. The slide module (HeroCarousel) renders
 * a white card on the navy with the dots below it; under it sit the two buttons —
 * the essay (soft gold, label set by visitor set) and the gallery (outlined).
 * The page's single H1 lives in <PlatformBand> below.
 */
function HomeHero() {
  // Visitor set: new → essay; returning → sign; signer → share.
  const [visitorSet, setVisitorSet] = useState<"A" | "B" | "C">("A");
  useEffect(() => {
    try {
      const signed = localStorage.getItem("cg_signed") === "1";
      const visited = localStorage.getItem("cg_visited") === "1";
      setVisitorSet(signed ? "C" : visited ? "B" : "A");
      localStorage.setItem("cg_visited", "1");
    } catch {}
  }, []);

  // New (A) and returning-unsigned (B) visitors both get the essay button, so a
  // returner who hasn't finished the essay finds it where they left it. Only a
  // signed visitor (C) sees the share-forward button. Slides + nav still vary by set.
  const essay =
    visitorSet === "C"
      ? { href: "/get-involved/", label: "Bring someone with you →" }
      : { href: "/why-common-ground-exists/", label: "Why Common Ground exists →" };

  return (
    <section className="bg-[#1a2a4a] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-6 sm:pt-4 sm:pb-6">
        <HeroCarousel set={visitorSet} />
        <div className="mt-4 flex flex-col sm:flex-row gap-3 max-w-[860px] mx-auto">
          <Link
            href={essay.href}
            onClick={() => track("home_cta", { cta: "essay", set: visitorSet })}
            className="inline-flex items-center justify-center font-display font-bold text-[16px] px-6 py-3.5 rounded-lg bg-gold text-[#1f2328] hover:bg-[#d8ad49] transition-colors focus-visible:outline-white"
          >
            {essay.label}
          </Link>
          <Link
            href="/platform/gallery/"
            onClick={() => track("home_cta", { cta: "gallery", set: visitorSet })}
            className="inline-flex items-center justify-center font-display font-bold text-[16px] px-6 py-3.5 rounded-lg border-[1.5px] border-white text-white hover:bg-white hover:text-[#1a2a4a] transition-colors focus-visible:outline-white"
          >
            How is our government doing? →
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The nine-plank Platform band — the home page's centerpiece. Carries the page's
 *  single H1. Per the SlidesTiles v2 note: desktop shows name + tagline + policy;
 *  mobile shows name + tagline only. Taglines match the Platform page verbatim;
 *  figures are the PPC Feb-2026 national-survey splits. */
const PLANKS: {
  name: string;
  tagline: string;
  policy: string;
  sub?: string;
  slug: string;
}[] = [
  { name: "Government Performance", tagline: "Is government serving the people — or itself?", policy: "Ban stock trading by members of Congress: 76% (78 R · 75 D)", slug: "government-performance" },
  { name: "Money in Politics", tagline: "Political power should track votes, not wallets.", policy: "Amend the Constitution to overturn Citizens United: 82% (82 R · 85 D)", slug: "money-in-politics" },
  { name: "Healthcare", tagline: "We pay the most and get the least.", policy: "Let Medicare negotiate drug prices: 85% (77 R · 92 D)", slug: "healthcare" },
  { name: "Immigration & Border", tagline: "A system that works — secure and orderly, for everyone.", policy: "Hire more immigration judges to clear the backlog: 76% (73 R · 83 D)", sub: "The average pending case has waited 940 days.", slug: "immigration-and-border" },
  { name: "An Honest System", tagline: "An honest system — the rules are what they claim to be, and apply to everyone.", policy: "Close the carried-interest loophole: 73% (70 R · 78 D)", slug: "an-honest-system" },
  { name: "Opportunity & Self-Reliance", tagline: "A hand up: invest in people so they can stand on their own.", policy: "Cap childcare costs at 7% of family income: 83% (77 R · 89 D)", slug: "opportunity-and-self-reliance" },
  { name: "Gun Safety", tagline: "Keep guns from dangerous people — the agreement the debate hides.", policy: "Bar guns for people under a domestic-violence restraining order: 81% (75 R · 89 D)", slug: "gun-safety" },
  { name: "Secure & Fair Elections", tagline: "Easy to vote, hard to cheat — elections everyone can trust.", policy: "Require photo ID to vote: 83% (95 R · 71 D)", slug: "secure-and-fair-elections" },
  { name: "Environment & Energy", tagline: "Clean air, protected land, disaster resilience, energy security — goals both parties share, even where causes and cures divide us.", policy: "Tax credits for energy efficiency in homes and buildings: 84% (79 R · 91 D)", slug: "environment-and-energy" },
];

function PlatformBand() {
  return (
    <section className="bg-[#f5f6f8] border-t border-[#e2e8f0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-9 sm:py-11">
        <p className="text-[12px] uppercase tracking-[1.4px] font-bold text-[#1a2a4a]/70 mb-1.5">
          What Americans want from their government
        </p>
        <h1 className="font-display font-extrabold text-[#1a2a4a] leading-tight text-[clamp(20px,3vw,26px)]">
          The Common Ground Platform, Edition 1
        </h1>
        <p className="text-[#5a6472] text-[14px] mt-1 mb-5">
          Nine planks. Choose one to see its policies.
        </p>

        <ul className="list-none m-0 p-0 flex gap-3 overflow-x-auto snap-x pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-3.5 sm:overflow-visible">
          {PLANKS.map((p) => (
            <li key={p.slug} className="shrink-0 w-[82%] snap-start sm:w-auto">
              <Link
                href={`/platform/#plank-${p.slug}`}
                onClick={() => track("home_plank", { plank: p.slug })}
                className="flex h-full flex-col gap-1 bg-white border border-[#e2e8f0] border-l-4 border-l-[#e6bc5c] rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:outline-[#b22234]"
              >
                <span className="font-display font-extrabold text-[16px] text-[#1a2a4a] flex items-baseline justify-between gap-2">
                  <span>{p.name}</span>
                  <span aria-hidden="true" className="text-[#96701f]">→</span>
                </span>
                <span className="text-[13px] text-[#4a5568] leading-snug">{p.tagline}</span>
                {/* Desktop only: the policy line (mobile shows name + tagline only) */}
                <span className="hidden sm:block text-[12.5px] text-[#1a2a4a] leading-snug mt-1.5 font-medium">
                  {p.policy}
                  {p.sub && (
                    <span className="block text-[11.5px] text-[#5A6472] font-normal italic mt-0.5">
                      {p.sub}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="hidden sm:block text-[11.5px] text-[#5A6472] mt-3">
          Policy support: Program for Public Consultation (2026) and others; sources on each plank.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href="/platform/"
            onClick={() => track("home_see_platform")}
            className="inline-flex items-center gap-2 font-display font-bold text-[15.5px] text-[#1a2a4a] border-[1.5px] border-[#1a2a4a] rounded-lg px-6 py-3 hover:bg-[#1a2a4a] hover:text-white transition-colors focus-visible:outline-[#b22234]"
          >
            See the whole Platform →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <HomeHero />
        <PlatformBand />
        <Suspense
          fallback={
            <div className="bg-[#1a2a4a] text-white">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 text-[#c7cfdc]">
                Loading…
              </div>
            </div>
          }
        >
          <HomeSearch />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
