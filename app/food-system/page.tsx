import Link from "next/link";

const productionSectors = [
  {
    title: "Fruits & Vegetables",
    description: "Market gardens producing fresh, seasonal produce",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      </svg>
    ),
  },
  {
    title: "Poultry & Beef",
    description: "Locally raised livestock operations",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06 1.06l1.591-1.591a.75.75 0 00-1.061-1.06l-1.59 1.591z" />
      </svg>
    ),
  },
  {
    title: "Dairy, Cheese & Ice Cream",
    description: "Fresh dairy products from the reactivated FVSU creamery",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: "Smoked Meats",
    description: "Ham, bacon, and sausage production",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: "Bread & Baked Goods",
    description: "Artisan breads from the cooperative kitchen",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.477m13.5 0c-.809.043-1.61.103-2.405.189M18.75 4.97c.809.043 1.61.103 2.405.189M8.25 4.97A48.416 48.416 0 0112 4.5c2.291 0 4.545.16 6.75.477M8.25 4.97c.809-.043 1.61-.103 2.405-.189" />
      </svg>
    ),
  },
  {
    title: "Mushrooms",
    description: "Specialty mushroom cultivation and value-added products",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z" />
      </svg>
    ),
  },
];

const processingCapabilities = [
  {
    title: "Meat Processing",
    description: "Professional facilities for butchering, smoking, and curing",
  },
  {
    title: "Dairy/Creamery",
    description: "Cheese-making and ice cream production at FVSU's reactivated creamery",
  },
  {
    title: "Wash/Pack",
    description: "Complete post-harvest handling for vegetables",
  },
  {
    title: "Co-op Kitchen",
    description: "Shared facility for value-added product development",
  },
];

const retailChannels = [
  {
    title: "Farm Store",
    description: "Direct sales of fresh produce, meats, dairy, and value-added products",
  },
  {
    title: "Garden Center",
    description: "Seeds, tools, soil, and starter plants for home gardeners",
  },
  {
    title: "Local Markets",
    description: "Partnerships with local grocery stores and farmers markets",
  },
  {
    title: "Railroad Café",
    description: "Farm-to-table dining featuring our products",
  },
];

export default function FoodSystemPage() {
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
              Full Local Food Supply Chain
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              An integrated food and energy system that establishes a complete
              local supply chain—from field to fork—while driving job creation
              and long-term economic resilience.
            </p>
          </div>
        </div>
      </section>

      {/* Circular Economy Framework */}
      <section className="bg-[#0B2F5B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              Circular Economy Framework
            </div>
            <p className="mt-4 text-white/50 text-sm max-w-xl mx-auto">
              A closed-loop system where value stays in the community — from field to fork and back again
            </p>
          </div>

          {/* Three Stages */}
          <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Connecting line (desktop) */}
            <div className="absolute top-10 left-[20%] right-[20%] hidden h-px bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37]/60 to-[#D4AF37]/30 sm:block" />

            {/* Stage 1: Production */}
            <div className="relative rounded-2xl border border-[#D4AF37]/20 bg-white/5 p-8 text-center backdrop-blur hover:border-[#D4AF37]/50 transition-colors">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-black text-[#0B2F5B]">01</span>
              </div>
              <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 0A8.25 8.25 0 1 1 3.75 12M12 5.25A8.25 8.25 0 0 1 20.25 12M12 5.25V3m0 0H9.75M12 3h2.25" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#D4AF37]">Production</h3>
              <p className="mt-2 text-5xl font-black text-white leading-none">210</p>
              <p className="text-sm font-medium text-[#D4AF37]/70 uppercase tracking-wider">Acres</p>
              <p className="mt-3 text-sm text-white/50">Sustainable agriculture delivering fresh, local food</p>
              <div className="mt-4 space-y-1.5 text-left">
                {["Fruits & Vegetables", "Livestock & Dairy", "Specialty Crops"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white/40">
                    <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D4AF37]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 2: Processing */}
            <div className="relative rounded-2xl border border-[#D4AF37]/20 bg-white/5 p-8 text-center backdrop-blur hover:border-[#D4AF37]/50 transition-colors">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-black text-[#0B2F5B]">02</span>
              </div>
              <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#D4AF37]">Processing</h3>
              <p className="mt-2 text-lg font-bold text-white leading-tight">Value-Added<br/>Facilities</p>
              <p className="mt-3 text-sm text-white/50">Transforming raw product into shelf-ready goods</p>
              <div className="mt-4 space-y-1.5 text-left">
                {["Meat Processing & Curing", "Creamery & Cheese", "Co-op Kitchen"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white/40">
                    <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D4AF37]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 3: Retail */}
            <div className="relative rounded-2xl border border-[#D4AF37]/20 bg-white/5 p-8 text-center backdrop-blur hover:border-[#D4AF37]/50 transition-colors">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-black text-[#0B2F5B]">03</span>
              </div>
              <div className="mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.35m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016 2.993 2.993 0 0 0 2.25-1.016 3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#D4AF37]">Retail</h3>
              <p className="mt-2 text-lg font-bold text-white leading-tight">Farm Store,<br/>Café & Markets</p>
              <p className="mt-3 text-sm text-white/50">Community-facing channels keeping value local</p>
              <div className="mt-4 space-y-1.5 text-left">
                {["On-site Farm Store", "Railroad Café", "Local Markets"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white/40">
                    <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D4AF37]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom circular loop note */}
          <div className="mt-12 flex items-center justify-center gap-3 text-sm text-white/30">
            <div className="h-px w-16 bg-white/10" />
            <svg className="h-4 w-4 text-[#D4AF37]/40" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            <span>Profits recirculate locally — building lasting community wealth</span>
            <div className="h-px w-16 bg-white/10" />
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Production
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              Our 210 acres of sustainable agriculture produce a diverse range
              of high-quality food products.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {productionSectors.map((sector) => (
              <div
                key={sector.title}
                className="rounded-2xl bg-white p-8"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2F5B]/10 text-[#1F4E79]">
                  {sector.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#0B2F5B]">
                  {sector.title}
                </h3>
                <p className="mt-2 text-[#5C5C5C]">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processing Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
                Processing & Value-Added
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
                Professional facilities transform raw products into
                value-added goods, extending shelf life and increasing economic
                returns.
              </p>
              <div className="mt-8 space-y-6">
                {processingCapabilities.map((cap) => (
                  <div key={cap.title} className="flex gap-x-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0B2F5B]">{cap.title}</h3>
                      <p className="mt-1 text-sm text-[#5C5C5C]">{cap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0B2F5B] border border-[#D4AF37]/20">
                <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="procBg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B2F5B"/>
                      <stop offset="100%" stopColor="#061829"/>
                    </linearGradient>
                    <linearGradient id="beltGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3"/>
                      <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.6"/>
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.3"/>
                    </linearGradient>
                  </defs>
                  <rect width="480" height="360" fill="url(#procBg)"/>

                  {/* Floor */}
                  <rect x="0" y="300" width="480" height="60" fill="#061829"/>
                  <line x1="0" y1="300" x2="480" y2="300" stroke="#D4AF37" strokeOpacity="0.15" strokeWidth="1"/>

                  {/* Building structure — back wall */}
                  <rect x="40" y="60" width="400" height="240" fill="#0f3460" rx="4"/>
                  <rect x="40" y="60" width="400" height="4" fill="#D4AF37" fillOpacity="0.4"/>

                  {/* Large processing unit — left */}
                  <rect x="70" y="140" width="80" height="130" fill="#1F4E79" rx="6" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <rect x="80" y="155" width="60" height="40" fill="#0B2F5B" rx="3"/>
                  <circle cx="110" cy="205" r="18" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.5" strokeWidth="1.5"/>
                  <circle cx="110" cy="205" r="10" fill="#1F4E79"/>
                  <circle cx="110" cy="205" r="4" fill="#D4AF37" fillOpacity="0.6"/>
                  {/* Pipe from left unit */}
                  <rect x="150" y="185" width="30" height="8" fill="#D4AF37" fillOpacity="0.4" rx="2"/>

                  {/* Conveyor belt */}
                  <rect x="180" y="188" width="130" height="10" fill="url(#beltGrad)" rx="3"/>
                  {/* Belt tick marks */}
                  {[195, 215, 235, 255, 275, 295].map((x) => (
                    <line key={x} x1={x} y1="188" x2={x} y2="198" stroke="#0B2F5B" strokeWidth="1.5"/>
                  ))}
                  {/* Items on belt */}
                  <rect x="195" y="178" width="18" height="10" rx="2" fill="#D4AF37" fillOpacity="0.7"/>
                  <rect x="232" y="178" width="18" height="10" rx="2" fill="#D4AF37" fillOpacity="0.5"/>
                  <rect x="269" y="178" width="18" height="10" rx="2" fill="#D4AF37" fillOpacity="0.7"/>

                  {/* Large processing unit — right */}
                  <rect x="330" y="120" width="90" height="150" fill="#1F4E79" rx="6" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <rect x="342" y="135" width="66" height="50" fill="#0B2F5B" rx="3"/>
                  {/* Gauge circles */}
                  <circle cx="365" cy="210" r="12" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1"/>
                  <circle cx="395" cy="210" r="12" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1"/>
                  <circle cx="365" cy="210" r="5" fill="#D4AF37" fillOpacity="0.5"/>
                  <circle cx="395" cy="210" r="5" fill="#D4AF37" fillOpacity="0.5"/>
                  {/* Pipe to belt */}
                  <rect x="310" y="185" width="20" height="8" fill="#D4AF37" fillOpacity="0.4" rx="2"/>

                  {/* Steam/vapor pipes top */}
                  <rect x="90" y="60" width="8" height="40" fill="#1F4E79" rx="2"/>
                  <rect x="350" y="60" width="8" height="40" fill="#1F4E79" rx="2"/>
                  <ellipse cx="94" cy="55" rx="12" ry="6" fill="#D4AF37" fillOpacity="0.08"/>
                  <ellipse cx="354" cy="50" rx="10" ry="8" fill="#D4AF37" fillOpacity="0.06"/>

                  {/* Labels */}
                  <rect x="65" y="258" width="90" height="20" rx="3" fill="#D4AF37" fillOpacity="0.12"/>
                  <text x="110" y="272" textAnchor="middle" fill="#D4AF37" fillOpacity="0.85" fontSize="11" fontFamily="system-ui" fontWeight="700">Meat Processing</text>
                  <rect x="325" y="258" width="100" height="20" rx="3" fill="#D4AF37" fillOpacity="0.12"/>
                  <text x="375" y="272" textAnchor="middle" fill="#D4AF37" fillOpacity="0.85" fontSize="11" fontFamily="system-ui" fontWeight="700">Creamery &amp; Dairy</text>

                  {/* Bottom badge */}
                  <rect x="130" y="316" width="220" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="240" y="333" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="12" fontFamily="system-ui" fontWeight="700">Value-Added Processing Facilities</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Retail Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Retail & Distribution
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Multiple channels ensure our products reach the community while
              keeping money circulating locally.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2">
            {retailChannels.map((channel) => (
              <div
                key={channel.title}
                className="flex gap-x-6 rounded-2xl bg-[#1F4E79] p-8"
              >
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#D4AF37]">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a8.25 8.25 0 0115.9-2.65c.318.33.594.67.829 1.018a8.287 8.287 0 011.53 3.148M2.36 9.35l4.25 4.25m10.1-4.25l-4.25 4.25" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {channel.title}
                  </h3>
                  <p className="mt-2 text-white/50">{channel.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy Integration Section */}
      <section className="bg-amber-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                Renewable Energy
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
                Agrovoltaics Integration
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
                Our 60 acres of agrovoltaics fields demonstrate how renewable
                energy generation and agriculture can coexist, creating
                additional revenue streams while supporting sustainable food
                production.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Dual-use solar panels that allow crops to grow underneath",
                  "Clean energy powering processing and cold storage",
                  "Research partnership with FVSU on agrovoltaics performance",
                  "Educational tours showcasing the technology",
                  "Reduced carbon footprint for the entire supply chain",
                ].map((item) => (
                  <li key={item} className="flex gap-x-3 text-[#333333]">
                    <svg className="h-6 w-5 flex-none text-amber-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#D4AF37]/20">
                <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="agroSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B2F5B"/>
                      <stop offset="60%" stopColor="#1F4E79"/>
                      <stop offset="100%" stopColor="#2a6496"/>
                    </linearGradient>
                    <linearGradient id="agroGround" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1a3d1a"/>
                      <stop offset="100%" stopColor="#0d2214"/>
                    </linearGradient>
                    <linearGradient id="sunGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  {/* Sky */}
                  <rect width="480" height="360" fill="url(#agroSky)"/>
                  {/* Ground */}
                  <rect x="0" y="240" width="480" height="120" fill="url(#agroGround)"/>
                  <line x1="0" y1="240" x2="480" y2="240" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>

                  {/* Sun */}
                  <circle cx="400" cy="60" r="50" fill="#D4AF37" fillOpacity="0.07"/>
                  <circle cx="400" cy="60" r="32" fill="#D4AF37" fillOpacity="0.12"/>
                  <circle cx="400" cy="60" r="18" fill="#D4AF37" fillOpacity="0.9"/>
                  {/* Sun rays */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    return (
                      <line
                        key={angle}
                        x1={400 + 22 * Math.cos(rad)}
                        y1={60 + 22 * Math.sin(rad)}
                        x2={400 + 42 * Math.cos(rad)}
                        y2={60 + 42 * Math.sin(rad)}
                        stroke="#D4AF37"
                        strokeOpacity="0.5"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* Solar panel structures — 3 panels */}
                  {[60, 175, 290].map((x) => (
                    <g key={x}>
                      {/* Post */}
                      <rect x={x + 34} y={160} width="6" height="80" fill="#1F4E79" rx="1"/>
                      {/* Panel frame */}
                      <rect x={x} y={100} width="74" height="48" rx="4" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.5"/>
                      {/* Panel cells */}
                      <line x1={x + 24} y1="100" x2={x + 24} y2="148" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                      <line x1={x + 49} y1="100" x2={x + 49} y2="148" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                      <line x1={x} y1="124" x2={x + 74} y2="124" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                      {/* Reflection glint */}
                      <rect x={x + 4} y="104" width="16" height="6" rx="1" fill="#D4AF37" fillOpacity="0.25"/>
                    </g>
                  ))}

                  {/* Crop rows on ground (below panels) */}
                  {[70, 100, 130, 160, 190, 220, 250, 280, 310, 340, 370, 400].map((x) => (
                    <g key={x}>
                      <line x1={x} y1="240" x2={x} y2="310" stroke="#2d6a2d" strokeOpacity="0.6" strokeWidth="1.5"/>
                      {/* Leaf shapes */}
                      <ellipse cx={x} cy="255" rx="6" ry="4" fill="#2d6a2d" fillOpacity="0.8"/>
                      <ellipse cx={x} cy="270" rx="5" ry="3.5" fill="#3a7a3a" fillOpacity="0.8"/>
                      <ellipse cx={x} cy="284" rx="4" ry="3" fill="#2d6a2d" fillOpacity="0.7"/>
                    </g>
                  ))}

                  {/* Wiring from panels to right */}
                  <path d="M 134 124 Q 165 90 200 90 Q 235 90 248 124" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1" fill="none"/>

                  <rect x="10" y="9" width="130" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="75" y="26" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="11" fontFamily="system-ui" fontWeight="700">Agrovoltaics</text>

                  <rect x="330" y="9" width="142" height="26" rx="13" fill="#1F4E79" fillOpacity="0.6" stroke="#D4AF37" strokeOpacity="0.25" strokeWidth="1"/>
                  <text x="401" y="26" textAnchor="middle" fill="#D4AF37" fillOpacity="0.8" fontSize="10.5" fontFamily="system-ui" fontWeight="600">60 Acres · FVSU Research</text>

                  <rect x="110" y="316" width="260" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="240" y="333" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="12" fontFamily="system-ui" fontWeight="700">Solar + Crops · Dual-Use Land</text>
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
              From Field to Fork
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Transforming underutilized land into a high-functioning,
              self-sustaining ecosystem that creates jobs and builds local
              wealth.
            </p>
            <div className="mt-10">
              <Link
                href="/impact"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0B2F5B] shadow-sm transition-colors hover:bg-[#E6C766]"
              >
                See the Economic Impact
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
