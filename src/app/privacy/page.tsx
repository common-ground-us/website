import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Common Ground's privacy policy — what we collect, how it's used, what's public, and your choices.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    type: "website",
    title: "Privacy Policy — Common Ground",
    description: "What we collect, how it's used, what's public, and your choices.",
    url: "/privacy/",
    images: [{ url: "/og-image.png", width: 1200, height: 627 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Common Ground",
    description: "What we collect, how it's used, what's public, and your choices.",
    images: ["/og-image.png"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#1a2a4a] mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#5A6472] mb-8">Last updated: January 1, 2027</p>

          <div className="prose prose-lg max-w-none text-[#4a5568] space-y-6">
            <p>
              Common Ground is a self-funded, nonpartisan civic project. We believe
              privacy is part of serving the public good, so we keep our data
              practices simple and minimal.
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              Information We Collect
            </h2>
            <p>
              This website does not require an account, and we do not collect
              personal information simply because you browse it. We don&rsquo;t show
              ads on this site, and we never sell your data. From time to time we run
              small, clearly labeled ads on other platforms to learn which messages
              help people find us.
            </p>
            <p>
              The only places where you can submit personal information are the
              forms on our{" "}
              <Link
                href="/get-involved/"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Declaration
              </Link>{" "}
              and{" "}
              <Link
                href="/contact/"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Contact
              </Link>{" "}
              pages. These are Tally forms. Any information you choose to enter
              — such as your name, email address, or message — is submitted to
              and stored by Tally on our behalf, and is also handled under{" "}
              <a
                href="https://tally.so/help/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Tally&apos;s Privacy Policy
              </a>
              .
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              What&rsquo;s Public
            </h2>
            <p>
              When you sign the Declaration, your{" "}
              <strong className="text-[#1a2a4a]">first and last name and your state</strong>{" "}
              appear on the public Declaration List, so the agreement can be seen and
              counted. Your email address and ZIP code are never shown publicly.
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              How We Use Information
            </h2>
            <p>
              We use information you submit through those forms only to respond
              to you, and — starting in 2027 — to send you an occasional short note
              you can pass on to your Representative and Senators (you can opt out
              anytime), and to follow up on questions or suggestions. We do not use
              it for advertising and we do not sell or rent it to anyone.
            </p>
            <p>
              If the Declaration form asks how you found Common Ground, answering
              is optional. We use that answer only to understand how people
              discover Common Ground and to thank those who helped spread the
              word, and we never show it publicly.
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              Analytics
            </h2>
            <p>
              We use Google Analytics to count visits and see which pages and links
              work, so we can make the site more useful. It doesn&rsquo;t identify
              you personally, and we don&rsquo;t sell or share this information.
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              Your Choices
            </h2>
            <p>You can change what&rsquo;s on record at any time:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong className="text-[#1a2a4a]">Remove my name from the Declaration List.</strong>{" "}
                Takes your name and state off the public list. Email{" "}
                <a
                  href="mailto:service@common-ground.us?subject=remove%20me"
                  className="text-[#0f766e] underline hover:no-underline"
                >
                  service@common-ground.us
                </a>{" "}
                with &ldquo;remove me.&rdquo;
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Unsubscribe from emails.</strong>{" "}
                Stops our emails; your name stays on the list. Email{" "}
                <a
                  href="mailto:service@common-ground.us?subject=unsubscribe"
                  className="text-[#0f766e] underline hover:no-underline"
                >
                  service@common-ground.us
                </a>{" "}
                with &ldquo;unsubscribe.&rdquo;
              </li>
              <li>
                <strong className="text-[#1a2a4a]">Delete everything.</strong>{" "}
                Removes your submission entirely — name, state, email, ZIP and any
                answers. Email{" "}
                <a
                  href="mailto:service@common-ground.us?subject=delete%20my%20data"
                  className="text-[#0f766e] underline hover:no-underline"
                >
                  service@common-ground.us
                </a>{" "}
                with &ldquo;delete my data.&rdquo;
              </li>
            </ul>
            <p>
              We keep form submissions only as long as needed for the purpose you
              contacted us about. Submissions are stored by Tally on our behalf,
              under{" "}
              <a
                href="https://tally.so/help/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Tally&apos;s Privacy Policy
              </a>
              .
            </p>

            <h2 className="text-2xl font-display font-bold text-[#1a2a4a]">
              Contact
            </h2>
            <p>
              Questions about this policy? Reach us through our{" "}
              <Link
                href="/contact/"
                className="text-[#0f766e] underline hover:no-underline"
              >
                Contact
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
