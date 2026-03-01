import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-lipton-green-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-lipton-yellow rounded-full flex items-center justify-center">
                <span className="text-lipton-green-dark font-black text-lg leading-none">L</span>
              </div>
              <span className="font-bold text-lg">
                Lipton <span className="text-lipton-yellow">Green</span> Ice Tea
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Odkryj wyjątkowe orzeźwienie zielonej herbaty mrożonej. Pełna naturalnych antyoksydantów,
              bez konserwantów – smak natury w każdej butelce.
            </p>
            <div className="flex gap-3 mt-5">
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center
                           hover:bg-lipton-yellow hover:text-lipton-green-dark transition-all duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center
                           hover:bg-lipton-yellow hover:text-lipton-green-dark transition-all duration-200"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center
                           hover:bg-lipton-yellow hover:text-lipton-green-dark transition-all duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lipton-yellow font-semibold text-sm uppercase tracking-wider mb-4">
              Nawigacja
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Strona główna" },
                { href: "/produkty", label: "Produkty" },
                { href: "/o-nas", label: "O nas" },
                { href: "/gdzie-kupic", label: "Gdzie kupić" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-lipton-yellow text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lipton-yellow font-semibold text-sm uppercase tracking-wider mb-4">
              Informacje
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/kontakt", label: "Kontakt" },
                { href: "/o-nas", label: "Historia marki" },
                { href: "/gdzie-kupic", label: "Sklepy partnerskie" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-lipton-yellow text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} Lipton Green Ice Tea. Wszelkie prawa zastrzeżone.
          </p>
          <p className="text-white/40 text-xs">
            Produkt Unilever | Pij z umiarem
          </p>
        </div>
      </div>
    </footer>
  );
}
