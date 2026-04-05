"use client";

import Link from "next/link";
import { useState } from "react";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="relative border-b border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2.5">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 text-center text-sm">
        {/* Pulse dot */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
        </span>
        <span className="font-semibold text-[#0B2F5B]">Initiative Active</span>
        <span className="hidden text-[#0B2F5B]/50 sm:inline">·</span>
        <span className="hidden text-[#0B2F5B]/70 sm:inline">SPARC 2025 · Phase 1 Underway — Fort Valley, Georgia</span>
        <Link
          href="/movement"
          className="ml-1 font-semibold text-[#1F4E79] underline underline-offset-2 hover:text-[#0B2F5B] transition-colors"
        >
          Follow the Movement →
        </Link>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#0B2F5B]/40 hover:text-[#0B2F5B] transition-colors"
        aria-label="Dismiss"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
