import Link from "next/link";

const timeline = [
  {
    year: "1890",
    title: "Narodziny Lipton",
    description:
      "Sir Thomas Lipton zakłada swoją firmę herbacianą w Glasgow. Jego wizja? Dobra herbata dostępna dla każdego.",
  },
  {
    year: "1908",
    title: "Pierwsza torebka herbaty",
    description:
      "Lipton jako jeden z pierwszych producentów wprowadza herbatę w torebkach, rewolucjonizując rynek.",
  },
  {
    year: "1972",
    title: "Mrożona herbata Lipton",
    description:
      "Debiut pierwszej gotowej mrożonej herbaty Lipton w butelce. Orzeźwienie staje się wygodniejsze niż kiedykolwiek.",
  },
  {
    year: "2001",
    title: "Lipton Green Ice Tea",
    description:
      "Premiera zielonej herbaty mrożonej – połączenie zdrowotnych właściwości zielonej herbaty z wygodą gotowego napoju.",
  },
  {
    year: "2025",
    title: "Nowa era",
    description:
      "Nowe receptury, nowe smaki, jeszcze więcej zaangażowania w zrównoważony rozwój i ochronę środowiska.",
  },
];

const values = [
  {
    icon: "🌱",
    title: "Zrównoważone uprawy",
    description:
      "Współpracujemy z certyfikowanymi plantatorami herbaty, którzy stosują ekologiczne metody uprawy i dbają o bioróżnorodność.",
  },
  {
    icon: "💧",
    title: "Oszczędność wody",
    description:
      "Nasze fabryki stosują zaawansowane technologie recyklingu wody, minimalizując jej zużycie w procesie produkcji.",
  },
  {
    icon: "♻️",
    title: "Recyklowalne opakowania",
    description:
      "100% naszych opakowań jest w pełni recyklowalnych. Do 2030 roku planujemy całkowite wyeliminowanie plastiku jednorazowego.",
  },
  {
    icon: "🤝",
    title: "Wsparcie społeczności",
    description:
      "Program Lipton Rainforest Alliance wspiera ponad 500 000 małych farmerów herbaty na całym świecie.",
  },
];

export default function ONasPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-72 h-72 bg-lipton-yellow/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 text-white/90 text-sm font-medium px-4 py-1 rounded-full mb-4">
            🏆 Nasza historia
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Ponad 130 lat <span className="text-lipton-yellow">pasji</span> do herbaty
          </h1>
          <p className="text-white/80 text-lg">
            Od skromnego sklepu herbacianego w Glasgow do globalnej ikony – poznaj historię Lipton.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-lipton-green font-semibold text-sm uppercase tracking-wider">Nasza misja</span>
            <h2 className="text-3xl font-black text-lipton-green-dark mt-2 mb-5">
              Herbata, która łączy ludzi z naturą
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Wierzymy, że dobra herbata to nie tylko napój – to chwila wytchnienia, orzeźwienia i połączenia
              z naturalnym światem. Lipton Green Ice Tea powstaje z myślą o ludziach, którzy cenią jakość,
              smak i odpowiedzialność.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Każda butelka Lipton to efekt pracy dziesiątek rąk – od farmerów na herbacianach plantacjach
              po ekspertów smaku w naszych laboratoriach. Dbamy o każdy etap, od liścia do butelki.
            </p>
            <Link href="/produkty" className="btn-primary inline-block">
              Poznaj nasze produkty
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🌍", value: "150+", label: "Krajów dystrybucji" },
              { icon: "👨‍🌾", value: "500K+", label: "Farmerów we współpracy" },
              { icon: "🏭", value: "30+", label: "Fabryk na świecie" },
              { icon: "🍃", value: "130+", label: "Lat tradycji" },
            ].map((stat) => (
              <div key={stat.label} className="bg-lipton-mint rounded-2xl p-6 text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-black text-lipton-green-dark">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-lipton-mint py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Nasza historia</h2>
            <p className="section-subtitle">Kluczowe momenty w 130-letniej historii marki Lipton.</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-lipton-green/30 -translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-lipton-green rounded-full
                                  border-2 border-white shadow -translate-x-1/2 mt-1" />
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"}`}>
                    <div className="bg-white rounded-2xl p-5 shadow-sm">
                      <span className="text-lipton-green font-black text-xl">{item.year}</span>
                      <h3 className="font-bold text-lipton-green-dark mt-1 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values / Sustainability */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="section-title">Nasze wartości</h2>
          <p className="section-subtitle">
            Zrównoważony rozwój to nie trend – to fundament naszego działania.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {values.map((value) => (
            <div key={value.title} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5">
              <div className="text-4xl flex-shrink-0">{value.icon}</div>
              <div>
                <h3 className="font-bold text-lipton-green-dark mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-4">Chcesz wiedzieć więcej?</h2>
          <p className="text-white/80 mb-8">Skontaktuj się z nami lub sprawdź nasze produkty.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-primary">Napisz do nas</Link>
            <Link href="/produkty" className="btn-secondary">Nasze produkty</Link>
          </div>
        </div>
      </section>
    </>
  );
}
