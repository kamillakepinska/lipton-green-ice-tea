import Link from "next/link";

const retailers = [
  {
    name: "Biedronka",
    description: "Dostępne we wszystkich sklepach sieci Biedronka w Polsce.",
    logo: "🦊",
    color: "bg-red-50 border-red-100",
    badge: "Najlepsza cena",
    link: "https://www.biedronka.pl",
    availability: "Cała Polska",
  },
  {
    name: "Lidl",
    description: "Regularnie dostępne w ofercie stałej oraz w akcjach promocyjnych.",
    logo: "🛒",
    color: "bg-blue-50 border-blue-100",
    badge: "Promocje",
    link: "https://www.lidl.pl",
    availability: "Cała Polska",
  },
  {
    name: "Carrefour",
    description: "Dostępne w działach napojów oraz w strefie online Carrefour.",
    logo: "🛍️",
    color: "bg-indigo-50 border-indigo-100",
    badge: "Online & stacjonarnie",
    link: "https://www.carrefour.pl",
    availability: "Duże miasta",
  },
  {
    name: "Żabka",
    description: "Zawsze dostępne w chłodziarkach w sklepach Żabka w całej Polsce.",
    logo: "🐸",
    color: "bg-green-50 border-green-100",
    badge: "Mrożone 24/7",
    link: "https://www.zabka.pl",
    availability: "Cała Polska",
  },
  {
    name: "Allegro",
    description: "Zamów wygodnie online i dostarcz prosto do domu – duże opakowania zbiorcze.",
    logo: "📦",
    color: "bg-orange-50 border-orange-100",
    badge: "Dostawa do domu",
    link: "https://www.allegro.pl",
    availability: "Zamówienie online",
  },
  {
    name: "Selgros",
    description: "Hurtowe opakowania zbiorcze dla firm i restauracji.",
    logo: "🏪",
    color: "bg-yellow-50 border-yellow-100",
    badge: "Hurt & detal",
    link: "https://www.selgros.pl",
    availability: "Wybrane miasta",
  },
];

const tips = [
  {
    icon: "🌡️",
    title: "Zawsze schłodzona",
    description: "Szukaj Lipton Green Ice Tea w chłodziarkach przy kasach lub w dziale napojów.",
  },
  {
    icon: "💳",
    title: "Karta lojalnościowa",
    description: "Sprawdź aplikacje lojalnościowe swoich sklepów – często znajdziesz specjalne rabaty.",
  },
  {
    icon: "📱",
    title: "Porównaj ceny online",
    description: "Skorzystaj z porównywarek cen, by znaleźć najlepszą ofertę w okolicy.",
  },
];

export default function GdzieKupicPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-lipton-yellow/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 text-white/90 text-sm font-medium px-4 py-1 rounded-full mb-4">
            📍 Punkt sprzedaży
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Gdzie kupić <span className="text-lipton-yellow">Lipton?</span>
          </h1>
          <p className="text-white/80 text-lg">
            Lipton Green Ice Tea dostępny jest w ponad 20 000 punktach sprzedaży w całej Polsce.
          </p>
        </div>
      </section>

      {/* Retailers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="section-title">Sklepy partnerskie</h2>
          <p className="section-subtitle">
            Znajdziesz nas w największych sieciach handlowych oraz online.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {retailers.map((retailer) => (
            <div key={retailer.name} className={`card border ${retailer.color}`}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{retailer.logo}</span>
                    <div>
                      <h3 className="font-bold text-lipton-green-dark text-lg">{retailer.name}</h3>
                      <span className="text-xs text-gray-500">{retailer.availability}</span>
                    </div>
                  </div>
                  <span className="bg-lipton-green/10 text-lipton-green text-xs font-bold px-2 py-1 rounded-full">
                    {retailer.badge}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{retailer.description}</p>
                <a
                  href={retailer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-lipton-green font-semibold text-sm
                             hover:text-lipton-green-dark transition-colors group"
                >
                  Odwiedź stronę
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-lipton-mint py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title">Znajdź sklep obok Ciebie</h2>
          <p className="text-gray-600 mb-8">Wpisz swoje miasto, aby znaleźć najbliższy punkt sprzedaży.</p>
          <div className="bg-white rounded-2xl shadow-md p-4 mb-6">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="np. Warszawa, ul. Marszałkowska..."
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-lipton-green focus:ring-2 focus:ring-lipton-green/20"
              />
              <button
                className="bg-lipton-green text-white px-6 py-3 rounded-xl font-semibold text-sm
                           hover:bg-lipton-green-dark transition-colors"
              >
                Szukaj
              </button>
            </div>
          </div>
          {/* Mock map */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl h-64 flex items-center
                          justify-center text-lipton-green-dark shadow-inner">
            <div className="text-center">
              <span className="text-5xl block mb-3">🗺️</span>
              <p className="font-semibold">Mapa sklepów dostępna wkrótce</p>
              <p className="text-sm text-gray-600 mt-1">Skorzystaj z wyszukiwarki powyżej</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title">Wskazówki zakupowe</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {tips.map((tip) => (
            <div key={tip.title} className="text-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <span className="text-4xl block mb-3">{tip.icon}</span>
              <h3 className="font-bold text-lipton-green-dark mb-2">{tip.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-4">Nie możesz znaleźć Lipton?</h2>
          <p className="text-white/80 mb-8">
            Jeśli Twój ulubiony sklep nie ma naszego produktu, skontaktuj się z nami – pomożemy!
          </p>
          <Link href="/kontakt" className="btn-primary inline-block">
            Napisz do nas
          </Link>
        </div>
      </section>
    </>
  );
}
