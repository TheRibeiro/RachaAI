import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RachaAI",
  description: "Divisão inteligente de assinaturas e contas",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // App-like feel
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 min-h-screen pb-20`}>
        {/* Simple Header for MVP */}
        <header className="fixed top-0 left-0 right-0 h-14 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-center z-50 px-4">
          <h1 className="font-bold text-xl tracking-tight">Racha<span className="text-blue-600">AI</span></h1>
        </header>

        {/* Main Content Area - calculated padding for header */}
        <main className="pt-16 px-4 md:max-w-2xl md:mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
