import Link from "next/link";

const visionPoints = [
  {
    title: "Economic Opportunity",
    description:
      "Expand economic opportunity through sustainable agriculture and agro-tourism, creating locally rooted jobs and small businesses.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 5.28l-5.94 5.94" />
      </svg>
    ),
  },
  {
    title: "Workforce Development",
    description:
      "Support workforce development through hands-on training, apprenticeships, and partnerships with educational institutions.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.499 5.221c-.51.232-1.065.484-1.658.813m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    title: "Responsible Investment",
    description:
      "Encourage responsible investment in historically underutilized areas, activating land and infrastructure for community benefit.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75v.75m-5.25-.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    title: "Community First",
    description:
      "Design all initiatives to benefit residents first through workforce training, entrepreneurship pathways, and long-term economic participation.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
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
              About Fort Valley Rising
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              A community-focused nonprofit initiative working in partnership with
              the Fort Valley Development Authority to expand economic opportunity
              and build a sustainable future.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Our Vision
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              To position Fort Valley as the premier agro-tourism destination
              in the Southern United States while creating economic opportunity
              and preserving the community&apos;s historical character.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-7xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {visionPoints.map((point) => (
                <div key={point.title} className="flex gap-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2F5B]/10 text-[#1F4E79]">
                      {point.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-7 text-[#0B2F5B]">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-[#5C5C5C]">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
                The 605-Acre Framework
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
                Our circular economy framework creates an integrated system
                connecting agriculture, energy, education, and economic
                development in a sustainable model.
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex items-center gap-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2F5B]/10 text-[#1F4E79] font-bold text-lg">
                    210
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2F5B]">Acres of Sustainable Agriculture</p>
                    <p className="text-sm text-[#5C5C5C]">Market gardens, livestock, composting, and mushroom cultivation</p>
                  </div>
                </div>
                <div className="flex items-center gap-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700 font-bold text-lg">
                    60
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2F5B]">Acres of Agrovoltaics</p>
                    <p className="text-sm text-[#5C5C5C]">Dual-use solar and agriculture generating renewable energy</p>
                  </div>
                </div>
                <div className="flex items-center gap-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-800 font-bold text-lg">
                    ∞
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2F5B]">Circular Economy</p>
                    <p className="text-sm text-[#5C5C5C]">Recirculating capital through cooperative models</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0B2F5B] border border-[#D4AF37]/20">
                <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="aboutBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#061829"/>
                      <stop offset="100%" stopColor="#0B2F5B"/>
                    </linearGradient>
                  </defs>
                  <rect width="480" height="360" fill="url(#aboutBg)"/>

                  {/* Circular economy ring */}
                  <circle cx="240" cy="180" r="110" stroke="#D4AF37" strokeOpacity="0.15" strokeWidth="1" fill="none"/>
                  <circle cx="240" cy="180" r="85" stroke="#D4AF37" strokeOpacity="0.1" strokeWidth="1" fill="none" strokeDasharray="4 4"/>

                  {/* Circular arrows path — arc segments */}
                  {/* Top arc (Production → Processing) */}
                  <path d="M 155 120 A 110 110 0 0 1 325 120" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="2" fill="none"/>
                  <polygon points="325,120 313,108 320,125" fill="#D4AF37" fillOpacity="0.7"/>
                  {/* Right arc (Processing → Retail) */}
                  <path d="M 340 160 A 110 110 0 0 1 270 285" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="2" fill="none"/>
                  <polygon points="270,285 258,274 275,276" fill="#D4AF37" fillOpacity="0.7"/>
                  {/* Bottom-left arc (Retail → Production) */}
                  <path d="M 210 285 A 110 110 0 0 1 140 160" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="2" fill="none"/>
                  <polygon points="140,160 128,170 145,165" fill="#D4AF37" fillOpacity="0.7"/>

                  {/* Node 1: Production (top-left) */}
                  <circle cx="165" cy="108" r="44" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5"/>
                  <circle cx="165" cy="108" r="38" fill="#1F4E79"/>
                  {/* Plant icon */}
                  <path d="M165 125 L165 96" stroke="#D4AF37" strokeOpacity="0.9" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M165 105 Q155 98 158 88 Q168 91 165 105" fill="#D4AF37" fillOpacity="0.7"/>
                  <path d="M165 112 Q175 105 172 95 Q162 98 165 112" fill="#D4AF37" fillOpacity="0.5"/>
                  <text x="165" y="136" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="11" fontFamily="system-ui" fontWeight="800">Production</text>
                  <text x="165" y="150" textAnchor="middle" fill="white" fillOpacity="0.5" fontSize="9.5" fontFamily="system-ui">210 Acres</text>

                  {/* Node 2: Processing (top-right) */}
                  <circle cx="315" cy="108" r="44" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5"/>
                  <circle cx="315" cy="108" r="38" fill="#1F4E79"/>
                  {/* Gear icon */}
                  <circle cx="315" cy="106" r="12" fill="none" stroke="#D4AF37" strokeOpacity="0.8" strokeWidth="2"/>
                  <circle cx="315" cy="106" r="5" fill="#D4AF37" fillOpacity="0.6"/>
                  {[0,60,120,180,240,300].map((a) => {
                    const rad = (a * Math.PI) / 180;
                    return <rect key={a} x={315 + 13*Math.cos(rad) - 2} y={106 + 13*Math.sin(rad) - 3} width="4" height="6" rx="1" fill="#D4AF37" fillOpacity="0.7" transform={`rotate(${a},${315 + 13*Math.cos(rad)},${106 + 13*Math.sin(rad)})`}/>;
                  })}
                  <text x="315" y="136" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="11" fontFamily="system-ui" fontWeight="800">Processing</text>
                  <text x="315" y="150" textAnchor="middle" fill="white" fillOpacity="0.5" fontSize="9.5" fontFamily="system-ui">Value-Added</text>

                  {/* Node 3: Retail (bottom-center) */}
                  <circle cx="240" cy="268" r="44" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5"/>
                  <circle cx="240" cy="268" r="38" fill="#1F4E79"/>
                  {/* Store icon */}
                  <rect x="226" y="262" width="28" height="18" rx="2" fill="#D4AF37" fillOpacity="0.25" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1"/>
                  <path d="M222 262 L240 252 L258 262" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="1.5" fill="none"/>
                  <rect x="234" y="268" width="12" height="12" rx="1" fill="#D4AF37" fillOpacity="0.5"/>
                  <text x="240" y="296" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="11" fontFamily="system-ui" fontWeight="800">Retail</text>
                  <text x="240" y="310" textAnchor="middle" fill="white" fillOpacity="0.5" fontSize="9.5" fontFamily="system-ui">Store · Café · Market</text>

                  {/* Center badge */}
                  <circle cx="240" cy="180" r="30" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5"/>
                  <text x="240" y="175" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="11" fontFamily="system-ui" fontWeight="900">605</text>
                  <text x="240" y="188" textAnchor="middle" fill="#D4AF37" fillOpacity="0.7" fontSize="8" fontFamily="system-ui" fontWeight="600">Acres</text>

                  {/* Bottom tag */}
                  <rect x="100" y="322" width="280" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="240" y="339" textAnchor="middle" fill="#D4AF37" fillOpacity="0.9" fontSize="10.5" fontFamily="system-ui" fontWeight="700">The 605-Acre Framework · SPARC 2025</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Partners
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Working together with local organizations to create lasting
              economic impact.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-8 backdrop-blur">
              <div className="flex items-center gap-x-4">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75v.75m-5.25-.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Fort Valley Development Authority</h3>
                </div>
              </div>
              <p className="mt-4 text-white/70 leading-relaxed">
                Our primary partner in expanding economic opportunity and
                encouraging responsible investment in historically underutilized
                areas of Fort Valley.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-8 backdrop-blur">
              <div className="flex items-center gap-x-4">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.499 5.221c-.51.232-1.065.484-1.658.813m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Fort Valley State University</h3>
                </div>
              </div>
              <p className="mt-4 text-white/70 leading-relaxed">
                Collaborating to unlock FVSU&apos;s agricultural assets and create
                living laboratories for research, education, and student engagement.
              </p>
              <div className="mt-6">
                <Link href="/partnership" className="font-medium text-[#D4AF37]/80 hover:text-[#D4AF37] transition-colors">
                  Learn about our partnership →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
