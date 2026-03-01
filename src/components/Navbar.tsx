"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Strona główna" },
  { href: "/produkty", label: "Produkty" },
  { href: "/o-nas", label: "O nas" },
  { href: "/gdzie-kupic", label: "Gdzie kupić" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-lipton-green-dark sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-lipton-yellow rounded-full flex items-center justify-center shadow">
              <span className="text-lipton-green-dark font-black text-lg leading-none">L</span>
            </div>
            <span className="text-white font-bold text-lg tracking-wide">
              Lipton <span className="text-lipton-yellow">Green</span> Ice Tea
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-lipton-yellow px-4 py-2 rounded-lg
                           text-sm font-medium transition-colors duration-200 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/gdzie-kupic"
              className="ml-3 bg-lipton-yellow text-lipton-green-dark text-sm font-bold
                         px-5 py-2 rounded-full hover:bg-yellow-300 transition-all duration-200 shadow"
            >
              Kup teraz
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-white/20 mt-2 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-white/80 hover:text-lipton-yellow px-4 py-3
                           text-sm font-medium transition-colors hover:bg-white/10 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
