import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MECA PEÇAS | Peças para Linha Pesada — Caminhões e Veículos Pesados",
  description:
    "Loja online especializada em peças para caminhões e veículos de linha pesada. Preço de fábrica para frotistas, transportadoras e oficinas. Estoque pronta-entrega com retirada no local.",
  keywords: [
    "peças caminhão",
    "peças linha pesada",
    "peças para truck",
    "autopeças caminhão",
    "peças mercedes caminhão",
    "peças volvo fh",
    "peças iveco stralis",
    "peças vw constellation",
    "peças man tgx",
    "junta cabeçote caminhão",
    "filtro óleo caminhão",
    "pastilha freio caminhão",
    "peças B2B oficina",
    "atacado peças caminhão",
  ],
  openGraph: {
    title: "MECA PEÇAS | Peças para Linha Pesada",
    description:
      "Especialistas em peças de caminhão. Preço de fábrica para frotistas e oficinas. +12.000 itens em estoque.",
    type: "website",
    locale: "pt_BR",
    siteName: "MECA PEÇAS",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
