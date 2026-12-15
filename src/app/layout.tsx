import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kim Aswani | Aerial Cinematography & Portfolio",
  description: "Aerial photo and video specialist pushing the boundaries of drone cinematography.",
  keywords: ["Aerial Photography", "Drone Videography", "Kim Aswani", "Cinematography", "Portfolio"],
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased" style={{ background: "#0A0A0A", color: "#FAFAFA" }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
