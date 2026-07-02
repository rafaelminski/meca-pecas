import { featuredProducts } from "@/lib/mock-data";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="relative py-20 md:py-28" id="featured">
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-800 via-navy-900 to-navy-800" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-accent-500 text-sm font-semibold
                         uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-px bg-accent-500/50" />
            Catálogo
            <span className="w-8 h-px bg-accent-500/50" />
          </span>
          <h2 className="section-title text-white mb-4">
            Peças em <span className="text-accent-400">Destaque</span>
          </h2>
          <p className="text-navy-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Confira as peças mais procuradas para caminhões e veículos de linha pesada.
            Preços diferenciados para parceiros B2B.
          </p>
        </div>

        {/* Category Quick Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {["Todos", "Motor", "Freio", "Filtros", "Suspensão", "Elétrica"].map(
            (cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${
                    cat === "Todos"
                      ? "bg-accent-500 text-white shadow-lg shadow-accent-500/25"
                      : "bg-white/5 text-navy-200 hover:bg-white/10 hover:text-white border border-white/5"
                  }`}
                id={`filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-14">
          <a
            href="/catalogo"
            className="btn-secondary inline-flex items-center gap-2 text-base"
            id="view-all-products"
          >
            Ver todos os produtos
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
