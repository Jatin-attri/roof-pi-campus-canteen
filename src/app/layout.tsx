import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { CartProvider } from "@/hooks/use-cart";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ToastBanner } from "@/components/shared/ToastBanner";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 700",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline} | CRSU Campus Canteen`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Order fresh chai, coffee, grilled sandwiches, dosas, burgers, snacks, Chinese, pizzas, shakes, mocktails, and Indian meals from Roof Pi Campus Canteen at CRSU, Jind. Scan, select, send on WhatsApp, and pay at the counter.",
  keywords: [
    "Roof Pi",
    "Roof Pie",
    "CRSU canteen",
    "Chaudhary Ranbir Singh University Jind",
    "campus cafe ordering",
    "QR food ordering",
  ],
  
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description:
      "Skip the queue at CRSU Campus Canteen. Browse the Roof Pi menu, generate your order token, send on WhatsApp, and pay at the counter.",
    images: [
      {
        url: "/food/hero-spread.png",
        width: 1200,
        height: 900,
        alt: "Roof Pi Campus Canteen food spread",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F0E4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F0E4] text-[#27312F] selection:bg-[#F4D36C]/50">
        <MotionConfig reducedMotion="user">
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <ToastBanner />
          </CartProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
