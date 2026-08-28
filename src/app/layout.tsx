import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "Income Tax Department - e-Filing 2.0",
  description: "Next-gen income tax portal for a seamless experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" style={{ colorScheme: 'light' }}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-gray-900">
        <AppProvider>
          <Header />
          <main className="flex-1 flex flex-col bg-gray-50">
            {children}
          </main>
          <Footer />
        </AppProvider>
        <Analytics />
      </body>
    </html>
  );
}

