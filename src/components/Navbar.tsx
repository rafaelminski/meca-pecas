"use client";

import { useState } from "react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-800/95 backdrop-blur-md border-b border-white/5">
      {/* Top Bar - Info Strip */}
      <div className="bg-accent-500 text-white text-center text-xs font-medium py-1.5 tracking-wide">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Retirada no Local disponível • Atendemos oficinas e frotistas em todo o Brasil</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo */}
          <a href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-accent-500 rounded-lg flex items-center justify-center
                          group-hover:bg-accent-600 transition-colors duration-300">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg md:text-xl font-black text-white tracking-tight">
                MECA
              </span>
              <span className="text-lg md:text-xl font-black text-accent-400 tracking-tight">
                {" "}PEÇAS
              </span>
              <p className="text-[10px] text-navy-200 font-medium -mt-1 tracking-widest uppercase">
                Linha Pesada
              </p>
            </div>
          </a>

          {/* Search Bar - Prominent & Centered */}
          <div className="flex-1 max-w-2xl mx-2 md:mx-8">
            <div className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busque por código, peça ou veículo..."
                className="search-input pr-14 text-sm md:text-base"
                id="search-input"
              />
              <button
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-accent-500 hover:bg-accent-600
                           text-white p-2.5 md:p-3 rounded-lg transition-all duration-300
                           hover:shadow-lg hover:shadow-accent-500/30"
                aria-label="Buscar"
                id="search-button"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* B2B Area */}
            <a
              href="/b2b"
              className="flex items-center gap-2 text-navy-100 hover:text-accent-400
                       transition-colors duration-300 text-sm font-medium px-3 py-2 rounded-lg
                       hover:bg-white/5"
              id="b2b-link"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1a2.5 2.5 0 010-3.54l.7-.7a2.5 2.5 0 013.54 0l.36.35.35-.35a2.5 2.5 0 013.54 0l.7.7a2.5 2.5 0 010 3.54l-5.1 5.1a1 1 0 01-1.4 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.174 6.812a1 1 0 00-3.986-3.987L3.842 16.174a2 2 0 00-.5.83l-1.321 4.352a.5.5 0 00.623.622l4.353-1.32a2 2 0 00.83-.497z" />
              </svg>
              <span className="whitespace-nowrap">Área do Mecânico</span>
            </a>

            {/* Cart */}
            <button
              className="relative flex items-center gap-2 text-navy-100 hover:text-accent-400
                       transition-colors duration-300 text-sm font-medium px-3 py-2 rounded-lg
                       hover:bg-white/5"
              id="cart-button"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <span className="hidden lg:inline">Carrinho</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs font-bold
                             w-5 h-5 rounded-full flex items-center justify-center animate-pulse-glow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-navy-100 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
            id="mobile-menu-button"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-700/95 backdrop-blur-md border-t border-white/5 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <a
              href="/b2b"
              className="flex items-center gap-3 text-navy-100 hover:text-accent-400
                       transition-colors duration-300 text-sm font-medium px-3 py-3 rounded-lg
                       hover:bg-white/5"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.174 6.812a1 1 0 00-3.986-3.987L3.842 16.174a2 2 0 00-.5.83l-1.321 4.352a.5.5 0 00.623.622l4.353-1.32a2 2 0 00.83-.497z" />
              </svg>
              Área do Mecânico (B2B)
            </a>
            <button
              className="flex items-center gap-3 text-navy-100 hover:text-accent-400
                       transition-colors duration-300 text-sm font-medium px-3 py-3 rounded-lg
                       hover:bg-white/5 w-full text-left"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              Carrinho ({cartCount})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
