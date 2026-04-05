import Link from "next/link";

const jobSectors = [
  {
    sector: "Production & Farming",
    jobs: "90–120",
    description: "Market gardens, livestock, composting, mushroom cultivation, agrovoltaics",
    roles: [
      "Farm managers",
      "Field workers",
      "Equipment operators",
      "Compost technicians",
      "Solar-ag specialists",
    ],
    color: "bg-[#0B2F5B]/10 text-[#1F4E79]",
  },
  {
    sector: "Processing & Value-Added",
    jobs: "65–90",
    description: "Meat processing, smoking/curing, dairy/creamery, wash/pack, co-op kitchen",
    roles: ["Butchers", "Cheesemakers", "Bakers", "Food safety technicians", "Packers"],
    color: "bg-amber-100 text-amber-700",
  },
  {
    sector: "Retail & Direct Sales",
    jobs: "45–60",
    description: "Farm store, garden center, local grocery/market",
    roles: ["Retail associates", "Cashiers"],
    color: "bg-blue-100 text-blue-700",
  },
  {
    sector: "Tourism & Experience",
    jobs: "45–60",
    description: "Tours, workshops, events, dining",
    roles: ["Guides", "Instructors", "Hospitality staff", "Event coordinators"],
    color: "bg-purple-100 text-purple-700",
  },
  {
    sector: "Energy & Support",
    jobs: "30–45",
    description: "Agrovoltaics, cold storage, logistics, maintenance",
    roles: ["Solar technicians", "Warehouse staff", "Mechanics", "Administrative roles"],
    color: "bg-orange-100 text-orange-700",
  },
];

const economicBenefits = [
  {
    title: "Local Capital Recirculation",
    description:
      "Cooperative ownership and CDFI-backed financing keep wealth in the community.",
  },
  {
    title: "Increased Tax Base",
    description:
      "Tourism, production, and energy generation contribute to local tax revenues.",
  },
  {
    title: "Supply Chain Resilience",
    description:
      "Local control of production and distribution strengthens regional food security.",
  },
  {
    title: "Workforce Pipeline",
    description:
      "Connecting FVSU programs with Fort Valley Rising apprenticeships for career pathways.",
  },
];

const timeline = [
  {
    phase: "Phase 1: Foundation",
    period: "2024–2026",
    focus: "Infrastructure development, initial farm operations, and partnership establishment",
    jobs: "50–75",
  },
  {
    phase: "Phase 2: Growth",
    period: "2027–2030",
    focus: "Expansion of processing facilities, retail operations, and tourism programming",
    jobs: "125–175",
  },
  {
    phase: "Phase 3: Maturity",
    period: "2031–2035",
    focus: "Full operation of all sectors including agrovoltaics and advanced value-added production",
    jobs: "275–375",
  },
];

export default function ImpactPage() {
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
              Economic Impact
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Creating 275–375 direct jobs by 2035 through a fully integrated
              circular economy that benefits residents first and builds lasting
              community wealth.
            </p>
          </div>
        </div>
      </section>

      {/* Total Employment Highlight */}
      <section className="bg-[#1F4E79] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg font-medium text-white/70">
              Total Projected Employment
            </p>
            <p className="mt-2 text-6xl font-bold text-white sm:text-7xl">
              275–375
            </p>
            <p className="mt-2 text-xl text-white/70">
              Direct Jobs by 2035
            </p>
            <p className="mt-4 text-sm text-[#E6C766]">
              Aligned with broader Fort Valley Rising employment targets
            </p>
          </div>
        </div>
      </section>

      {/* Job Creation by Sector */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Job Creation by Sector
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              Phased growth across multiple sectors through 2035, creating
              diverse employment opportunities for the Fort Valley community.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 lg:grid-cols-2">
            {jobSectors.map((sector) => (
              <div
                key={sector.sector}
                className="rounded-2xl bg-white p-8 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-[#0B2F5B]">
                    {sector.sector}
                  </h3>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-lg font-bold ${sector.color}`}
                  >
                    {sector.jobs}
                  </span>
                </div>
                <p className="mt-4 text-[#5C5C5C]">{sector.description}</p>
                <div className="mt-6">
                  <p className="text-sm font-medium text-[#5C5C5C]">Key Roles:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sector.roles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center rounded-md bg-white px-2 py-1 text-sm text-[#333333] ring-1 ring-inset ring-[#D4AF37]/20"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              Phased Growth Through 2035
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              Strategic implementation across three phases ensures sustainable
              development and lasting economic impact.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <div className="space-y-8">
              {timeline.map((phase, index) => (
                <div
                  key={phase.phase}
                  className="relative flex gap-x-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37] text-[#0B2F5B] font-bold">
                      {index + 1}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="mt-2 h-full w-0.5 bg-[#D4AF37]/30" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <h3 className="text-lg font-semibold text-[#0B2F5B]">
                          {phase.phase}
                        </h3>
                        <span className="text-sm font-medium text-[#5C5C5C]">
                          {phase.period}
                        </span>
                      </div>
                      <p className="mt-3 text-[#5C5C5C]">{phase.focus}</p>
                      <div className="mt-4 inline-flex items-center rounded-full bg-[#D4AF37]/15 px-3 py-1 text-sm font-semibold text-[#0B2F5B]">
                        {phase.jobs} jobs
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Economic Benefits Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Community & Economic Impact
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Beyond job creation, Fort Valley Rising delivers lasting benefits
              to residents and the broader community.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {economicBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl bg-[#1F4E79] p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Join the Economic Transformation
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Be part of building a sustainable economic future for Fort Valley.
              Explore career opportunities, partnership possibilities, or
              investment options.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0B2F5B] shadow-sm transition-colors hover:bg-[#E6C766]"
              >
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
