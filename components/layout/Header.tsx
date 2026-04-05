"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/movement", label: "Movement" },
  { href: "/experience", label: "Experience" },
  { href: "/partnership", label: "Partnership" },
  { href: "/impact", label: "Impact" },
  { href: "/food-system", label: "Food System" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#D4AF37]/40 bg-[#0B2F5B]/97 backdrop-blur supports-[backdrop-filter]:bg-[#0B2F5B]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-8 w-8 rounded-full border-2 border-[#D4AF37] bg-[#1F4E79] flex items-center justify-center">
            {/* Leaf icon — mirrors the seal motif */}
            <svg className="h-4 w-4 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 3-11 6 1-3.5 5-5 5-5Z"/>
            </svg>
          </div>
          <span className="text-base font-bold text-white tracking-wide group-hover:text-[#E6C766] transition-colors">
            Fort Valley Rising
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-[#D4AF37] hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-full border border-[#D4AF37] bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#0B2F5B] transition-all hover:bg-[#E6C766] hover:border-[#E6C766] shadow-sm"
          >
            Get Involved
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white/80 hover:text-[#D4AF37] hover:bg-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/30 bg-[#0B2F5B]">
          <div className="space-y-1 px-4 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-white/80 hover:bg-white/10 hover:text-[#D4AF37]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/contact"
                className="block rounded-full bg-[#D4AF37] px-4 py-2 text-center text-sm font-semibold text-[#0B2F5B] hover:bg-[#E6C766]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
