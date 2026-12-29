import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fluxo Azul para Clínicas de Estética - Agenda e Parcelas Organizadas",
  description:
    "Agenda confirmada e parcelas organizadas da sua clínica de estética em um só lugar. Scripts prontos para você revisar e enviar, sem IA. Teste grátis por 14 dias, sem cartão.",
  keywords:
    "Fluxo Azul, clínica de estética, agenda para clínica de estética, parcelas organizadas, scripts WhatsApp",
  authors: [{ name: "Fluxo Azul" }],
  openGraph: {
    type: "website",
    title: "Fluxo Azul para Clínicas de Estética - Agenda e Parcelas Organizadas",
    description:
      "Menos faltas, parcelas organizadas e scripts prontos para você revisar e enviar, sem IA. Teste grátis por 14 dias.",
    url: "https://fluxo.vendaazul.com.br",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
