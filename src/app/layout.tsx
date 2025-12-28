import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AudioProvider } from "@/contexts/AudioContext";
import { AudioPlayer } from "@/components/audio/AudioPlayer";

const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TdotLanders Beats | Premium Beats for Serious Artists",
  description: "Industry-quality production. Instant delivery. Clear licensing. No subscriptions. No middlemen. Browse and license premium beats today.",
  keywords: ["beats", "instrumentals", "producer", "hip hop beats", "trap beats", "buy beats", "license beats"],
  openGraph: {
    title: "TdotLanders Beats | Premium Beats for Serious Artists",
    description: "Industry-quality production. Instant delivery. Clear licensing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <AudioProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <AudioPlayer />
        </AudioProvider>
      </body>
    </html>
  );
}
