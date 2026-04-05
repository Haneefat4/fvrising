import Link from "next/link";

const researchAreas = [
  {
    title: "Agrovoltaics",
    description:
      "Studying the performance and benefits of dual-use solar and agricultural systems on our 60-acre agrovoltaics fields.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: "Soil Health",
    description:
      "Researching regenerative agriculture practices and soil health improvement through composting and sustainable growing methods.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      </svg>
    ),
  },
  {
    title: "Sustainable Agriculture",
    description:
      "Developing and testing integrated food production systems that maximize efficiency while minimizing environmental impact.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
  },
  {
    title: "Renewable Energy Integration",
    description:
      "Exploring how renewable energy systems can be integrated into agricultural operations to create sustainable food and energy production.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

const fvsuAssets = [
  {
    title: "Working Agricultural Plots",
    description: "Active farmland for hands-on research and teaching.",
  },
  {
    title: "Meat Processing Facilities",
    description: "Professional facilities for research in meat science.",
  },
  {
    title: "Vegetable Wash/Pack Infrastructure",
    description: "Complete post-harvest handling and processing equipment.",
  },
  {
    title: "Reactivated Creamery",
    description: "Dairy processing facility for education and production.",
  },
];

export default function PartnershipPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        {/* Decorative rings */}
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-80 w-80 rounded-full border border-[#D4AF37]/10 pointer-events-none" />
        {/* Gold top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Unlocking FVSU&apos;s Potential
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Fort Valley Rising partners with Fort Valley State University to
              transform agricultural assets into living laboratories for research,
              education, and student engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Living Laboratories Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Living Laboratories
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              FVSU&apos;s agricultural assets become living laboratories where
              agro-tourism visitors are directly exposed to cutting-edge research
              in sustainable agriculture and renewable energy.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-7xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {fvsuAssets.map((asset) => (
                <div
                  key={asset.title}
                  className="rounded-2xl bg-white p-6 text-center"
                >
                  <h3 className="text-lg font-semibold text-[#0B2F5B]">
                    {asset.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5C5C]">{asset.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Research & Innovation
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              Through our partnership, FVSU becomes a regional leader in applied
              agricultural research, expanding awareness and enrollment interest
              across the South.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2">
            {researchAreas.map((area) => (
              <div
                key={area.title}
                className="flex gap-x-6 rounded-2xl bg-white p-8 shadow-sm"
              >
                <div className="flex-shrink-0">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                    {area.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-7 text-[#0B2F5B]">
                    {area.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#5C5C5C]">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-blue-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Scientific & University Impact
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Visitors are introduced to FVSU through direct on-site
                experiences, creating a powerful pipeline for increased student
                engagement, expanded research visibility, and regional
                recognition.
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex gap-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Increased Student Engagement</p>
                    <p className="mt-1 text-blue-200">Hands-on learning attracts prospective students</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Expanded Research Visibility</p>
                    <p className="mt-1 text-blue-200">Showcasing FVSU leadership in ag research</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Regional Recognition</p>
                    <p className="mt-1 text-blue-200">Building reputation across the South</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-[#D4AF37]/20">
                <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="fvsuBg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#061829"/>
                      <stop offset="100%" stopColor="#0B2F5B"/>
                    </linearGradient>
                  </defs>
                  <rect width="400" height="400" fill="url(#fvsuBg)"/>

                  {/* Ground */}
                  <rect x="0" y="310" width="400" height="90" fill="#061829"/>
                  <line x1="0" y1="310" x2="400" y2="310" stroke="#D4AF37" strokeOpacity="0.15" strokeWidth="1"/>
                  {/* Lawn */}
                  <rect x="0" y="300" width="400" height="12" fill="#1a3d1a" fillOpacity="0.7"/>

                  {/* Main building */}
                  <rect x="80" y="150" width="240" height="150" fill="#0d2a4a" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  {/* Pediment / top */}
                  <polygon points="60,150 200,90 340,150" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1.5"/>
                  {/* Pediment gold accent */}
                  <line x1="60" y1="150" x2="340" y2="150" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="2"/>

                  {/* Columns */}
                  {[105, 143, 181, 219, 257, 295].map((x) => (
                    <g key={x}>
                      <rect x={x} y="148" width="12" height="155" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="0.5"/>
                      {/* Column base */}
                      <rect x={x - 2} y="300" width="16" height="8" rx="1" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="0.5"/>
                      {/* Column cap */}
                      <rect x={x - 2} y="144" width="16" height="6" rx="1" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="0.5"/>
                    </g>
                  ))}

                  {/* Building base */}
                  <rect x="70" y="297" width="260" height="8" rx="1" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <rect x="65" y="302" width="270" height="6" rx="1" fill="#0d2a4a" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>

                  {/* FVSU sign */}
                  <rect x="140" y="165" width="120" height="32" rx="3" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1"/>
                  <text x="200" y="180" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="15" fontFamily="system-ui" fontWeight="900" letterSpacing="2">FVSU</text>
                  <text x="200" y="194" textAnchor="middle" fill="#D4AF37" fillOpacity="0.55" fontSize="9" fontFamily="system-ui" letterSpacing="1">Fort Valley State University</text>

                  {/* Windows on building */}
                  {[100, 150, 250, 300].map((x) => (
                    <rect key={x} x={x} y="220" width="28" height="40" rx="2" fill="#D4AF37" fillOpacity="0.05" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  ))}
                  {/* Central double door */}
                  <rect x="174" y="245" width="52" height="58" rx="2" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <rect x="178" y="249" width="21" height="38" rx="1" fill="#D4AF37" fillOpacity="0.06"/>
                  <rect x="201" y="249" width="21" height="38" rx="1" fill="#D4AF37" fillOpacity="0.06"/>
                  <path d="M174 245 Q200 228 226 245" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1" fill="none"/>

                  {/* Pathway */}
                  <rect x="188" y="306" width="24" height="55" fill="#1F4E79" fillOpacity="0.3"/>

                  {/* Trees flanking building */}
                  <g>
                    <rect x="38" y="240" width="6" height="60" fill="#1a3d1a"/>
                    <ellipse cx="41" cy="232" rx="18" ry="24" fill="#1a4d1a" fillOpacity="0.85"/>
                    <ellipse cx="41" cy="218" rx="13" ry="18" fill="#1a5a1a" fillOpacity="0.7"/>
                  </g>
                  <g>
                    <rect x="356" y="240" width="6" height="60" fill="#1a3d1a"/>
                    <ellipse cx="359" cy="232" rx="18" ry="24" fill="#1a4d1a" fillOpacity="0.85"/>
                    <ellipse cx="359" cy="218" rx="13" ry="18" fill="#1a5a1a" fillOpacity="0.7"/>
                  </g>

                  {/* Stars */}
                  {[[30,30],[370,25],[50,60],[340,55]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="1.5" fill="#D4AF37" fillOpacity="0.3"/>
                  ))}

                  {/* Gold top accent */}
                  <line x1="0" y1="0" x2="400" y2="0" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="3"/>

                  <rect x="80" y="346" width="240" height="36" rx="18" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="200" y="360" textAnchor="middle" fill="#D4AF37" fillOpacity="0.9" fontSize="10" fontFamily="system-ui" fontWeight="700">Fort Valley State University</text>
                  <text x="200" y="374" textAnchor="middle" fill="#D4AF37" fillOpacity="0.55" fontSize="9" fontFamily="system-ui">Research &amp; Education Partner</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Join Our Partnership
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              We welcome the opportunity to discuss pilot projects and next steps
              with FVSU leadership and community partners.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0B2F5B] shadow-sm transition-colors hover:bg-[#E6C766]"
              >
                Contact Us About Partnership
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
