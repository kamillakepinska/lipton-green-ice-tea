import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Lipton Green Ice Tea Klasyczny",
    description: "Delikatny smak zielonej herbaty, orzeźwiający i lekko słodki.",
    color: "from-green-400 to-emerald-600",
    badge: "Bestseller",
    icon: "🍃",
  },
  {
    id: 2,
    name: "Lipton Green Ice Tea Cytryna",
    description: "Orzeźwiające połączenie zielonej herbaty i świeżej cytryny.",
    color: "from-yellow-400 to-lime-500",
    badge: "Popularny",
    icon: "🍋",
  },
  {
    id: 3,
    name: "Lipton Green Ice Tea Mango",
    description: "Egzotyczny smak mango z delikatnością zielonej herbaty.",
    color: "from-orange-400 to-yellow-500",
    badge: "Nowość",
    icon: "🥭",
  },
];

const features = [
  {
    icon: "🌿",
    title: "100% Naturalne składniki",
    description: "Nasze herbaty tworzone są z wyselekcjonowanych liści herbacianych z certyfikowanych upraw.",
  },
  {
    icon: "💚",
    title: "Bogata w antyoksydanty",
    description: "Zielona herbata jest naturalnym źródłem katechin – związków wspierających Twój organizm.",
  },
  {
    icon: "🫧",
    title: "0 konserwantów",
    description: "Żadnych sztucznych barwników ani konserwantów. Tylko czyste orzeźwienie.",
  },
  {
    icon: "🌍",
    title: "Zrównoważona produkcja",
    description: "Działamy odpowiedzialnie wobec środowiska i wspieramy ekologiczne uprawy herbaty.",
  },
];

const testimonials = [
  {
    name: "Anna K.",
    location: "Warszawa",
    text: "Lipton Green Ice Tea to mój ulubiony letni napój! Świeży smak i delikatna słodycz – idealne połączenie.",
    rating: 5,
  },
  {
    name: "Michał T.",
    location: "Kraków",
    text: "W końcu herbata mrożona, która naprawdę smakuje jak herbata, a nie jak sztuczny syrop. Polecam!",
    rating: 5,
  },
  {
    name: "Katarzyna W.",
    location: "Gdańsk",
    text: "Smak mango jest absolutnie wyjątkowy. Pija całą rodziną przez całe lato.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-screen flex items-center">
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-lipton-yellow/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-lipton-tea/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-lipton-yellow/20 text-lipton-yellow text-sm font-semibold
                             px-4 py-1.5 rounded-full mb-5 tracking-wide border border-lipton-yellow/30">
              🌿 Nowa formuła 2025
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Orzeźwienie
              <span className="block text-lipton-yellow">z naturą</span>
              w każdym łyku
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg">
              Lipton Green Ice Tea to idealne połączenie wysokiej jakości zielonej herbaty
              z orzeźwiającymi owocowymi aromatami. Naturalnie dobra, bez konserwantów.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/produkty" className="btn-primary">
                Odkryj smaki
              </Link>
              <Link href="/o-nas" className="btn-secondary">
                Poznaj nas
              </Link>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[
                { value: "150+", label: "Krajów" },
                { value: "1M+", label: "Zadowolonych klientów" },
                { value: "0", label: "Konserwantów" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-lipton-yellow">{stat.value}</div>
                  <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="flex justify-center items-center">
            <div className="relative">
              {/* Main bottle visual */}
              <div className="w-56 h-80 bg-gradient-to-b from-emerald-400 to-green-700
                              rounded-3xl shadow-2xl shadow-black/40 flex flex-col items-center
                              justify-center border-2 border-white/20 mx-auto relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                <span className="text-7xl mb-3 relative">🍵</span>
                <span className="text-white font-black text-xl relative tracking-widest">LIPTON</span>
                <span className="text-lipton-yellow font-bold text-sm relative">GREEN ICE TEA</span>
                <div className="mt-3 flex gap-1">
                  {["🍃", "🍋", "🥭"].map((e) => (
                    <span key={e} className="text-lg">{e}</span>
                  ))}
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-8 bg-lipton-yellow text-lipton-green-dark
                              text-xs font-bold px-3 py-2 rounded-xl shadow-lg rotate-6">
                ✨ No preservatives
              </div>
              <div className="absolute -bottom-4 -left-8 bg-white text-lipton-green-dark
                              text-xs font-bold px-3 py-2 rounded-xl shadow-lg -rotate-3">
                💚 100% Natural
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* PRODUKTY PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="section-title">Nasze smaki</h2>
          <p className="section-subtitle">
            Trzy wyjątkowe warianty smakowe, każdy z nich to podróż przez zieloną,
            orzeźwiającą naturę.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group">
              <div className={`h-48 bg-gradient-to-br ${product.color} flex items-center justify-center relative`}>
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {product.icon}
                </span>
                <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white
                                 text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                  {product.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-lipton-green-dark mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.description}</p>
                <Link
                  href="/produkty"
                  className="text-lipton-green font-semibold text-sm hover:text-lipton-green-dark
                             transition-colors flex items-center gap-1 group/link"
                >
                  Dowiedz się więcej
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/produkty" className="btn-primary inline-block">
            Zobacz wszystkie produkty
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-lipton-mint py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Dlaczego Lipton?</h2>
            <p className="section-subtitle">
              Jakość, smak i troska o środowisko – oto filary, na których budujemy każdą butelkę.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-lipton-green-dark mb-2 text-base">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPINIE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Co mówią nasi fani?</h2>
            <p className="section-subtitle">
              Tysiące zadowolonych klientów w całej Polsce dzielą się swoimi wrażeniami.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-lipton-yellow text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-lipton-green rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-lipton-yellow/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Gotowy na orzeźwienie?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Znajdź Lipton Green Ice Tea w sklepie najbliżej Ciebie lub zamów online.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/gdzie-kupic" className="btn-primary">
              Znajdź sklep
            </Link>
            <Link href="/kontakt" className="btn-secondary">
              Skontaktuj się
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
