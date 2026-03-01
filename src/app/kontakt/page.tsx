const contactInfo = [
  {
    icon: "📧",
    title: "Email",
    value: "kontakt@lipton-green.pl",
    description: "Odpowiadamy w ciągu 24 godzin w dni robocze.",
  },
  {
    icon: "📞",
    title: "Telefon",
    value: "+48 22 123 45 67",
    description: "Pon–Pt: 8:00–17:00",
  },
  {
    icon: "📍",
    title: "Adres",
    value: "ul. Herbaciana 1, 00-001 Warszawa",
    description: "Siedziba główna w Polsce",
  },
  {
    icon: "💬",
    title: "Live chat",
    value: "Dostępny na stronie",
    description: "Pon–Pt: 9:00–18:00",
  },
];

const faq = [
  {
    question: "Czy Lipton Green Ice Tea zawiera kofeinę?",
    answer:
      "Tak, zielona herbata naturalnie zawiera kofeinę. Jedna butelka 0,5L zawiera około 20–30 mg kofeiny, co jest znacznie mniej niż filiżanka kawy.",
  },
  {
    question: "Czy produkt jest odpowiedni dla diabetyków?",
    answer:
      "Nasze standardowe produkty zawierają cukier. Zalecamy skonsultowanie się z lekarzem przed spożyciem przez osoby z cukrzycą.",
  },
  {
    question: "Jak długo można przechowywać otwartą butelkę?",
    answer:
      "Po otwarciu zalecamy spożycie w ciągu 24 godzin. Przechowuj w lodówce po otwarciu.",
  },
  {
    question: "Czy planujecie wersję bez cukru?",
    answer:
      "Tak! Pracujemy nad wersją Light z naturalnym słodzikiem. Premiera planowana jest na drugie półrocze 2025.",
  },
  {
    question: "Jak mogę zostać dystrybutorem Lipton w Polsce?",
    answer:
      "Skontaktuj się z naszym działem sprzedaży przez formularz poniżej lub napisz na adres: dystrybucja@lipton-green.pl",
  },
];

export default function KontaktPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hero-gradient py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 w-72 h-72 bg-lipton-yellow/10 rounded-full blur-3xl -translate-x-1/2" />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 text-white/90 text-sm font-medium px-4 py-1 rounded-full mb-4">
            ✉️ Kontakt
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Porozmawiajmy <span className="text-lipton-yellow">💚</span>
          </h1>
          <p className="text-white/80 text-lg">
            Masz pytania, pomysły lub chcesz współpracować? Jesteśmy tu dla Ciebie.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-black text-lipton-green-dark mb-6">Wyślij wiadomość</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Imię i nazwisko</label>
                  <input
                    type="text"
                    placeholder="Jan Kowalski"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-lipton-green focus:ring-2 focus:ring-lipton-green/20
                               transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Adres email</label>
                  <input
                    type="email"
                    placeholder="jan@example.pl"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-lipton-green focus:ring-2 focus:ring-lipton-green/20
                               transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Temat</label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                             focus:outline-none focus:border-lipton-green focus:ring-2 focus:ring-lipton-green/20
                             transition-all bg-white"
                >
                  <option value="">Wybierz temat...</option>
                  <option value="product">Pytanie o produkt</option>
                  <option value="distribution">Dystrybucja</option>
                  <option value="feedback">Opinia i sugestie</option>
                  <option value="complaint">Reklamacja</option>
                  <option value="press">Kontakt prasowy</option>
                  <option value="other">Inne</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Wiadomość</label>
                <textarea
                  rows={5}
                  placeholder="Twoja wiadomość..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                             focus:outline-none focus:border-lipton-green focus:ring-2 focus:ring-lipton-green/20
                             transition-all resize-none"
                />
              </div>
              <div className="flex items-start gap-3">
                <input type="checkbox" id="consent" className="mt-0.5 accent-lipton-green" />
                <label htmlFor="consent" className="text-xs text-gray-500 leading-relaxed">
                  Wyrażam zgodę na przetwarzanie moich danych osobowych przez Lipton Green Ice Tea
                  w celu udzielenia odpowiedzi na moje zapytanie.
                </label>
              </div>
              <button
                type="submit"
                className="w-full btn-primary py-3.5 text-base"
              >
                Wyślij wiadomość →
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-2xl font-black text-lipton-green-dark mb-6">Dane kontaktowe</h2>
            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4 p-4 bg-lipton-mint rounded-2xl">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.title}</div>
                    <div className="font-bold text-lipton-green-dark mt-0.5">{item.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="bg-hero-gradient rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Śledź nas w social mediach</h3>
              <p className="text-white/70 text-sm mb-4">
                Codzienne inspiracje, przepisy z herbatą i kulisy produkcji.
              </p>
              <div className="flex gap-3">
                {[
                  { label: "Facebook", icon: "f" },
                  { label: "Instagram", icon: "📷" },
                  { label: "TikTok", icon: "♪" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="flex items-center gap-2 bg-white/10 hover:bg-lipton-yellow
                               hover:text-lipton-green-dark text-white text-sm font-medium
                               px-4 py-2 rounded-full transition-all duration-200"
                  >
                    <span>{social.icon}</span>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-lipton-mint py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Często zadawane pytania</h2>
            <p className="section-subtitle">
              Znajdź szybką odpowiedź na najczęstsze pytania o Lipton Green Ice Tea.
            </p>
          </div>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <details
                key={i}
                className="bg-white rounded-2xl shadow-sm group"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-semibold text-lipton-green-dark">
                  <span>{item.question}</span>
                  <span className="text-lipton-green text-xl group-open:rotate-45 transition-transform flex-shrink-0 ml-4">+</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
