"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "./icons";
import AppBackBar from "./AppBackBar";
import { track } from "@/lib/track";

const ESSAY_LINK = {
  href: "/recognizing-common-ground/",
  label: "Recognizing Common Ground",
};

// Desktop top row: the section links (essay lives on the 2nd row).
const NAV_LINKS = [
  { href: "/platform/", label: "Platform" },
  { href: "/#lookup", label: "Policy Search" },
  { href: "/about/", label: "About" },
  { href: "/roadmap/", label: "Roadmap" },
  { href: "/research/", label: "Research" },
  { href: "/governance/", label: "Governance" },
  { href: "/contact/", label: "Contact" },
  { href: "/about/founder/", label: "Founder's Message" },
];

// Mobile stacked menu: essay sits directly after Platform.
const MOBILE_LINKS = [
  { href: "/platform/", label: "Platform" },
  ESSAY_LINK,
  { href: "/#lookup", label: "Policy Search" },
  { href: "/about/", label: "About" },
  { href: "/roadmap/", label: "Roadmap" },
  { href: "/research/", label: "Research" },
  { href: "/governance/", label: "Governance" },
  { href: "/contact/", label: "Contact" },
  { href: "/about/founder/", label: "Founder's Message" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Visitor set: a returning signer sees "You're counted ✓" instead of Stand Up.
  const [signed, setSigned] = useState(false);
  useEffect(() => {
    try {
      setSigned(localStorage.getItem("cg_signed") === "1");
    } catch {}
  }, []);

  const standUp = (
    <Link
      href="/get-involved/"
      className="px-3 py-2 rounded-md text-sm font-semibold bg-[#b22234] text-white hover:bg-[#9a1d2d] transition-colors focus-visible:outline-white whitespace-nowrap"
      onClick={() => {
        setMenuOpen(false);
        track("stand_up", { origin: "nav" });
      }}
    >
      <span className="sm:hidden">Stand Up</span>
      <span className="hidden sm:inline">Stand Up for Democracy</span>
    </Link>
  );
  const counted = (
    <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold bg-white/10 text-white whitespace-nowrap">
      You&apos;re counted <span className="text-[#6fd08a]">✓</span>
    </span>
  );

  return (
    <header className="bg-[#1a2a4a] text-white shadow-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 hover:opacity-90 transition-opacity focus-visible:outline-white"
          aria-label="Common Ground — home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logos/logo-mark.svg"
            alt=""
            width={56}
            height={42}
            priority
            className="w-14 h-auto sm:w-12"
          />
          <span
            className="font-display font-bold text-base leading-tight sm:text-lg"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Common Ground
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex md:flex-col md:items-end gap-1.5"
        >
          {/* Row 1 — section links */}
          <ul className="flex flex-wrap items-center justify-end gap-1 sm:gap-2 list-none m-0 p-0">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="px-3 py-2 rounded text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Row 2 — the essay + Stand Up (or "You're counted" for signers) */}
          <ul className="flex items-center justify-end gap-1 sm:gap-2 list-none m-0 p-0">
            <li>
              <Link
                href={ESSAY_LINK.href}
                className="px-3 py-2 rounded text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white whitespace-nowrap"
              >
                {ESSAY_LINK.label}
              </Link>
            </li>
            <li className="ml-1">{signed ? counted : standUp}</li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {signed ? counted : standUp}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AppBackBar />

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10"
        >
          <ul className="flex flex-col list-none m-0 p-2">
            {MOBILE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2 rounded text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
