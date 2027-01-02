import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PledgeEmbed from "@/components/PledgeEmbed";
import "./declaration.css";

/* Footnote superscript → the numbered notes at the foot of the page. */
function Fn({ n }: { n: number }) {
  return (
    <sup className="text-[0.66em] font-semibold leading-none align-super">
      <a
        id={`ref-${n}`}
        href={`#note-${n}`}
        className="text-[#0f766e] no-underline hover:underline px-px"
      >
        {n}
      </a>
    </sup>
  );
}

export const metadata = {
  title: { absolute: "The Declaration: A Citizens' Agenda | Common Ground" },
  description:
    "Sign the Common Ground Declaration — a public statement that when supermajorities across both parties agree on policies that respect constitutional rights, government should act on them.",
  alternates: { canonical: "/get-involved/" },
  openGraph: {
    type: "website",
    title: "The Declaration: A Citizens' Agenda — Common-Ground.US",
    description:
      "Stand up and be counted, by name and state, on what Americans across both parties already agree on. About a minute.",
    images: [{ url: "/og-image.png", width: 1200, height: 627 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function GetInvolvedPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-12 sm:py-16 cg-decl-page">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#1a2a4a] mb-1">
            Stand up and be counted
          </h1>
          <p className="font-display font-semibold text-lg sm:text-xl text-[#5A6472] mb-5">
            The Declaration: A Citizens&rsquo; Agenda
          </p>

          <p className="text-lg leading-relaxed text-[#384253] mb-2">
            Americans agree on far more than we&rsquo;re told. This page says what
            we&rsquo;ve found, what we&rsquo;re aiming for, and what we&rsquo;ll do
            about it, together.
          </p>

          {/* ── First Principles pyramid (highlight + callout; links to the essay) ── */}
          <figure className="cg-decl-fig cg-decl">
            <div className="tier">
              <p className="lab">Our goal</p>
              <div className="row row1">
                <div className="blk blk-top">
                  <span className="h">Alignment</span>
                  <span className="sub">A government aligned with the will of the people.</span>
                </div>
              </div>
            </div>
            <div className="tier tier--mission">
              <p className="lab">Our mission</p>
              <div className="row row2">
                <div className="blk blk-mid">
                  <span className="h">The Platform</span>
                  <span className="sub">Our best understanding of the will of the people.</span>
                </div>
                <div className="blk blk-mid blk-hl">
                  <span className="callout">Your signature is here</span>
                  <span className="h">Acting in concert</span>
                  <span className="sub">Organizing around our shared priorities, counted and public.</span>
                </div>
              </div>
            </div>
            <div className="tier">
              <p className="lab">What we find</p>
              <div className="row row3">
                <div className="blk"><span className="h">Common ground exists</span><span className="sub">88 policies, two-thirds of both parties</span></div>
                <div className="blk"><span className="h">It isn&rsquo;t delivered</span><span className="sub">Citizens&rsquo; influence: near zero</span></div>
                <div className="blk"><span className="h">Competing agendas</span><span className="sub">24 lobbyists for every member of Congress</span></div>
              </div>
            </div>
            <figcaption className="cg-decl-cap">
              <b>The First Principles of Common Ground.</b>{" "}
              <a href="/why-common-ground-exists/#first-principles">Read why &rarr;</a>
            </figcaption>
          </figure>

          <div className="prose prose-lg max-w-none text-[#4a5568] space-y-5 mt-8">
            <h2 className="text-2xl font-display font-bold text-[#1a2a4a] !mb-2">We find</h2>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong className="text-[#1a2a4a]">Common ground is real.</strong>{" "}
                More than two-thirds of both Republicans and Democrats support 88
                federal policies.<Fn n={1} /> And we misjudge each other: each side badly
                underestimates how much the other shares its concerns.<Fn n={2} />
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Government falls short.</strong>{" "}
                Where what most of us want runs into what organized and moneyed
                interests want, the average citizen&rsquo;s independent influence on
                federal policy is near zero.<Fn n={3} /> Many popular measures never even
                come to a vote. And it delivers less than peer democracies do: we pay about
                twice as much per person for health care, and live 3.7 fewer years.<Fn n={4} />{" "}
                <a href="/platform/gallery/" className="text-[#0f766e] underline hover:no-underline">
                  How&rsquo;s our government doing? &rarr;
                </a>
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Every center of power has its own agenda.</strong>{" "}
                There are about 24 lobbyists for every member of Congress.<Fn n={5} /> Not one of
                them works for the common will. The public is the one interest that
                isn&rsquo;t organized, until we organize it.
              </li>
            </ul>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a] !mb-2">Our goal</h2>
            <p>
              A government aligned with the will of the people. When Americans in both
              parties agree on a policy that respects everyone&rsquo;s constitutional
              rights, our government owes us action on it, or an explanation. Sometimes
              there is a good reason to take a different path; if so, an honest
              explanation can gain popular support.
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a] !mb-2">So we will</h2>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong className="text-[#1a2a4a]">See what we agree on,</strong> and
                check the evidence for ourselves, as sensible skeptics.{" "}
                <a href="/platform/" className="text-[#0f766e] underline hover:no-underline">
                  The Platform &rarr;
                </a>
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Stand up and be counted,</strong> by
                name and state, in view of one another.
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Share it</strong> with a few people
                who care about American democracy.
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Hold our government accountable:</strong>{" "}
                ask our Representative and Senators to act on what we agree on, or
                explain why not, and keep track of the answers.{" "}
                <a href="/roadmap/" className="text-[#0f766e] underline hover:no-underline">
                  Congress&rsquo;s Report Card, coming in 2027 &rarr;
                </a>
              </li>
            </ol>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a] !mb-2">To each other</h2>
            <p>
              The founders pledged to each other their lives, their fortunes and their
              sacred honor. We pledge something smaller, and still real: to stand where
              others can see us, on what we share, as citizens. Where we differ,
              we&rsquo;ll disagree as fellow citizens, not as enemies.
            </p>
          </div>

          {/* ── The Declaration form (inline Tally embed → redirects to /thank-you) ── */}
          <section id="sign" className="border border-[#e2e8f0] rounded-xl bg-white p-6 sm:p-8 mt-8 scroll-mt-24">
            <h2 className="text-2xl font-display font-bold text-[#1a2a4a] mb-2">
              Sign the Declaration
            </h2>
            <p className="text-[#4a5568] leading-relaxed mb-4">
              You&rsquo;re probably already part of this majority. Stand with the
              Americans who already share this common ground.
            </p>

            <blockquote className="border-l-4 border-[#0D9488] bg-[#F0FDFA] rounded-r-lg px-5 py-4 mb-6 text-[#384253] leading-relaxed">
              <strong className="text-[#1a2a4a]">I support the Common Ground principle:</strong>{" "}
              that when supermajorities across party lines agree on policies that
              respect individual constitutional rights, government should act on those
              policies. &hellip;
              <span className="block mt-2 text-sm text-[#5A6472]">
                The full Declaration is on the form below, unchanged.
              </span>
            </blockquote>

            <PledgeEmbed />

            <p className="font-display font-semibold text-[#1a2a4a] text-lg mt-5">
              It takes about a minute, and you can take your name off the list at any time.
            </p>
            <p className="text-[#4a5568] leading-relaxed mt-3">
              Your first and last name and state join the public Declaration List. Your
              email and ZIP stay private. Starting in 2027, we&rsquo;ll send you an
              occasional short note that you can pass on to your Representative and
              Senators. No money, no party, nothing to join beyond the act itself.{" "}
              <a href="/privacy/" className="text-[#0f766e] underline hover:no-underline">
                Privacy
              </a>
              {" · "}
              <a
                href="mailto:service@common-ground.us?subject=remove%20me"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Remove my name
              </a>
            </p>
          </section>

          <p className="text-sm text-[#5A6472] italic mt-8">
            This Declaration complements, and never replaces, advocacy for causes that
            don&rsquo;t yet have such agreement.
          </p>
          <ol className="text-xs text-[#5A6472] leading-relaxed mt-4 list-decimal pl-5 space-y-1">
            <li id="note-1" className="scroll-mt-24">
              Program for Public Consultation, University of Maryland, The National Common
              Ground, 2026.{" "}
              <a href="#ref-1" className="text-[#0f766e] no-underline hover:underline" aria-label="Back to reference 1">&#8617;</a>
            </li>
            <li id="note-2" className="scroll-mt-24">
              More in Common, The Perception Gap, 2019.{" "}
              <a href="#ref-2" className="text-[#0f766e] no-underline hover:underline" aria-label="Back to reference 2">&#8617;</a>
            </li>
            <li id="note-3" className="scroll-mt-24">
              Gilens &amp; Page, Perspectives on Politics, 2014.{" "}
              <a href="#ref-3" className="text-[#0f766e] no-underline hover:underline" aria-label="Back to reference 3">&#8617;</a>
            </li>
            <li id="note-4" className="scroll-mt-24">
              Peterson-KFF Health System Tracker, 2024.{" "}
              <a href="#ref-4" className="text-[#0f766e] no-underline hover:underline" aria-label="Back to reference 4">&#8617;</a>
            </li>
            <li id="note-5" className="scroll-mt-24">
              OpenSecrets, Lobbying Disclosure Act filings, 2025.{" "}
              <a href="#ref-5" className="text-[#0f766e] no-underline hover:underline" aria-label="Back to reference 5">&#8617;</a>
            </li>
          </ol>
        </div>
      </main>
      <Footer />
    </div>
  );
}
