import Link from "next/link";

const NAV = [
  { href: "/privacy/", label: "Privacy" },
  { href: "/contact/", label: "Contact" },
  { href: "/governance/", label: "Governance" },
  { href: "/research/", label: "Research" },
  { href: "/roadmap/", label: "Roadmap" },
  { href: "/governance/platform-rationale/", label: "Platform Rationale" },
  { href: "/about/founder/", label: "Founder's Message" },
];

const SOCIAL = [
  { href: "https://www.linkedin.com/company/common-ground-us", label: "LinkedIn" },
  { href: "https://x.com/Common1GroundUS", label: "X" },
  { href: "https://reddit.com/user/CommonGroundUS", label: "Reddit" },
  { href: "https://thecivicheart.substack.com", label: "Substack" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1a2a4a] text-white/70 mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <p className="text-center sm:text-left text-sm">
          <span className="text-white font-medium">
            Aligning Government with the Will of the People
          </span>
          <br />
          Self-funded — no donations, no advertising, no party affiliation.
        </p>

        <ul className="flex flex-wrap justify-center sm:justify-start gap-4 list-none m-0 p-0 text-sm">
          {SOCIAL.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors focus-visible:outline-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-center sm:text-left">
            © {year}{" "}
            <span className="text-white font-medium">Common Ground</span>
          </p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 list-none m-0 p-0">
              {NAV.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-white transition-colors focus-visible:outline-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
