import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { BottomNav } from "@/components/navigation/bottom-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "KÉPHALÉ CINÉ - Streaming Premium Panafricain",
  description: "Découvrez le meilleur du cinéma africain et de la diaspora. Films, séries, documentaires en streaming illimité.",
  keywords: "streaming, cinéma africain, films africains, séries africaines, KÉPHALÉ",
  authors: [{ name: "KÉPHALÉ CINÉ" }],
  openGraph: {
    title: "KÉPHALÉ CINÉ - Streaming Premium Panafricain",
    description: "Le meilleur du cinéma africain en streaming",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {/* Padding bas sur mobile pour laisser place à la bottom nav */}
          <div className="pb-16 md:pb-0">
            {children}
          </div>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
