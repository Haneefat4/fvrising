import Link from "next/link";

const footerLinks = {
  about: [
    { href: "/about", label: "Our Vision" },
    { href: "/partnership", label: "FVSU Partnership" },
    { href: "/impact", label: "Economic Impact" },
  ],
  visit: [
    { href: "/experience", label: "Agro-Tourism" },
    { href: "/food-system", label: "Food System" },
    { href: "/contact", label: "Contact Us" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/40 bg-[#0B2F5B]">
      {/* Gold accent line at top */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full border-2 border-[#D4AF37] bg-[#1F4E79] flex items-center justify-center">
                <svg className="h-4 w-4 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 3-11 6 1-3.5 5-5 5-5Z"/>
                </svg>
              </div>
              <div>
                <span className="block text-base font-bold text-white">Fort Valley Rising</span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37]">SPARC 2025</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              A community-focused nonprofit initiative working to expand economic
              opportunity through agro-tourism and sustainable agriculture.
            </p>
          </div>

          {/* About Links */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              About
            </h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Links */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Visit
            </h3>
            <ul className="space-y-3">
              {footerLinks.visit.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="block font-semibold text-white">
                  Jeremy Rosier
                </span>
                <span className="text-xs text-[#D4AF37]/70 uppercase tracking-wider">
                  Founder & Executive Director
                </span>
              </li>
              <li>
                <a
                  href="tel:478-319-2492"
                  className="text-white/60 transition-colors hover:text-[#D4AF37]"
                >
                  478-319-2492
                </a>
              </li>
              <li>
                <a
                  href="mailto:jeremy@fortvalleyrising.org"
                  className="text-white/60 transition-colors hover:text-[#D4AF37]"
                >
                  jeremy@fortvalleyrising.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#D4AF37]/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} Fort Valley Rising. All rights reserved.
            </p>
            <p className="text-xs text-white/40">
              In partnership with the Fort Valley Development Authority
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
