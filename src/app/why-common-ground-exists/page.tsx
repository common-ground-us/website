import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EssayClose from "./EssayClose";
import "./essay.css";

const OG_DESC =
  "Americans agree on far more than we're told — 88 federal policies have more than two-thirds support from both parties. Why government doesn't act on it, and what Common Ground does about it.";

export const metadata: Metadata = {
  title: { absolute: "Why Common Ground exists | Common Ground" },
  description: OG_DESC,
  alternates: { canonical: "/why-common-ground-exists/" },
  openGraph: {
    type: "article",
    title: "Why Common Ground exists",
    description: OG_DESC,
    url: "/why-common-ground-exists/",
    images: [{ url: "/og-image.png", width: 1200, height: 627 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Common Ground exists",
    description: OG_DESC,
    images: ["/og-image.png"],
  },
};

/* Footnote superscript → the Notes list at the end. */
function Fn({ n }: { n: number }) {
  return (
    <sup className="fn">
      <a id={`ref-${n}`} href={`#note-${n}`}>
        {n}
      </a>
    </sup>
  );
}

const ARROW = (
  <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true">
    <path
      d="M9.2 1l4.3 4.5-4.3 4.5M13 5.5H1"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function WhyCommonGroundExistsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1 cg-essay">
        <article className="wrap">
          <h1>Why Common Ground exists</h1>

          <div className="tldr">
            <b>In brief:</b> Americans agree on far more than we&rsquo;re told: 88 federal
            policies have the support of more than two-thirds of both Republicans and
            Democrats. Yet government rarely acts on that agreement when it runs into
            organized and moneyed interests. Common Ground makes the will of the people
            concrete, and helps citizens stand on it together.{" "}
            <span className="readtime">About 7 minutes to read.</span>
          </div>

          <p>
            A lot of us feel the same frustration: our government doesn&rsquo;t reflect what
            most Americans actually want. Whichever party is up and whichever is down, the
            things most of us agree on still don&rsquo;t get done, or take forever: banning
            stock trading by members of Congress, sensible immigration reform, or allowing
            Medicare to negotiate a handful of drug prices, which took Congress nearly twenty
            years to approve.<Fn n={1} /> Who is being served here?
          </p>
          <p>
            I discovered that this frustration has a lot of evidence behind it, researched
            and published by professors at Princeton and Northwestern. Common Ground was
            built to do something about it.
          </p>
          <p>
            I&rsquo;m Keith Lietzke. I&rsquo;ve followed this country&rsquo;s politics all my
            life and voted in every national election, but I&rsquo;ve never wanted to join a
            side. A few years ago I started turning away from politics, because we feel so
            polarized. But walking away didn&rsquo;t feel right. So I started asking a simple
            question: how much do Americans actually agree on, and why doesn&rsquo;t it
            count? Common Ground is what I found, and what I&rsquo;ve built because of it.{" "}
            <a className="essay-link" href="/about/founder/">
              Founder&rsquo;s Message &rarr;
            </a>
          </p>

          <h2>What we found</h2>
          <p>We agree on far more than we&rsquo;re told. And government still isn&rsquo;t acting on it.</p>

          <h3>1. Common ground is real</h3>
          <p>
            The University of Maryland&rsquo;s Program for Public Consultation found 88
            federal policies that more than two-thirds of Republicans <em>and</em> more than
            two-thirds of Democrats support.<Fn n={2} /> Not vague values: specific policies.
            Banning members of Congress from trading stocks: 78% of Republicans, 75% of
            Democrats.<Fn n={3} /> Letting Medicare negotiate drug prices: 77% and 92%.
            <Fn n={4} /> Requiring photo ID to vote: 95% and 71%.<Fn n={5} />
          </p>
          <p>
            We don&rsquo;t see it, partly because we misjudge each other. Democrats think
            fewer than half of Republicans want more done to keep guns away from dangerous
            people; nearly two in three do. Republicans think fewer than half of Democrats
            support the right to bear arms; two in three do.<Fn n={6} /> The person
            you&rsquo;ve been told you&rsquo;d never agree with is closer to you than either
            of you has heard. More of us are on the same side than it feels.
          </p>

          <h3>2. Government falls short</h3>
          <p>
            If that much agreement existed, you&rsquo;d expect government to act on it.
            Mostly, it doesn&rsquo;t. Government falls short in two ways.
          </p>
          <p>
            <strong>It doesn&rsquo;t act on what most of us want.</strong> The Princeton and
            Northwestern political scientists, Martin Gilens and Benjamin Page, studied 1,779
            policy questions over two decades. When ordinary citizens wanted one thing and
            the wealthy and organized interests wanted another, the average citizen&rsquo;s
            independent influence on what Congress did was close to zero.<Fn n={7} /> (Their
            data end in 2002, well before Citizens United. This isn&rsquo;t a new problem.)
          </p>
          <p>
            In other words, government fails us in a particular place: where what most of us
            want runs into what organized and moneyed interests want.
          </p>
          <figure className="chart">
            <img
              src="/images/essay/gilens-page.png"
              alt="Bar chart of four groups' independent influence on whether a federal policy changed, 1981–2002: economic elites and organized interest groups have substantial influence; average citizens have close to zero."
            />
            <figcaption>When groups have competing preferences, who wins?</figcaption>
          </figure>
          <p>
            Often the agreed-on thing never even comes up. A 2026 study of 103 key issues
            from 2006 to 2022 found that 43 died without ever getting a recorded vote in a
            chamber that had to act on them.<Fn n={8} /> We checked one area ourselves, money
            in politics. Across the last four Congresses, 198 bills carried a
            money-in-politics policy that two-thirds of both parties&rsquo; voters support.
            Only two ever came to a recorded vote, and neither became law. The one that did
            become law, a two-page extension of an existing fine program, passed without one.
            <Fn n={9} />
          </p>
          <p>
            Our frustration shows up in how we see our government. In 1958, about three in
            four Americans trusted Washington to do what is right most of the time. Today
            it&rsquo;s fewer than one in five, an alarming drop.<Fn n={10} />
          </p>
          <figure className="chart">
            <img
              src="/images/essay/trust.png"
              alt="Line chart of the share of Americans who trust the federal government to do what is right most of the time, 1958 to 2025: about 73% in 1958, falling to about 17% by 2025."
            />
            <figcaption>Trust in the federal government, 1958&ndash;2025.</figcaption>
          </figure>
          <p>
            <strong>It doesn&rsquo;t deliver results as well as it could.</strong> Peer
            democracies do better on things Americans agree should be fixed. Three examples:
          </p>

          {/* Stat tiles — corrected plank links */}
          <div className="cg-stat-row">
            <article className="cg-stat">
              <p className="cg-stat__topic">Health care</p>
              <div className="cg-stat__facts">
                <div className="cg-stat__fact">
                  <span className="cg-stat__n">2&times;</span>
                  <span className="cg-stat__lab">the cost per person of peer countries</span>
                </div>
                <div className="cg-stat__fact">
                  <span className="cg-stat__n cg-stat__n--sm">3.7 years</span>
                  <span className="cg-stat__lab">shorter life expectancy</span>
                </div>
              </div>
              <p className="cg-stat__src">
                Peterson&ndash;KFF Health System Tracker<Fn n={11} />
              </p>
              <a className="cg-stat__cta" href="/platform/#plank-healthcare">
                What Americans agree on {ARROW}
              </a>
            </article>
            <article className="cg-stat">
              <p className="cg-stat__topic">Elections</p>
              <div className="cg-stat__facts">
                <div className="cg-stat__fact">
                  <span className="cg-stat__n">$60</span>
                  <span className="cg-stat__lab">per eligible voter in the US</span>
                </div>
                <div className="cg-stat__fact">
                  <span className="cg-stat__n cg-stat__n--sm">under $4</span>
                  <span className="cg-stat__lab">in Britain, France and Canada</span>
                </div>
              </div>
              <p className="cg-stat__src">
                Reported campaign spending. OpenSecrets, UF Election Lab, UK Electoral
                Commission, Elections Canada, CNCCFP; Common Ground calculation<Fn n={12} />
              </p>
              <a className="cg-stat__cta" href="/platform/#plank-money-in-politics">
                What Americans agree on {ARROW}
              </a>
            </article>
            <article className="cg-stat">
              <p className="cg-stat__topic">Old age</p>
              <div className="cg-stat__facts">
                <div className="cg-stat__fact">
                  <span className="cg-stat__n">1 in 5</span>
                  <span className="cg-stat__lab">older Americans live in poverty</span>
                </div>
                <div className="cg-stat__fact">
                  <span className="cg-stat__n cg-stat__n--sm">1 in 7</span>
                  <span className="cg-stat__lab">in peer countries</span>
                </div>
              </div>
              <p className="cg-stat__src">OECD<Fn n={13} /></p>
              <a className="cg-stat__cta" href="/platform/#plank-opportunity-and-self-reliance">
                What Americans agree on {ARROW}
              </a>
            </article>
          </div>
          {/* Same three facts in prose — hidden visually (the tiles show them); kept for
              screen readers and for the forwarded email. Footnotes 11–13 live on the tiles. */}
          <p className="sr-only">
            Health care: 2&times; the cost per person; 3.7 years shorter life expectancy.
            Elections: about $60 per voter in the US; under $4 in Britain, France and Canada.
            Old age: 1 in 5 older Americans in poverty; 1 in 7 in peer countries.
          </p>
          <p>
            It doesn&rsquo;t have to be this way. For each of these, there are concrete steps
            Americans already agree on that would make things better, and they&rsquo;re on
            the Platform.{" "}
            <a className="essay-link" href="/platform/gallery/">
              See all nine comparisons: How is our government doing? &rarr;
            </a>
          </p>

          <h2>Our goal</h2>
          <p>
            Closing the gap between what we want and what government does is what Common
            Ground exists to do. Our goal is simple to state:{" "}
            <strong>a government aligned with the will of the people.</strong>
          </p>
          <p>
            It&rsquo;s not a new idea. It&rsquo;s this country&rsquo;s first principle:
            governments derive &ldquo;their just powers from the consent of the
            governed.&rdquo;<Fn n={14} />
          </p>
          <p>
            It isn&rsquo;t a party program, either. It&rsquo;s the common ground both
            parties&rsquo; platforms should rest on.
          </p>

          <h2>Why the gap? Every center of power has its own agenda</h2>
          <p>
            Not because the people in Washington are bad people. Because of how the system is
            built.
          </p>
          <p>
            There are about 24 registered lobbyists for every member of Congress.<Fn n={15} />{" "}
            Each one speaks for someone: a company, an industry, a union, a cause, a group of
            members. Not one of them works for the common will. Add into the mix: the
            affluent donors, the party leaders who decide which bills come to a vote, and
            media that earns its living from conflict. Every center of power has an agenda of
            its own, and none of them is the will of the people.
          </p>
          <p>
            So the country swings back and forth. Whichever party wins, its supporters feel
            hopeful for a while and the other side feels shut out. But the policies most of us
            agree on stay where they were. The one interest in America that isn&rsquo;t
            organized is the public as a whole.
          </p>
          <p>
            The question worth asking about any of this is a simple one: who is being served?
          </p>

          {/* First Principles pyramid — wide image ≥1000px, compact interactive below */}
          <figure className="cg-fig" id="first-principles">
            <a
              className="cg-fig__frame"
              href="/images/essay/pyramid-numbers.svg"
              target="_blank"
              rel="noopener"
            >
              <img
                src="/images/essay/pyramid-numbers.png"
                alt="A three-tier diagram read from the bottom up. What we find: common ground exists — 88 federal policies have more than two-thirds support from both parties; it isn't delivered — the average citizen's independent influence on federal policy is about zero; competing agendas — 24 registered lobbyists for every member of Congress. Our mission: the Platform, our best understanding of the will of the people, the standard; and acting in concert, organizing around our shared priorities, counted and public, the force. Our goal: a government aligned with the will of the people."
              />
            </a>
            <figcaption className="cg-fig__cap">
              <span>
                <b>The First Principles of Common Ground.</b> Read from the bottom up: each
                tier answers the one below it.
              </span>
              <a className="cg-fig__link" href="#first-principles" aria-label="Permalink to this figure">
                #
              </a>
            </figcaption>
          </figure>

          <div className="cg-pyr-wrap">
            <div className="cg-pyr">
              <div className="cg-pyr__tier">
                <p className="cg-pyr__label">Our goal</p>
                <div className="cg-pyr__row cg-pyr__row--1">
                  <input className="cg-pyr__in" type="checkbox" id="cgp-g1" />
                  <label className="cg-pyr__blk cg-pyr__blk--top" htmlFor="cgp-g1">
                    <span className="cg-pyr__h">Alignment</span>
                  </label>
                  <div className="cg-pyr__panel cg-pyr__panel--1">
                    A government aligned with the will of the people.
                  </div>
                </div>
              </div>
              <div className="cg-pyr__tier">
                <p className="cg-pyr__label">Our mission</p>
                <div className="cg-pyr__row cg-pyr__row--2">
                  <input className="cg-pyr__in" type="checkbox" id="cgp-m1" />
                  <label className="cg-pyr__blk cg-pyr__blk--mid" htmlFor="cgp-m1">
                    <span className="cg-pyr__h">The Platform</span>
                  </label>
                  <input className="cg-pyr__in2" type="checkbox" id="cgp-m2" />
                  <label className="cg-pyr__blk cg-pyr__blk--mid" htmlFor="cgp-m2">
                    <span className="cg-pyr__h">Acting in concert</span>
                  </label>
                  <div className="cg-pyr__panel cg-pyr__panel--1">
                    <b>The Platform &mdash; the standard.</b> Our best understanding of the
                    will of the people.
                  </div>
                  <div className="cg-pyr__panel cg-pyr__panel--2">
                    <b>Acting in concert &mdash; the force.</b> Organizing around our shared priorities, counted
                    and public.
                  </div>
                </div>
              </div>
              <div className="cg-pyr__tier">
                <p className="cg-pyr__label">What we find</p>
                <div className="cg-pyr__row cg-pyr__row--3">
                  <input className="cg-pyr__in" type="checkbox" id="cgp-b1" />
                  <label className="cg-pyr__blk" htmlFor="cgp-b1">
                    <span className="cg-pyr__h">Common ground exists</span>
                    <span className="cg-pyr__n cg-pyr__n--teal">88</span>
                  </label>
                  <input className="cg-pyr__in2" type="checkbox" id="cgp-b2" />
                  <label className="cg-pyr__blk" htmlFor="cgp-b2">
                    <span className="cg-pyr__h">It isn&rsquo;t delivered</span>
                    <span className="cg-pyr__n">&asymp;&thinsp;0</span>
                  </label>
                  <input className="cg-pyr__in3" type="checkbox" id="cgp-b3" />
                  <label className="cg-pyr__blk" htmlFor="cgp-b3">
                    <span className="cg-pyr__h">Competing agendas</span>
                    <span className="cg-pyr__n">24 to 1</span>
                  </label>
                  <div className="cg-pyr__panel cg-pyr__panel--1">
                    <b>88</b> federal policies have more than two-thirds support from both
                    parties.
                    <span className="src">Program for Public Consultation, 2026</span>
                  </div>
                  <div className="cg-pyr__panel cg-pyr__panel--2">
                    <b>&asymp;&thinsp;0</b> &mdash; the average citizen&rsquo;s independent
                    influence on federal policy is near zero.
                    <span className="src">Gilens &amp; Page, 2014</span>
                  </div>
                  <div className="cg-pyr__panel cg-pyr__panel--3">
                    <b>24 to 1</b> registered lobbyists for every member of Congress.
                    <span className="src">OpenSecrets, Lobbying Disclosure Act filings, 2025</span>
                  </div>
                </div>
              </div>
              <p className="cg-pyr__hint">Read from the bottom up. Tap any block for the detail.</p>
            </div>
          </div>

          <h2>Our mission</h2>
          <p>
            If the public is the one interest that isn&rsquo;t organized, the answer is to
            organize it, around something concrete. That&rsquo;s our mission, in two parts:{" "}
            <strong>make the will of the people concrete, and organize around it.</strong>
          </p>

          <h3>Make it concrete: the Platform</h3>
          <p>
            The will of the people is abstract, and you can&rsquo;t rally around an
            abstraction. So we made it concrete.
          </p>
          <p>
            The Common Ground Platform collects the policies that more than two-thirds of both
            parties support, organized into nine planks: from government performance and money
            in politics to health care, immigration and elections. Each plank starts with the
            problem, measured against peer democracies, and every figure has a source.
            It&rsquo;s published in numbered editions, like a reference work, so anyone can
            cite it, check it, and see what changed.
          </p>
          <p>
            It holds everything to the same tests. Photo ID to vote is on it. Abortion was
            held to the same tests and, for now, isn&rsquo;t.<Fn n={16} /> Popular agreement
            decides, not either side&rsquo;s priorities.
          </p>

          <h3>Organize around it: acting in concert</h3>
          <p>
            A standard on its own changes nothing. The Constitution places authority in the
            people. But as Hannah Arendt observed, that authority becomes real power only when
            people act in concert.<Fn n={17} /> And people can act in concert only on what
            they know others know: private agreement, however widespread, moves nothing.
            <Fn n={18} />
          </p>
          <p>
            So Common Ground also builds the tools for acting together. The Declaration lets
            citizens stand on the Platform in public, by name and state, so the agreement can
            be seen and counted. Congress&rsquo;s Report Card, coming in 2027, will let all of
            us see the same thing at the same time: how Congress responds to the will of the
            people. And the standard we hold leaders to is simple: act on what supermajorities
            of both parties want, or explain why not. Sometimes there is a good reason to take
            a different path. If so, say so plainly: an honest explanation can gain popular
            support.
          </p>
          <p>
            The Platform is the standard; acting in concert is the force. A standard with no
            force is a wish. Force with no standard is just another interest group. Together,
            they make government accountable to the will of the people.
          </p>
          <p>
            Common Ground offers the tools, not a cause. It&rsquo;s self-funded, takes no
            donations, and belongs to no party.
          </p>

          <h2>Standing together</h2>
          <p>
            You&rsquo;re probably already part of this majority: Americans who would rather fix
            things than fight about them. The only question is whether we get counted.
          </p>
          <div className="decl-card">
            <b>The Common Ground Declaration</b>
            <br />
            I support the Common Ground principle: that when supermajorities across party lines
            agree on policies that respect individual constitutional rights, government should
            act on those policies. &hellip;
            <a className="decl-more" href="/get-involved/">
              Read it in full &rarr;
            </a>
          </div>
          <p>
            Signing takes a minute: your name, state, email and ZIP. Your name and state join
            a public record (your email and ZIP stay private), and starting in 2027, we&rsquo;ll
            send you an occasional short note that you can pass on to your Representative and
            Senators. There&rsquo;s no money involved, no party, and nothing to join beyond the
            act itself. Afterward, there&rsquo;s just one more invitation: share it with a few
            people who care about American democracy as much as you do.
          </p>
          <p>
            It&rsquo;s light to do. Added up across a country that already agrees, it&rsquo;s
            consequential.
          </p>
          <p>You can take your name off the list at any time, just by asking.</p>

          <EssayClose />
          <p className="byline">&mdash; Keith</p>

          <section className="notes" aria-label="Notes">
            <h2>Notes</h2>
            <ol>
              <li id="note-1">
                Medicare Prescription Drug, Improvement, and Modernization Act of 2003 (the
                &ldquo;noninterference&rdquo; clause barred Medicare from negotiating drug
                prices); Inflation Reduction Act of 2022 (P.L. 117-169) allowed negotiation,
                beginning with ten drugs whose negotiated prices took effect in 2026.
                <a className="back" href="#ref-1">&#8617;</a>
              </li>
              <li id="note-2">
                Program for Public Consultation, University of Maryland, <em>The National
                Common Ground</em> (Voice of the People, released June 11, 2026), national
                survey fielded Feb. 11&ndash;Mar. 19, 2026 (n = 3,709). 112 policies drew
                majority support in both parties; 88 drew more than two-thirds in each.
                <a className="back" href="#ref-2">&#8617;</a>
              </li>
              <li id="note-3">
                Program for Public Consultation, national survey, February 2026: 76% overall;
                Republicans 78%, Democrats 75%.<a className="back" href="#ref-3">&#8617;</a>
              </li>
              <li id="note-4">
                KFF Health Tracking Poll, September 2024: 85% overall; Republicans 77%,
                Democrats 92%.<a className="back" href="#ref-4">&#8617;</a>
              </li>
              <li id="note-5">
                Pew Research Center, 2025: 83% overall; Republicans 95%, Democrats 71%.
                <a className="back" href="#ref-5">&#8617;</a>
              </li>
              <li id="note-6">
                More in Common, <em>The Perception Gap</em> (2019), Tables 1&ndash;2:
                Democrats estimated 47% of Republicans agree &ldquo;the government should do
                more to stop guns getting into the hands of bad people&rdquo; (actual 65%);
                Republicans estimated 44% of Democrats agree &ldquo;law-abiding citizens
                should have the right to bear firearms&rdquo; (actual 68%).
                <a className="back" href="#ref-6">&#8617;</a>
              </li>
              <li id="note-7">
                Martin Gilens and Benjamin I. Page, &ldquo;Testing Theories of American
                Politics: Elites, Interest Groups, and Average Citizens,&rdquo; <em>Perspectives
                on Politics</em> 12, no. 3 (2014): 564&ndash;581. 1,779 policy questions,
                1981&ndash;2002.<a className="back" href="#ref-7">&#8617;</a>
              </li>
              <li id="note-8">
                Stephen Ansolabehere and Shiro Kuriwaki, &ldquo;Collective Representation in
                Congress,&rdquo; <em>Perspectives on Politics</em> 24, special issue 1 (2026):
                269&ndash;288.<a className="back" href="#ref-8">&#8617;</a>
              </li>
              <li id="note-9">
                Congress.gov, 116th&ndash;119th Congresses (2019&ndash;November 2026); Common
                Ground, Money in Politics bill crosswalk (284 bills, 198 carrying a policy at
                the two-thirds bar), November 2026. Voter support: Program for Public
                Consultation, 2018&ndash;2022. The two recorded votes: SHIELD Act, H.R. 4617,
                passed the House 227&ndash;181 (Oct. 23, 2019), not taken up by the Senate;
                DISCLOSE Act of 2022, S. 4822, cloture failed 49&ndash;49 (Sept. 22, 2022).
                <a className="back" href="#ref-9">&#8617;</a>
              </li>
              <li id="note-10">
                Pew Research Center, <em>Public Trust in Government: 1958&ndash;2025</em> (Dec.
                4, 2025): 73% in 1958 (National Election Study); 17% in September 2025.
                <a className="back" href="#ref-10">&#8617;</a>
              </li>
              <li id="note-11">
                Peterson-KFF Health System Tracker, 2024: US spending $14,775 per person vs.
                $7,860 average for comparable countries; life expectancy 79.0 vs. 82.7 years.
                <a className="back" href="#ref-11">&#8617;</a>
              </li>
              <li id="note-12">
                Regulated campaign spending per eligible or registered voter, most recent
                national cycle: US 2023&ndash;24, $60.50 (OpenSecrets final total, $14.8
                billion, over 244.7 million eligible voters); Canada 2025, $3.88 (Elections
                Canada); France 2022, presidential plus legislative, $3.15 (CNCCFP); UK 2024,
                $2.50 (Electoral Commission). IRS annual-average exchange rates. The US spends
                at least 15 times as much per voter as each (UK 24&times;, France 19&times;,
                Canada 16&times;). Peer figures cover only the regulated campaign period and
                reporting actors, so the true gaps are, if anything, larger. Common Ground
                Research, December 2026.<a className="back" href="#ref-12">&#8617;</a>
              </li>
              <li id="note-13">
                OECD, <em>Pensions at a Glance 2023</em>, Table 7.2: income poverty among
                people over 65 (below half the national median income), US 22.8%, OECD average
                14.2% (income year 2020 or latest available). The measure does not count
                wealth, including home ownership.<a className="back" href="#ref-13">&#8617;</a>
              </li>
              <li id="note-14">
                Declaration of Independence (1776).<a className="back" href="#ref-14">&#8617;</a>
              </li>
              <li id="note-15">
                OpenSecrets, Lobbying Disclosure Act filings: 13,037 registered federal
                lobbyists in 2024 (about 13,200 in 2025), against 535 members of Congress;
                federal lobbying spending $5.1 billion in 2025.
                <a className="back" href="#ref-15">&#8617;</a>
              </li>
              <li id="note-16">
                Common Ground, Platform Rationale
                (common-ground.us/governance/platform-rationale/), &ldquo;Abortion&rdquo; and
                &ldquo;Voter ID.&rdquo; Photo ID: 83% overall, Republicans 95%, Democrats 71%
                (Pew Research Center, 2025). Abortion: in the Program for Public
                Consultation&rsquo;s February 2026 survey, 84% said it should not be a crime
                to perform an abortion before fetal viability (Republicans 74%, Democrats
                91%), but an earlier PPC deliberative survey, worded differently, did not clear
                two-thirds (Republicans 61%). It is held off the Platform provisionally, to be
                revisited as new survey data appear.<a className="back" href="#ref-16">&#8617;</a>
              </li>
              <li id="note-17">
                Hannah Arendt, <em>On Violence</em> (1970): &ldquo;Power corresponds to the
                human ability not just to act but to act in concert.&rdquo;
                <a className="back" href="#ref-17">&#8617;</a>
              </li>
              <li id="note-18">
                Michael Suk-Young Chwe, <em>Rational Ritual: Culture, Coordination, and Common
                Knowledge</em> (Princeton University Press, 2001).
                <a className="back" href="#ref-18">&#8617;</a>
              </li>
            </ol>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
