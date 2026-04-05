import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Movement | Fort Valley Rising",
  description:
    "Follow the story of Fort Valley Rising — an active community initiative transforming Fort Valley, Georgia through sustainable agriculture, agro-tourism, and economic empowerment.",
};

const phases = [
  {
    phase: "Phase 1",
    years: "2024–2025",
    label: "Foundation & Planning",
    status: "active",
    description:
      "Establishing the organizational framework, securing partnerships with Fort Valley State University and the Fort Valley Development Authority, completing site assessments, and launching SPARC 2025.",
    milestones: [
      "Fort Valley Rising nonprofit formed",
      "605-acre circular economy framework designed",
      "FVSU partnership formalized",
      "SPARC 2025 initiative launched",
      "Agrovoltaics master plan initiated",
    ],
  },
  {
    phase: "Phase 2",
    years: "2025–2027",
    label: "Build & Activate",
    status: "upcoming",
    description:
      "Breaking ground on core infrastructure — sustainable agriculture plots, processing facilities, agrovoltaic installations, and the Railroad Café agro-tourism destination.",
    milestones: [
      "Market garden and livestock operations begin",
      "Processing and value-added facility construction",
      "60-acre agrovoltaics installation",
      "Railroad Café grand opening",
      "First cohort of workforce training graduates",
    ],
  },
  {
    phase: "Phase 3",
    years: "2027–2030",
    label: "Scale & Sustain",
    status: "future",
    description:
      "Scaling operations to full capacity, expanding the cooperative model, reaching 275–375 projected jobs, and positioning Fort Valley as the premier agro-tourism destination in the Southern United States.",
    milestones: [
      "Full 210-acre sustainable agriculture in operation",
      "275–375 locally rooted jobs created",
      "Regional food distribution network established",
      "FVSU living laboratory fully operational",
      "Model exported to peer communities",
    ],
  },
];

const people = [
  {
    name: "Jeremy Rosier",
    title: "Founder & Executive Director",
    bio: "Jeremy is the visionary behind Fort Valley Rising, bringing years of community development experience and a deep commitment to economic justice in Fort Valley, Georgia.",
    contact: "jeremy@fortvalleyrising.org",
    phone: "478-319-2492",
  },
  {
    name: "Fort Valley Development Authority",
    title: "Primary Institutional Partner",
    bio: "The FVDA serves as the anchor institutional partner, providing access to land, infrastructure, and government-sector relationships to move the initiative forward.",
    contact: null,
    phone: null,
  },
  {
    name: "Fort Valley State University",
    title: "Academic & Research Partner",
    bio: "FVSU unlocks its agricultural research assets, land, and student body to create living laboratories — bridging academic knowledge with community-scale practice.",
    contact: null,
    phone: null,
  },
];

const groundUpdates = [
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    date: "March 2025",
    title: "SPARC 2025 Officially Launched",
    body: "The Community Energy & Agriculture Initiative is formally underway. The 605-acre framework has been adopted and community outreach has begun.",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    ),
    date: "February 2025",
    title: "FVSU Partnership Agreement Signed",
    body: "Fort Valley State University has committed to an ongoing research and living-laboratory partnership, opening access to university-managed agricultural land.",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    date: "January 2025",
    title: "Agrovoltaics Site Assessment Begins",
    body: "Engineers and agricultural specialists have begun evaluating the 60-acre agrovoltaics footprint for dual-use solar and crop production integration.",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    date: "December 2024",
    title: "Community Listening Sessions Held",
    body: "Three community listening sessions gathered input from Fort Valley residents, farmers, and local business owners on priorities for the initiative.",
  },
];

export default function MovementPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-24 sm:py-32">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-96 w-96 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Status badge */}
          <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Phase 1 Active · SPARC 2025</span>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              A Movement{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#D4AF37]">in Motion</span>
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#E6C766] rounded-full" />
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Fort Valley Rising is not a future plan — it is an active initiative reshaping the economic and agricultural landscape of Fort Valley, Georgia, right now. Here is the story as it unfolds.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0B2F5B] shadow-lg transition-all hover:bg-[#E6C766]"
              >
                Join the Movement
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-[#D4AF37]/80 transition-colors hover:text-[#D4AF37]"
              >
                Our Vision →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">How It Started</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">The Origin Story</h2>
            <div className="mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />

            <div className="mt-10 space-y-6 text-base leading-8 text-[#333333]">
              <p>
                Fort Valley Rising was born out of a straightforward observation: Fort Valley, Georgia sits at the center of one of the most agriculturally rich regions in the country, yet its residents have historically been excluded from the economic value that land produces.
              </p>
              <p>
                Jeremy Rosier, Founder and Executive Director, set out to change that by building a comprehensive circular economy framework on 605 acres — a model that puts community benefit first, creates locally rooted jobs, and uses the land as both a productive asset and an educational resource.
              </p>
              <p>
                The initiative gained institutional momentum when the <strong>Fort Valley Development Authority</strong> became the primary anchor partner, and <strong>Fort Valley State University</strong> committed to transforming its agricultural research facilities into living laboratories available to the community. Together, these partnerships form the backbone of everything Fort Valley Rising is building.
              </p>
              <p>
                In 2025, the initiative was formalized under the <strong>SPARC 2025</strong> (Sustainable Prosperity, Agriculture, Resilience, and Community) umbrella — and the work began in earnest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase Timeline */}
      <section className="bg-[#F2F2F2] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Roadmap</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">Three-Phase Plan</h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {phases.map((p) => (
              <div
                key={p.phase}
                className={`relative rounded-2xl p-8 ${
                  p.status === "active"
                    ? "bg-[#0B2F5B] ring-2 ring-[#D4AF37]"
                    : "bg-white ring-1 ring-[#D4AF37]/20"
                }`}
              >
                {p.status === "active" && (
                  <div className="absolute -top-3 left-8 flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-0.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B2F5B] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0B2F5B]" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B2F5B]">Active Now</span>
                  </div>
                )}

                <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${p.status === "active" ? "text-[#D4AF37]" : "text-[#D4AF37]"}`}>
                  {p.phase}
                </div>
                <div className={`text-2xl font-extrabold tracking-tight mb-1 ${p.status === "active" ? "text-white" : "text-[#0B2F5B]"}`}>
                  {p.label}
                </div>
                <div className={`text-sm mb-4 ${p.status === "active" ? "text-[#D4AF37]/80" : "text-[#5C5C5C]"}`}>
                  {p.years}
                </div>
                <p className={`text-sm leading-relaxed mb-6 ${p.status === "active" ? "text-white/70" : "text-[#5C5C5C]"}`}>
                  {p.description}
                </p>
                <ul className="space-y-2">
                  {p.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm">
                      <svg
                        className={`mt-0.5 h-4 w-4 shrink-0 ${p.status === "active" ? "text-[#D4AF37]" : "text-[#D4AF37]/60"}`}
                        viewBox="0 0 20 20" fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      <span className={p.status === "active" ? "text-white/80" : "text-[#333333]"}>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* On the Ground — Updates */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Live Updates</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">On the Ground</h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
            <p className="mt-6 text-[#5C5C5C]">What has happened and what is actively underway right now.</p>
          </div>

          <div className="relative mx-auto max-w-2xl">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#D4AF37]/20" />

            <div className="space-y-10">
              {groundUpdates.map((update, i) => (
                <div key={i} className="relative flex gap-6">
                  {/* Icon circle */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B2F5B] text-[#D4AF37] ring-4 ring-white">
                    {update.icon}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">{update.date}</div>
                    <h3 className="text-base font-semibold text-[#0B2F5B]">{update.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">{update.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who's Involved */}
      <section className="bg-[#F2F2F2] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">The Team</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">Who&apos;s Involved</h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {people.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl bg-white p-8 ring-1 ring-[#D4AF37]/20"
              >
                <div className="mb-4 h-12 w-12 rounded-full bg-[#0B2F5B] flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                  {person.name.charAt(0)}
                </div>
                <h3 className="text-base font-semibold text-[#0B2F5B]">{person.name}</h3>
                <p className="text-xs font-medium uppercase tracking-wider text-[#D4AF37] mt-0.5 mb-3">{person.title}</p>
                <p className="text-sm leading-relaxed text-[#5C5C5C]">{person.bio}</p>
                {person.contact && (
                  <div className="mt-4 space-y-1">
                    <a href={`tel:${person.phone}`} className="block text-sm text-[#1F4E79] hover:text-[#D4AF37] transition-colors">{person.phone}</a>
                    <a href={`mailto:${person.contact}`} className="block text-sm text-[#1F4E79] hover:text-[#D4AF37] transition-colors">{person.contact}</a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Movement CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-24 sm:py-32">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full border border-[#D4AF37]/10 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Take Action</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Join the Movement</h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
            <p className="mt-6 text-lg leading-8 text-white/70">
              Whether you are a farmer, investor, educator, or community member — there is a role for you in Fort Valley Rising. Reach out to learn how you can be part of what is being built.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0B2F5B] shadow-lg transition-all hover:bg-[#E6C766]"
              >
                Get Involved
              </Link>
              <Link
                href="/partnership"
                className="text-sm font-semibold text-[#D4AF37]/80 transition-colors hover:text-[#D4AF37]"
              >
                See Our Partners →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
