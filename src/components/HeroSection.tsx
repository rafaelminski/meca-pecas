export default function HeroSection() {
  return (
    <section
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
      id="hero-section"
    >
      {/* Background Layers */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700" />

        {/* Industrial pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Radial accent glow */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-accent-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent-600/5 rounded-full blur-[100px]" />

        {/* Diagonal accent stripe */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[800px] bg-accent-500/5 rotate-12 blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 md:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20
                          rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-accent-400 text-sm font-medium tracking-wide">
                Especialistas em Linha Pesada
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05]
                         tracking-tight mb-6 animate-fade-in-up">
              <span className="text-white">Peças para</span>
              <br />
              <span className="text-white">Linha Pesada</span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
                com Preço de Fábrica
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-navy-200 text-base sm:text-lg lg:text-xl max-w-xl mx-auto lg:mx-0
                        mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
              Atendemos <strong className="text-white font-semibold">frotistas, transportadoras e oficinas mecânicas</strong> em
              todo o Brasil. Estoque pronta-entrega com preço diferenciado para parceiros B2B.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start
                          animate-fade-in-up animation-delay-300">
              <a
                href="#featured"
                className="btn-primary text-center text-base md:text-lg px-8 py-4
                         flex items-center justify-center gap-2"
                id="cta-catalog"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Ver Catálogo Completo
              </a>
              <a
                href="/b2b"
                className="btn-secondary text-center text-base md:text-lg px-8 py-4
                         flex items-center justify-center gap-2"
                id="cta-b2b"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                Seja um Parceiro B2B
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-10 justify-center lg:justify-start
                          animate-fade-in-up animation-delay-500">
              <div className="flex items-center gap-2 text-navy-300 text-sm">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Estoque Pronta-Entrega</span>
              </div>
              <div className="flex items-center gap-2 text-navy-300 text-sm">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Retirada no Local</span>
              </div>
              <div className="flex items-center gap-2 text-navy-300 text-sm">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Nota Fiscal Garantida</span>
              </div>
            </div>
          </div>

          {/* Right: Stats Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in animation-delay-400">
            <div className="glass-card rounded-2xl p-6 glass-card-hover">
              <div className="text-accent-400 text-4xl font-black mb-2">12k+</div>
              <div className="text-navy-200 text-sm font-medium">Peças no Catálogo</div>
              <p className="text-navy-400 text-xs mt-2">Part numbers de todas as marcas</p>
            </div>
            <div className="glass-card rounded-2xl p-6 glass-card-hover mt-8">
              <div className="text-accent-400 text-4xl font-black mb-2">350+</div>
              <div className="text-navy-200 text-sm font-medium">Oficinas Parceiras</div>
              <p className="text-navy-400 text-xs mt-2">Rede B2B em todo o Brasil</p>
            </div>
            <div className="glass-card rounded-2xl p-6 glass-card-hover">
              <div className="text-accent-400 text-4xl font-black mb-2">24h</div>
              <div className="text-navy-200 text-sm font-medium">Envio Expresso</div>
              <p className="text-navy-400 text-xs mt-2">Para capitais e regiões metropolitanas</p>
            </div>
            <div className="glass-card rounded-2xl p-6 glass-card-hover mt-8">
              <div className="text-accent-400 text-4xl font-black mb-2">98%</div>
              <div className="text-navy-200 text-sm font-medium">Satisfação</div>
              <p className="text-navy-400 text-xs mt-2">Avaliações positivas dos clientes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-800 to-transparent" />
    </section>
  );
}
