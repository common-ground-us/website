import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SIGNERS, AS_OF, type Signer } from "./signers";

// HIDDEN preview page. noindex + nofollow, not in the nav, not in the sitemap.
// (Deliberately NOT added to robots.txt — listing it there would advertise the
// path. noindex keeps it out of search; it stays reachable by direct URL.)
export const metadata = {
  title: { absolute: "The Declaration List | Common Ground" },
  description: "Americans who have publicly signed the Common Ground Declaration.",
  robots: { index: false, follow: false },
};

function byLast(a: Signer, b: Signer) {
  return (
    a.last.toLowerCase().localeCompare(b.last.toLowerCase()) ||
    a.first.toLowerCase().localeCompare(b.first.toLowerCase())
  );
}

export default function DeclarationListPage() {
  // Group by state, states alphabetical, names by last within each.
  const byState = new Map<string, Signer[]>();
  for (const s of SIGNERS) {
    if (!byState.has(s.state)) byState.set(s.state, []);
    byState.get(s.state)!.push(s);
  }
  const states = Array.from(byState.keys()).sort((a, b) => a.localeCompare(b));
  const total = SIGNERS.length;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#1a2a4a] mb-2">
            The Declaration List
          </h1>
          <p className="text-lg leading-relaxed text-[#384253] mb-2">
            These Americans have publicly signed the{" "}
            <a
              href="/get-involved/"
              className="text-[#0f766e] underline underline-offset-2 hover:no-underline"
            >
              Common Ground Declaration
            </a>
            , standing on what most of us already agree on &mdash; by name and state,
            in view of one another.
          </p>
          <p className="text-sm text-[#5A6472] mb-10">
            {total.toLocaleString()} signers as of {AS_OF}. Name and state only; email
            and ZIP are never shown.
          </p>

          <div className="flex flex-col gap-8">
            {states.map((state) => {
              const people = byState.get(state)!.slice().sort(byLast);
              return (
                <section key={state}>
                  <h2 className="font-display font-bold text-[#1a2a4a] text-lg border-b border-[#e2e8f0] pb-2 mb-3 flex items-baseline justify-between">
                    <span>{state}</span>
                    <span className="text-sm font-sans font-normal text-[#5A6472]">
                      {people.length}
                    </span>
                  </h2>
                  <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5">
                    {people.map((p, i) => (
                      <li key={`${p.first}-${p.last}-${i}`} className="text-[#384253]">
                        {p.first} {p.last}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <p className="text-sm text-[#5A6472] mt-12 pt-6 border-t border-[#e2e8f0]">
            Want your name off the list? Email{" "}
            <a
              href="mailto:service@common-ground.us?subject=remove%20me"
              className="text-[#0f766e] underline underline-offset-2 hover:no-underline"
            >
              service@common-ground.us
            </a>{" "}
            with &ldquo;remove me&rdquo; and we&rsquo;ll take it off.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
