import type { Metadata, Viewport } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";
import { introBoot } from "@/lib/intro";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--display", display: "swap" });
const text = Open_Sans({ subsets: ["latin"], variable: "--text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://wapadiumeubud.com"),
  title: "Wapa di Ume Ubud | Boutique Resort in the Rice Fields, Bali",
  description: "A boutique resort 5 minutes from Ubud Centre with rice fields as its centrepiece. Rooms, pool villas, Ume Spa, dining and Balinese experiences.",
  openGraph: { title: "Wapa di Ume Ubud", description: "Wake up in the rice field, 5 minutes from Ubud Centre.", images: ["/og.jpg"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#f8faf4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-season="mist" suppressHydrationWarning className={`${display.variable} ${text.variable}`}><body><script dangerouslySetInnerHTML={{ __html: introBoot }} />{children}</body></html>;
}
