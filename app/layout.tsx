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
      <body className={`${inter.className} bg-background text-foreground min-h-screen pb-20`}>
        {/* Premium Header */}
        <header className="fixed top-0 left-0 right-0 h-16 bg-primary dark:bg-primary shadow-lg shadow-red-900/20 z-50 flex items-center justify-center px-4">
          <div className="w-full max-w-2xl flex justify-between items-center">
            <h1 className="font-extrabold text-2xl tracking-tighter text-white">
              Racha<span className="text-secondary">AI</span>
            </h1>
            {/* Optional: Add Profile/Menu Icon here later */}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="pt-20 px-4 md:max-w-2xl md:mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
