import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Lipton Green Ice Tea Klasyczny",
    subtitle: "Tradycja w każdym łyku",
    description:
      "Nasz flagowy produkt – klasyczna mrożona zielona herbata o delikatnym, lekko słodkim smaku. Idealna dla tych, którzy cenią subtelność i naturalność.",
    longDescription:
      "Przyrządzana z wyselekcjonowanych liści zielonej herbaty zbieranych na górskich plantacjach. Niezabiegany smak, który pokochały miliony konsumentów na całym świecie. Bogata w naturalne katechiny i antyoksydanty.",
    color: "from-green-400 to-emerald-600",
    bgLight: "bg-emerald-50",
    badge: "Bestseller",
    icon: "🍃",
    ingredients: ["Woda", "Ekstrakt z zielonej herbaty", "Cukier trzcinowy", "Kwas cytrynowy"],
    sizes: ["0,5L", "1,5L"],
    calories: "35 kcal / 100ml",
  },
  {
    id: 2,
    name: "Lipton Green Ice Tea Cytryna",
    subtitle: "Słoneczna świeżość",
    description:
      "Orzeźwiające połączenie najwyższej jakości zielonej herbaty z sokiem z prawdziwej cytryny. Idealna na upalne dni – orzeźwia i pobudza.",
    longDescription:
      "Wzbogacona o naturalny sok cytrynowy z ekologicznych upraw, ta herbata to idealne połączenie elegancji i świeżości. Zawiera witaminę C i cenne polifenole zielonej herbaty.",
    color: "from-yellow-400 to-lime-500",
    bgLight: "bg-yellow-50",
    badge: "Popularny",
    icon: "🍋",
    ingredients: ["Woda", "Ekstrakt z zielonej herbaty", "Sok z cytryny (3%)", "Cukier trzcinowy"],
    sizes: ["0,33L (puszka)", "0,5L", "1,5L"],
    calories: "32 kcal / 100ml",
  },
  {
    id: 3,
    name: "Lipton Green Ice Tea Mango",
    subtitle: "Egzotyczna uczta",
    description:
      "Podróż do tropikalnych ogrodów bez wychodzenia z domu. Intensywny smak mango harmonijnie wpleciony w delikatność zielonej herbaty.",
    longDescription:
      "Stworzona dla miłośników egzotycznych smaków – naturalne mango z Indii łączy się z aromatyczną zieloną herbatą, tworząc wyjątkowy napój odpowiedni na każdą porę roku.",
    color: "from-orange-400 to-yellow-500",
    bgLight: "bg-orange-50",
    badge: "Nowość",
    icon: "🥭",
    ingredients: ["Woda", "Ekstrakt z zielonej herbaty", "Puree z mango (5%)", "Cukier trzcinowy"],
    sizes: ["0,5L", "1,5L"],
    calories: "38 kcal / 100ml",
  },
];

const nutritionFacts = [
  { label: "Wartość energetyczna", value: "~35 kcal" },
  { label: "Tłuszcze", value: "0 g" },
  { label: "Węglowodany", value: "~8,5 g" },
  { label: "Cukry", value: "~8 g" },
  { label: "Białko", value: "0 g" },
  { label: "Sól", value: "0,01 g" },
];

export default function ProduktyPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-72 h-72 bg-lipton-yellow/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 text-white/90 text-sm font-medium px-4 py-1 rounded-full mb-4">
            🍵 Nasze produkty
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Odkryj smaki <span className="text-lipton-yellow">Lipton</span>
          </h1>
          <p className="text-white/80 text-lg">
            Trzy wyjątkowe warianty zielonej herbaty mrożonej – każdy z unikalnym charakterem.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-20">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Visual */}
              <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className={`${product.bgLight} rounded-3xl p-10 flex items-center justify-center relative overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-10`} />
                  <div className="relative text-center">
                    <div className="text-9xl mb-4">{product.icon}</div>
                    <div className={`inline-block bg-gradient-to-r ${product.color} text-white text-xs font-bold px-4 py-1.5 rounded-full`}>
                      {product.badge}
                    </div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 bg-gradient-to-r ${product.color} text-white`}>
                  {product.subtitle}
                </span>
                <h2 className="text-3xl font-black text-lipton-green-dark mb-3">{product.name}</h2>
                <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.longDescription}</p>

                {/* Ingredients */}
                <div className="mb-5">
                  <h4 className="text-sm font-bold text-lipton-green-dark uppercase tracking-wider mb-2">
                    Składniki
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <span key={ing} className="bg-lipton-mint text-lipton-green-dark text-xs px-3 py-1 rounded-full">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sizes & calories */}
                <div className="flex flex-wrap gap-6 mb-6 text-sm">
                  <div>
                    <span className="text-gray-500">Dostępne rozmiary: </span>
                    <span className="font-semibold text-lipton-green-dark">{product.sizes.join(", ")}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Kalorie: </span>
                    <span className="font-semibold text-lipton-green-dark">{product.calories}</span>
                  </div>
                </div>

                <Link href="/gdzie-kupic" className="btn-primary inline-block text-sm">
                  Gdzie kupić →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition */}
      <section className="bg-lipton-mint py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title">Wartości odżywcze</h2>
          <p className="text-gray-600 mb-8">Wartości orientacyjne na 100 ml produktu (klasyczny wariant).</p>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {nutritionFacts.map((fact, i) => (
              <div
                key={fact.label}
                className={`flex justify-between items-center px-6 py-4 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
              >
                <span className="text-gray-700 font-medium">{fact.label}</span>
                <span className="font-bold text-lipton-green-dark">{fact.value}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4">
            * Wartości mogą się nieznacznie różnić w zależności od wariantu smakowego.
          </p>
        </div>
      </section>
    </>
  );
}
