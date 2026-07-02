export default function Footer() {
  return (
    <footer className="relative bg-navy-950 border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-accent-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-black text-white">MECA</span>
                <span className="text-lg font-black text-accent-400"> PEÇAS</span>
              </div>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed mb-4">
              Especialistas em peças de linha pesada. Caminhões, ônibus e implementos
              rodoviários com as melhores marcas do mercado.
            </p>
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20
                          rounded-lg px-3 py-2 text-emerald-400 text-sm font-medium w-fit">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Retirada no Local disponível
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Catálogo Completo", href: "/catalogo" },
                { label: "Promoções", href: "/promocoes" },
                { label: "Rastrear Pedido", href: "/rastrear" },
                { label: "Sobre Nós", href: "/sobre" },
                { label: "Política de Troca", href: "/trocas" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy-300 hover:text-accent-400 text-sm transition-colors
                             duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-accent-500 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* B2B */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Para Oficinas (B2B)
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Cadastro de Parceiro", href: "/b2b/cadastro" },
                { label: "Tabela de Preços B2B", href: "/b2b/precos" },
                { label: "Pedidos em Lote", href: "/b2b/lote" },
                { label: "Suporte ao Parceiro", href: "/b2b/suporte" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy-300 hover:text-accent-400 text-sm transition-colors
                             duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-accent-500 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <div>
                  <p className="text-white text-sm font-medium">(11) 4002-8922</p>
                  <p className="text-navy-400 text-xs">Seg a Sex, 8h às 18h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <div>
                  <p className="text-white text-sm font-medium">contato@mecapecas.com.br</p>
                  <p className="text-navy-400 text-xs">Respondemos em até 2h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div>
                  <p className="text-white text-sm font-medium">Rua das Peças, 1200</p>
                  <p className="text-navy-400 text-xs">Distrito Industrial — SP</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center
                      justify-between gap-3">
          <p className="text-navy-400 text-xs">
            © 2026 MECA PEÇAS — Todos os direitos reservados. CNPJ: 00.000.000/0001-00
          </p>
          <div className="flex items-center gap-4">
            <a href="/termos" className="text-navy-400 hover:text-navy-200 text-xs transition-colors">
              Termos de Uso
            </a>
            <span className="text-navy-600">|</span>
            <a href="/privacidade" className="text-navy-400 hover:text-navy-200 text-xs transition-colors">
              Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
