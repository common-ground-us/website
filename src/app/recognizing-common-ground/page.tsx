import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./recognizing-common-ground.css";

export const metadata: Metadata = {
  title: "Recognizing Common Ground",
  description:
    "Ordinary Americans have near-zero influence on federal policy when their views diverge from elites — yet across party lines we agree on far more than our politics suggests. Why Common Ground exists.",
  alternates: { canonical: "/recognizing-common-ground/" },
  openGraph: {
    type: "article",
    title: "Recognizing Common Ground",
    description:
      "Across party lines, Americans agree on dozens of federal policies Congress doesn't act on. Common-Ground.US exists to make that agreement visible — and to act on it.",
    images: [{ url: "/og-image.png", width: 1200, height: 627 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

// Every CG link inside this forwardable page carries ?src=forward so onward
// arrivals can be routed by the entry-path token (per Tally Handoff v2 / the
// planned free-tier sender).
const PLEDGE = "/get-involved/?src=forward";

export default function RecognizingCommonGroundPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <article className="cg-essay">
          <p className="kicker">A note from the founder</p>
          <h1>Recognizing Common Ground</h1>
          <p className="deck">The Agreement Hiding in Plain Sight</p>
          <p className="byline">By Keith Lietzke, Founder</p>

          <div className="tldr">
            <span className="tldr-tag">Quick Synopsis</span>
            <p>
              A landmark Princeton &amp; Northwestern analysis found that ordinary
              Americans have &ldquo;near-zero&rdquo; influence on federal policy
              when their views diverge from elites. And despite broad agreement
              across party lines on many specific federal policies, Congress
              doesn&rsquo;t act. Common-Ground.US exists to make that agreement
              visible — and to build the collective voice to act on it. ~10 min read.
            </p>
          </div>

          <p>
            There&rsquo;s a feeling a lot of us have been carrying — that our
            government isn&rsquo;t reflecting what most Americans actually want.
          </p>
          <p>
            It turns out that feeling is well-founded. It&rsquo;s a documented fact
            in political science.
          </p>
          <p>
            Professors at Princeton &amp; Northwestern analyzed 1,779 policy issues
            over two decades. Their finding: when ordinary citizens&rsquo;
            preferences diverge from those of economic elites and organized
            interest groups,
          </p>
          <blockquote>
            &ldquo;the preferences of the average American appear to have only a
            minuscule, near-zero, statistically non-significant impact upon public
            policy.&rdquo;
          </blockquote>
          <p className="cite">
            <a
              href="https://www.cambridge.org/core/journals/perspectives-on-politics/article/testing-theories-of-american-politics-elites-interest-groups-and-average-citizens/62327F513959D0A304D4893B382B992B"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gilens, M. &amp; Page, B.I., &ldquo;Testing Theories of American
              Politics: Elites, Interest Groups, and Average Citizens,&rdquo;
              Perspectives on Politics, Vol. 12 No. 3, 2014
            </a>
          </p>
          <p>
            Note that this study pre-dates Citizens United, so it&rsquo;s not a new
            problem.
          </p>
          <p>
            This is the structural failure of our democratic system. I don&rsquo;t
            think I&rsquo;m alone in asking if we can do something about it.
          </p>

          <h2>The goal: A Government Aligned with the Will of the People</h2>
          <p>
            The commercial news media and political consultants tell us that our
            government is paralyzed because the American populace is hopelessly
            divided.
          </p>
          <p>
            <strong>But the empirical data strongly contradicts that narrative.</strong>
          </p>
          <p>
            When we step past the cultural silos and
            focus on actual, concrete federal policies, there is widespread
            agreement. It is just being systematically drowned out and splintered.
          </p>
          <p>
            The University of Maryland&rsquo;s Program for Public Consultation —
            highly respected and widely cited by academics — has spent two decades
            documenting this common ground. Their method — briefing participants on
            each policy&rsquo;s verified pros and cons before asking their view —
            cuts past the reactive noise of standard polling.
          </p>
          <p>
            <a
              href="https://publicconsultation.org/common-ground/the-national-common-ground/"
              target="_blank"
              rel="noopener noreferrer"
            >
              PPC research
            </a>{" "}
            documents{" "}
            <strong>
              88 distinct federal policies with more than two-thirds support
              among <em>both</em> Republicans and Democrats
            </strong>
            . Yet, almost none of them are moving through Congress.
          </p>
          <p>
            For example, universal background checks for gun purchases – banning
            congressional stock trading – allowing the government to negotiate drug
            prices like other countries do – establishing a clear code of ethics for
            the Supreme Court … The list is long.
          </p>

          <h3>The Perception Gap</h3>
          <p>
            Democrats assume most Republicans don&rsquo;t want more done to keep
            guns from dangerous people — in fact, nearly two-thirds do.
            Republicans assume most Democrats don&rsquo;t support the right to bear
            arms — in fact, about two-thirds do.
          </p>
          <p className="cite">
            <a
              href="https://www.moreincommon.com/media/0fmblxb3/the-perception-gap.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              More in Common, <em>The Perception Gap</em>, 2019
            </a>
          </p>
          <p>
            This means the person you thought you&rsquo;d never agree with is
            actually closer to your ground than either of you has been told. The
            other side you&rsquo;ve been trained to fear is, in significant measure,
            standing right next to you.
          </p>
          <p>
            Of course, there are important flashpoints of disagreement that are very
            difficult to resolve. But where there is verified two-thirds popular
            support in both parties, it&rsquo;s reasonable for the governed to expect
            enactment of those choices.
          </p>
          <p>
            When it doesn&rsquo;t happen, it forces the question: &ldquo;why
            not?&rdquo; And &ldquo;how do we fix it?&rdquo;
          </p>

          <h2>Just Powers from the Consent of the Governed</h2>
          <p>
            What happens when the government consistently deviates from the
            documented will of the people? Trust falls. We are currently near the
            lowest levels of trust in government ever recorded.
          </p>
          <figure className="essay-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/decliningTrustChart.png"
              alt="Line chart: the share of Americans who say they trust the government in Washington to do what is right has fallen from about 75% in 1958 to roughly 17% in 2025. Source: Pew Research Center."
              width={1159}
              height={742}
              loading="lazy"
            />
            <figcaption>
              Public trust in government has fallen from nearly three in four
              Americans in 1958 to roughly 17% in 2025. (Pew Research Center)
            </figcaption>
          </figure>
          <p>
            Fortunately, there is a clear constitutional remedy – because authority
            is located in the People. However, as the respected political theorist
            Hannah Arendt observed, individual citizens holding private opinions do
            not possess political power.
          </p>
          <blockquote>
            &ldquo;Power corresponds to the human ability not just to act but to act
            in concert. Power is never the property of an individual; it belongs to
            a group and remains in existence only so long as the group keeps
            together.&rdquo;
          </blockquote>
          <p>
            <strong>Widespread private agreement coordinates nothing.</strong> A
            million isolated voices holding the same belief hold zero political
            currency in a system dominated by concentrated money. True democratic
            power requires a mechanism to turn a hidden, dispersed majority into an
            organized, collective reality.
          </p>

          <h2>Our Common Ground</h2>
          <p>
            Common-Ground.US exists to make Americans&rsquo; agreement so visible
            that it is impossible to ignore – that&rsquo;s <strong>Goal #1</strong>.
            This website provides a clean, non-advocacy look-up tool, making it
            simple for anyone to explore the extensive policies backed by
            bipartisan-supermajority support. We don&rsquo;t author the research —
            that&rsquo;s done by leading academic institutions and top polling
            specialists like Pew Research, Gallup and KFF (formerly Kaiser Family Foundation).
          </p>
          <p>
            The <a href="/platform/?src=forward">Common Ground Platform</a> is the
            set of these <strong>bipartisan-supermajority policies</strong>,
            organized into 9 <strong>planks</strong>, each representing a clear
            domain of <strong>public will</strong> – that if enacted would move our
            government in a very positive direction. These planks cover Government
            Performance, Too Much Money in Politics, and Healthcare, to name just a
            few. The Platform will evolve over time, but the operational criteria
            will remain the same: the policy must have supermajority support in both
            parties, and it must fully respect individual constitutional rights.
          </p>

          <h2>Acting in Concert</h2>
          <p>
            Our approach is based on Arendt&rsquo;s observation that the People must
            act in concert if they want to assert their political power.
            Common Ground&rsquo;s <strong>Goal #2</strong> is to provide a rallying
            point for the People – giving people a way to act on it together –
            through two integrated mechanisms:
          </p>
          <ul>
            <li>
              <strong>The Platform:</strong> An objective, public standard
              showcasing the planks and policies that we can all point to,
              representing what we agree on.
            </li>
            <li>
              <strong>The Declaration:</strong> A public statement connecting
              like-minded citizens, so we can act in concert.
            </li>
          </ul>
          <p>
            Citizens can express their alignment with the foundation of our
            democracy – <em>A Government That&rsquo;s Accountable to the Will of the
            People</em> – by signing the Common Ground Declaration in support of this
            principle and the resulting Platform.
          </p>
          <p>
            <strong>Why sign the Declaration?</strong> The public act of standing up
            is essential: without mutual awareness of one another, there can be no
            acting in concert. Your signature won&rsquo;t expose your full street
            address like a standard petition; it simply adds your name and state to a
            permanent public record. Unlike typical political battles, there is no
            opposing side – who can argue that a two-thirds bipartisan consensus
            isn&rsquo;t worth pursuing?
          </p>
          <p>
            <strong>What am I asking of you?</strong> This is not an invitation to
            blindly sign a statement. I simply ask that you take a few minutes to
            look over the <a href="/platform/?src=forward">Platform</a> and the{" "}
            <a href={PLEDGE}>Declaration</a>. If it aligns with your principles,
            stand up, sign your name, and let yourself be counted.
          </p>
          <p>
            If it doesn&rsquo;t resonate, I&rsquo;d be very grateful if you reached
            out to tell me why. If you&rsquo;re skeptical, bring that skepticism —
            your perspective will help us build something better.
          </p>

          <h2>The Common Ground Declaration</h2>
          <div className="pledge-box">
            <p>
              I support the Common Ground principle: that when supermajorities
              across party lines agree on policies that respect individual
              constitutional rights, Government should act on those policies,
              or explain why not.
            </p>
            <p>
              The Common Ground Platform — 9 planks meeting those criteria
              today — is the principle in action; the Platform will evolve
              as agreement shifts and as planks become law. When each Platform
              version is published, I ask my Representative and Senators to act on
              it, or to explain why their view is different.
            </p>
            <p>I know not every plank will be my preference. I value action on documented common ground.</p>
            <p>
              This Declaration complements — it does not preclude — advocacy for causes
              without such consensus. Many essential expansions of civic and
              constitutional protection came through minority advocacy against
              majority opinion. That work remains vital.
            </p>
          </div>

          <p>
            The founders called this — this kind of government by the consent of the
            governed — the American experiment. It&rsquo;s still an experiment. Two
            hundred and fifty years in, it survives when Americans keep implementing
            it. Generation after generation. Not by heroic acts, but by the ordinary
            decision to stand publicly on what we actually share, and to let
            ourselves be seen doing it.
          </p>
          <p>
            That&rsquo;s the offer. Not to join a movement. Simply to be counted for
            what you already believe.
          </p>

          <div className="signoff">
            <p>If any of this resonates, you can show your support and sign here:</p>
            <a className="cta" href={PLEDGE}>Stand Up and Be Counted</a>
            <p style={{ marginTop: 18 }}>
              Either way, I&rsquo;d value your reactions — supportive, skeptical,
              or somewhere in between. And if you know friends or family thinking
              about these same things, please do forward this along.
            </p>
            <p>
              Heartfelt thanks,
              <br />
              <strong>Keith Lietzke</strong>
              <br />
              Founder, Common-Ground.US
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
