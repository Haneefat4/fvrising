import Link from "next/link";

const experiences = [
  {
    title: "Guided Farm Tours",
    description:
      "Explore our 605-acre circular economy framework with guided wagon rides through market gardens, livestock operations, composting systems, and agrovoltaics fields.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    title: "Hands-On Workshops",
    description:
      "Learn practical skills in composting, cheese-making, meat smoking, vegetable processing, and sustainable growing—in partnership with FVSU Extension.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.077-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "Farm-to-Table Dining",
    description:
      "Enjoy fresh, locally sourced meals at the Railroad Café and other locally operated restaurant ventures featuring on-site products from our agricultural operations.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  },
  {
    title: "Garden Center",
    description:
      "Purchase seeds, tools, soil, and starter plants for your own garden. Our knowledgeable staff can help you get started with home growing.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: "Seasonal Events",
    description:
      "Join us for harvest festivals, educational programming centered on local food systems and renewable energy, and special community gatherings throughout the year.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    title: "Agrovoltaics Tours",
    description:
      "Discover the future of sustainable agriculture with tours of our 60-acre agrovoltaics fields, where solar energy generation meets agricultural production.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
];

const workshopTopics = [
  {
    title: "Composting & Soil Health",
    description: "Learn the fundamentals of creating nutrient-rich compost for healthier gardens and farms.",
  },
  {
    title: "Cheese-Making",
    description: "Discover the art of cheese-making using fresh dairy from our operations.",
  },
  {
    title: "Meat Smoking & Curing",
    description: "Master traditional techniques for smoking ham, bacon, and sausage.",
  },
  {
    title: "Vegetable Processing",
    description: "Learn wash/pack techniques and value-added processing for vegetables.",
  },
  {
    title: "Sustainable Growing",
    description: "Explore regenerative agriculture practices in partnership with FVSU Extension.",
  },
  {
    title: "Renewable Energy",
    description: "Understand agrovoltaics and renewable energy integration in agriculture.",
  },
];

export default function ExperiencePage() {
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
              Agro-Tourism Experiences
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Experience agriculture at scale, participate in hands-on learning,
              purchase fresh goods, explore renewable energy systems, and enjoy
              farm-to-table dining in Fort Valley.
            </p>
          </div>
        </div>
      </section>

      {/* Main Experiences Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
              What We Offer
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
              From guided tours to hands-on workshops, there&apos;s something for
              everyone at Fort Valley Rising.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="group relative rounded-2xl bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2F5B]/10 text-[#1F4E79]">
                  {exp.icon}
                </div>
                <h3 className="text-xl font-semibold leading-7 text-[#0B2F5B]">
                  {exp.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#5C5C5C]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section className="bg-[#F2F2F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B2F5B] sm:text-4xl">
                Hands-On Workshops
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#5C5C5C]">
                Learn practical skills from experts in partnership with FVSU
                Extension. Our workshops cover everything from traditional
                food preservation to cutting-edge sustainable agriculture.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-[#D4AF37] px-6 py-3 text-base font-semibold text-[#0B2F5B] shadow-sm transition-colors hover:bg-[#E6C766]"
                >
                  Sign Up for Workshops
                  <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {workshopTopics.map((workshop) => (
                <div
                  key={workshop.title}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-[#0B2F5B]">{workshop.title}</h3>
                  <p className="mt-2 text-sm text-[#5C5C5C]">{workshop.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#D4AF37]/20">
                <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="cafeSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B2F5B"/>
                      <stop offset="100%" stopColor="#1F4E79"/>
                    </linearGradient>
                    <linearGradient id="cafeWarm" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.15"/>
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.05"/>
                    </linearGradient>
                  </defs>
                  {/* Background / sky */}
                  <rect width="480" height="360" fill="url(#cafeSky)"/>
                  {/* Ground / sidewalk */}
                  <rect x="0" y="295" width="480" height="65" fill="#061829"/>
                  <line x1="0" y1="295" x2="480" y2="295" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>
                  {/* Sidewalk tiles */}
                  {[0,80,160,240,320,400].map((x) => (
                    <line key={x} x1={x} y1="295" x2={x} y2="360" stroke="#D4AF37" strokeOpacity="0.06" strokeWidth="1"/>
                  ))}

                  {/* Building facade */}
                  <rect x="60" y="80" width="360" height="215" fill="#0d2a4a" stroke="#D4AF37" strokeOpacity="0.15" strokeWidth="1"/>
                  {/* Gold accent top band */}
                  <rect x="60" y="80" width="360" height="6" fill="#D4AF37" fillOpacity="0.7"/>
                  {/* Roof ridge */}
                  <rect x="50" y="70" width="380" height="15" rx="2" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>

                  {/* Sign board */}
                  <rect x="120" y="100" width="240" height="50" rx="4" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.5"/>
                  <rect x="124" y="104" width="232" height="42" rx="3" fill="#D4AF37" fillOpacity="0.08"/>
                  <text x="240" y="124" textAnchor="middle" fill="#D4AF37" fillOpacity="0.95" fontSize="14" fontFamily="system-ui" fontWeight="800" letterSpacing="2">RAILROAD CAFÉ</text>
                  <text x="240" y="140" textAnchor="middle" fill="#D4AF37" fillOpacity="0.6" fontSize="11" fontFamily="system-ui" letterSpacing="2">Farm · Table · Community</text>

                  {/* Door */}
                  <rect x="200" y="220" width="80" height="75" rx="3" fill="#0B2F5B" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.5"/>
                  <rect x="208" y="228" width="29" height="45" rx="2" fill="#D4AF37" fillOpacity="0.07"/>
                  <rect x="243" y="228" width="29" height="45" rx="2" fill="#D4AF37" fillOpacity="0.07"/>
                  <circle cx="237" cy="254" r="3" fill="#D4AF37" fillOpacity="0.6"/>
                  <circle cx="243" cy="254" r="3" fill="#D4AF37" fillOpacity="0.6"/>
                  {/* Door arch top */}
                  <path d="M200 220 Q240 200 280 220" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1" fill="none"/>

                  {/* Left window */}
                  <rect x="80" y="165" width="95" height="65" rx="3" fill="#D4AF37" fillOpacity="0.06" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.5"/>
                  {/* Window cross */}
                  <line x1="127" y1="165" x2="127" y2="230" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <line x1="80" y1="197" x2="175" y2="197" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  {/* People silhouette in window */}
                  <circle cx="105" cy="185" r="6" fill="#D4AF37" fillOpacity="0.2"/>
                  <rect x="100" y="191" width="11" height="14" rx="2" fill="#D4AF37" fillOpacity="0.15"/>
                  <circle cx="148" cy="187" r="6" fill="#D4AF37" fillOpacity="0.2"/>
                  <rect x="143" y="193" width="11" height="14" rx="2" fill="#D4AF37" fillOpacity="0.15"/>

                  {/* Right window */}
                  <rect x="305" y="165" width="95" height="65" rx="3" fill="#D4AF37" fillOpacity="0.06" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.5"/>
                  <line x1="352" y1="165" x2="352" y2="230" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <line x1="305" y1="197" x2="400" y2="197" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  {/* Outdoor tables */}
                  <rect x="85" y="280" width="50" height="8" rx="2" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <rect x="97" y="288" width="4" height="12" fill="#1F4E79"/>
                  <rect x="125" y="288" width="4" height="12" fill="#1F4E79"/>
                  <circle cx="110" cy="272" r="10" fill="#1F4E79" fillOpacity="0.5" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>
                  <rect x="350" y="280" width="50" height="8" rx="2" fill="#1F4E79" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="1"/>
                  <rect x="362" y="288" width="4" height="12" fill="#1F4E79"/>
                  <rect x="390" y="288" width="4" height="12" fill="#1F4E79"/>
                  <circle cx="375" cy="272" r="10" fill="#1F4E79" fillOpacity="0.5" stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1"/>
                  {/* Lanterns */}
                  <rect x="59" y="160" width="4" height="8" rx="1" fill="#D4AF37" fillOpacity="0.6"/>
                  <ellipse cx="61" cy="172" rx="7" ry="5" fill="#D4AF37" fillOpacity="0.3"/>
                  <rect x="417" y="160" width="4" height="8" rx="1" fill="#D4AF37" fillOpacity="0.6"/>
                  <ellipse cx="419" cy="172" rx="7" ry="5" fill="#D4AF37" fillOpacity="0.3"/>
                  {/* Warm glow from windows */}
                  <rect x="80" y="165" width="95" height="65" fill="url(#cafeWarm)"/>
                  <rect x="305" y="165" width="95" height="65" fill="url(#cafeWarm)"/>
                  {/* Gold top line */}
                  <line x1="0" y1="0" x2="480" y2="0" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="3"/>
                  <rect x="110" y="318" width="260" height="26" rx="13" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1"/>
                  <text x="240" y="335" textAnchor="middle" fill="#D4AF37" fillOpacity="0.9" fontSize="12" fontFamily="system-ui" fontWeight="700">Farm-to-Table Dining</text>
                </svg>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Farm-to-Table Dining
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/70">
                The Railroad Café and other locally operated restaurant ventures
                feature fresh, on-site products from our agricultural
                operations.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Fresh vegetables from our market gardens",
                  "Locally raised poultry and beef",
                  "Dairy and cheese from our creamery",
                  "Artisan breads and baked goods",
                  "Seasonal menus featuring harvest ingredients",
                ].map((item) => (
                  <li key={item} className="flex gap-x-3 text-white/70">
                    <svg className="h-6 w-5 flex-none text-[#D4AF37]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] to-[#1F4E79] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Plan Your Visit
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Ready to experience Fort Valley Rising? Contact us to schedule a
              tour, workshop, or learn more about upcoming events.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0B2F5B] shadow-sm transition-colors hover:bg-[#E6C766]"
              >
                Schedule a Visit
              </Link>
              <a
                href="tel:478-319-2492"
                className="font-medium text-[#D4AF37]/80 hover:text-[#D4AF37] transition-colors"
              >
                Call 478-319-2492
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
