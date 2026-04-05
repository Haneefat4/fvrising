import Link from "next/link";

const stats = [
  { value: "605", label: "Acres of Circular Economy Framework" },
  { value: "210", label: "Acres of Sustainable Agriculture" },
  { value: "60", label: "Acres of Agrovoltaics" },
  { value: "275-375", label: "Projected Jobs by 2035" },
];

const updates = [
  {
    date: "March 2025",
    category: "Milestone",
    categoryColor: "bg-[#D4AF37]/15 text-[#0B2F5B]",
    title: "SPARC 2025 Initiative Officially Launched",
    summary:
      "Fort Valley Rising formally launches under the SPARC 2025 Community Energy & Agriculture Initiative, establishing the 605-acre circular economy framework.",
    href: "/movement",
  },
  {
    date: "February 2025",
    category: "Partnership",
    categoryColor: "bg-[#1F4E79]/10 text-[#1F4E79]",
    title: "Fort Valley State University Partnership Formalized",
    summary:
      "FVSU commits to collaborating on living laboratory creation across agricultural research facilities, creating direct student engagement pathways.",
    href: "/partnership",
  },
  {
    date: "January 2025",
    category: "Planning",
    categoryColor: "bg-[#0B2F5B]/8 text-[#0B2F5B]",
    title: "Agrovoltaics Master Plan Underway",
    summary:
      "Site planning begins for 60 acres of dual-use solar and agriculture, positioning Fort Valley as a model for regenerative energy production.",
    href: "/food-system",
  },
];


const features = [
  {
    title: "Agro-Tourism",
    description:
      "Experience agriculture at scale with guided farm tours, hands-on workshops, and farm-to-table dining at the Railroad Café.",
    href: "/experience",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
  {
    title: "University Partnership",
    description:
      "Collaborating with Fort Valley State University to create living laboratories for agricultural research and student engagement.",
    href: "/partnership",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    ),
  },
  {
    title: "Economic Impact",
    description:
      "Creating locally rooted jobs and small businesses through workforce training, entrepreneurship pathways, and cooperative models.",
    href: "/impact",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 5.28l-5.94 5.94"
        />
      </svg>
    ),
  },
  {
    title: "Sustainable Food System",
    description:
      "A complete local supply chain from field to fork—fruits, vegetables, poultry, beef, dairy, and value-added products.",
    href: "/food-system",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B2F5B] py-24 sm:py-32 lg:pb-44">
        {/* Subtle diagonal gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B2F5B] via-[#0B2F5B] to-[#1F4E79] opacity-90 pointer-events-none" />
        {/* Gold ring decorative element */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full border border-[#D4AF37]/10 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* SPARC badge */}
          <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">SPARC 2025 · Community Energy & Agriculture Initiative</span>
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Fort Valley{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#D4AF37]">Rising</span>
                {/* Underline accent */}
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#E6C766] rounded-full" />
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              A community-focused nonprofit initiative working to expand
              economic opportunity, support workforce development, and encourage
              responsible investment in historically underutilized areas of Fort
              Valley.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4">
              <Link
                href="/experience"
                className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0B2F5B] shadow-lg transition-all hover:bg-[#E6C766] hover:shadow-[#D4AF37]/30 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                Explore Agro-Tourism
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-[#D4AF37]/80 transition-colors hover:text-[#D4AF37]"
              >
                Learn More <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="mx-auto mt-16 flow-root max-w-5xl">
            <div className="relative rounded-2xl border border-[#D4AF37]/20 bg-[#1F4E79]/30 p-1.5 shadow-2xl">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden">
                <svg viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#061829"/>
                      <stop offset="55%" stopColor="#0B2F5B"/>
                      <stop offset="100%" stopColor="#1F4E79"/>
                    </linearGradient>
                    <linearGradient id="heroGround" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1a3d1a"/>
                      <stop offset="100%" stopColor="#0a1a0a"/>
                    </linearGradient>
                    <radialGradient id="heroSunGlow" cx="75%" cy="25%" r="30%">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.15"/>
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0"/>
                    </radialGradient>
                  </defs>
                  {/* Sky */}
                  <rect width="800" height="450" fill="url(#heroSky)"/>
                  <rect width="800" height="450" fill="url(#heroSunGlow)"/>
                  {/* Stars */}
                  {[[50,40],[120,25],[200,55],[280,20],[380,45],[480,30],[560,60],[650,22],[720,48],[160,80],[340,15],[620,35]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="1.2" fill="#D4AF37" fillOpacity={0.2 + (i % 3) * 0.15}/>
                  ))}
                  {/* Sun */}
                  <circle cx="620" cy="90" r="55" fill="#D4AF37" fillOpacity="0.06"/>
                  <circle cx="620" cy="90" r="35" fill="#D4AF37" fillOpacity="0.1"/>
                  <circle cx="620" cy="90" r="20" fill="#D4AF37" fillOpacity="0.85"/>
                  {[0,45,90,135,180,225,270,315].map((a) => {
                    const r = (a * Math.PI) / 180;
                    return <line key={a} x1={620+24*Math.cos(r)} y1={90+24*Math.sin(r)} x2={620+44*Math.cos(r)} y2={90+44*Math.sin(r)} stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round"/>;
                  })}
                  {/* Horizon */}
                  <line x1="0" y1="290" x2="800" y2="290" stroke="#D4AF37" strokeOpacity="0.12" strokeWidth="1"/>
                  {/* Ground */}
                  <rect x="0" y="290" width="800" height="160" fill="url(#heroGround)"/>
                  {/* Crop rows — perspective lines converging at horizon */}
                  {[-60,-20,20,60,100,140,180,220,260,300,340,380,420,460,500,540,580,620,660,700,740,780,820,860].map((x, i) => (
                    <line key={i} x1={x} y1="290" x2={x * 0.55 + 160} y2="450" stroke="#2d6a2d" strokeOpacity="0.35" strokeWidth="1.2"/>
                  ))}
                  {/* Soil texture lines */}
                  <line x1="0" y1="330" x2="800" y2="330" stroke="#1a3d1a" strokeWidth="1" strokeOpacity="0.5"/>
                  <line x1="0" y1="370" x2="800" y2="370" stroke="#1a3d1a" strokeWidth="1" strokeOpacity="0.4"/>
                  {/* Barn / silo complex */}
                  <rect x="480" y="220" width="110" height="70" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  <polygon points="480,220 590,220 535,180" fill="#061829" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>
                  <rect x="510" y="240" width="25" height="50" fill="#0a1c35"/>
                  <rect x="595" y="230" width="32" height="60" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>
                  <ellipse cx="611" cy="230" rx="16" ry="6" fill="#061829"/>
                  <rect x="630" y="245" width="22" height="45" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.15" strokeWidth="1"/>
                  <ellipse cx="641" cy="245" rx="11" ry="5" fill="#061829"/>
                  {/* Trees / windbreak */}
                  {[380,400,420,440].map((x) => (
                    <g key={x}>
                      <rect x={x+4} y="260" width="4" height="30" fill="#1a3d1a"/>
                      <ellipse cx={x+6} cy="255" rx="9" ry="14" fill="#1a4d1a" fillOpacity="0.85"/>
                    </g>
                  ))}
                  {/* Solar panels on horizon */}
                  {[120,200,280].map((x) => (
                    <g key={x}>
                      <rect x={x} y="265" width="55" height="18" rx="2" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1"/>
                      <line x1={x+18} y1="265" x2={x+18} y2="283" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                      <line x1={x+36} y1="265" x2={x+36} y2="283" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                      <line x1={x} y1="274" x2={x+55} y2="274" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                      <rect x={x+22} y="283" width="4" height="10" fill="#1F4E79"/>
                    </g>
                  ))}
                  {/* Gold accent line */}
                  <line x1="0" y1="0" x2="800" y2="0" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="3"/>
                  {/* Label badges */}
                  <rect x="20" y="306" width="168" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="104" y="323" textAnchor="middle" fill="#D4AF37" fillOpacity="0.9" fontSize="11" fontFamily="system-ui" fontWeight="700">Fort Valley, Georgia</text>
                  <rect x="20" y="338" width="212" height="26" rx="13" fill="#1F4E79" fillOpacity="0.55" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  <text x="126" y="355" textAnchor="middle" fill="#D4AF37" fillOpacity="0.75" fontSize="11" fontFamily="system-ui" fontWeight="600">605 Acres · Circular Economy</text>
                  {/* Fort Valley Rising wordmark overlay */}
                  <rect x="240" y="386" width="320" height="46" rx="10" fill="#0B2F5B" fillOpacity="0.8" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  <text x="400" y="415" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="18" fontFamily="system-ui" fontWeight="800" letterSpacing="4">FORT VALLEY RISING</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-[#D4AF37]/20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="text-4xl font-extrabold tracking-tight text-[#D4AF37] sm:text-5xl">
                  {stat.value}
                </dt>
                <div className="mx-auto my-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
                <dd className="text-xs font-medium uppercase tracking-wide text-[#5C5C5C]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#F2F2F2] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Our Pillars</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Building a Sustainable Future
            </h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              Our 605-acre circular economy framework positions Fort Valley to
              become the premier agro-tourism destination in the Southern United
              States.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-7xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-[#D4AF37]/20 transition-all hover:shadow-lg hover:-translate-y-1 hover:ring-[#D4AF37]/50"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2F5B]/8 text-[#1F4E79] group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37] transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-semibold leading-7 text-[#0B2F5B]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5C5C5C]">
                    {feature.description}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#D4AF37] transition-colors hover:text-[#0B2F5B]"
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">What&apos;s Happening</p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
                Latest Updates
              </h2>
              <div className="mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
            </div>
            <Link
              href="/movement"
              className="text-sm font-semibold text-[#1F4E79] hover:text-[#0B2F5B] transition-colors shrink-0"
            >
              View full story →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {updates.map((update) => (
              <Link
                key={update.title}
                href={update.href}
                className="group flex flex-col rounded-2xl border border-[#D4AF37]/20 bg-[#F2F2F2] p-7 transition-all hover:border-[#D4AF37]/50 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${update.categoryColor}`}>
                    {update.category}
                  </span>
                  <span className="text-xs text-[#5C5C5C]">{update.date}</span>
                </div>
                <h3 className="text-base font-semibold text-[#0B2F5B] leading-snug group-hover:text-[#1F4E79] transition-colors">
                  {update.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5C5C] flex-1">
                  {update.summary}
                </p>
                <div className="mt-5 text-sm font-semibold text-[#D4AF37] group-hover:text-[#0B2F5B] transition-colors">
                  Read more →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-24 sm:py-32">
        {/* Decorative circles */}
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        {/* Gold top accent line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Get Involved</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Partner With Us
            </h2>
            <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766]" />
            <p className="mt-6 text-lg leading-8 text-white/70">
              We welcome collaboration with Fort Valley State University, local
              farmers, and community partners to bring this vision to life.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0B2F5B] shadow-lg transition-all hover:bg-[#E6C766] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                Get in Touch
              </Link>
              <Link
                href="/impact"
                className="text-sm font-semibold text-[#D4AF37]/80 transition-colors hover:text-[#D4AF37]"
              >
                See Our Impact <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
