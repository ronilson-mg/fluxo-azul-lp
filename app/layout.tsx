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
  title: "Fluxo Azul - Ecossistema de Vendas e Gestão Financeira",
  description: "Transforme sua operação em uma máquina de vendas. Fluxo financeiro, agendamento e cobrança por WhatsApp em um só lugar. Teste grátis por 14 dias.",
  keywords: "Fluxo Azul, gestão financeira, agendamento, cobrança WhatsApp, software SaaS",
  authors: [{ name: "Fluxo Azul" }],
  openGraph: {
    type: "website",
    title: "Fluxo Azul - Ecossistema de Vendas e Gestão Financeira",
    description: "Transforme sua operação em uma máquina de vendas. Teste grátis por 14 dias.",
    url: "https://fluxo-azul-lp.vercel.app",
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
